// Serves the built site and emails form enquiries. No dependencies: GoDaddy only has to run `npm start`.
// Optional environment variables: CONTACT_TO (inbox for enquiries), MAIL_FROM (sender address).
import { createServer } from 'node:http'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { extname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const PORT = process.env.PORT || 3000
const CONTACT_TO = process.env.CONTACT_TO || 'support@bluesoft-iot.com'
const MAIL_FROM = process.env.MAIL_FROM || ''
// GoDaddy's mail gateway, reachable only from the hosted app.
const MAIL_GATEWAY = process.env.MAIL_GATEWAY || 'http://127.0.0.1:2525/api/email/send'

const MAX_BODY_BYTES = 32 * 1024
const LIMIT_PER_VISITOR = 5
const LIMIT_TOTAL = 60
const LIMIT_WINDOW_MS = 10 * 60 * 1000

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.svg', '.json', '.txt', '.xml'])

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

/** The whole site is about 1 MB, so it is read once. Only these exact paths can ever be served. */
function loadSite(root) {
  const files = new Map()
  const walk = (folder) => {
    for (const name of readdirSync(folder)) {
      const path = join(folder, name)
      if (statSync(path).isDirectory()) {
        walk(path)
        continue
      }
      const url = '/' + relative(root, path).split(sep).join('/')
      const ext = extname(name)
      const body = readFileSync(path)
      files.set(url, {
        body,
        gzip: COMPRESSIBLE.has(ext) ? gzipSync(body) : null,
        type: TYPES[ext] || 'application/octet-stream',
        // Files in /assets have a content hash in their name.
        cache: url.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
      })
    }
  }
  walk(root)
  return files
}

const site = loadSite(join(fileURLToPath(new URL('.', import.meta.url)), 'dist'))

function sendFile(req, res, file, status = 200) {
  const zipped = file.gzip && /\bgzip\b/.test(req.headers['accept-encoding'] || '')
  const body = zipped ? file.gzip : file.body
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': file.type,
    'Content-Length': body.length,
    'Cache-Control': file.cache,
    Vary: 'Accept-Encoding',
    ...(zipped && { 'Content-Encoding': 'gzip' }),
  })
  res.end(req.method === 'HEAD' ? undefined : body)
}

function sendJson(res, status, data) {
  res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(data))
}

let recent = []
/** Caps enquiries per visitor, and overall in case the visitor address is forged. */
function isRateLimited(req) {
  const now = Date.now()
  // Without this header every visitor shares the proxy's address, so only the overall cap applies.
  const visitor = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  recent = recent.filter((entry) => now - entry.at < LIMIT_WINDOW_MS)
  const sent = visitor ? recent.filter((entry) => entry.visitor === visitor).length : 0
  if (recent.length >= LIMIT_TOTAL || sent >= LIMIT_PER_VISITOR) return true
  recent.push({ visitor, at: now })
  return false
}

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) return null
    chunks.push(chunk)
  }
  return Buffer.concat(chunks).toString('utf8')
}

// Line breaks are removed so a visitor cannot add their own email headers.
const line = (value, max) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '')
const escapeHtml = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

function parseEnquiry(raw) {
  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return null
  }
  const subject = line(data?.subject, 200)
  const replyTo = line(data?.replyTo, 254)
  const message = typeof data?.message === 'string' ? data.message.trim().slice(0, 10000) : ''
  if (!subject || !message || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(replyTo)) return null
  const fields = (Array.isArray(data.fields) ? data.fields : [])
    .slice(0, 12)
    .filter(Array.isArray)
    .map(([label, value]) => [line(label, 60), line(value, 500)])
    .filter(([label, value]) => label && value)
  return { subject, replyTo, message, fields }
}

async function deliver({ subject, replyTo, message, fields }) {
  const response = await fetch(MAIL_GATEWAY, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      to: [CONTACT_TO],
      ...(MAIL_FROM && { from: MAIL_FROM }),
      replyTo,
      subject,
      text: `${fields.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\n${message}`,
      html:
        `<table cellpadding="6">${fields.map(([label, value]) => `<tr><td><b>${escapeHtml(label)}</b></td><td>${escapeHtml(value)}</td></tr>`).join('')}</table>` +
        `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
    signal: AbortSignal.timeout(35000),
  })
  const result = await response.json().catch(() => null)
  if (response.status !== 200 || result?.success === false) {
    throw new Error(`mail gateway answered ${response.status}: ${JSON.stringify(result)?.slice(0, 300)}`)
  }
}

async function handleEnquiry(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Use POST.' })
  if (!req.headers['content-type']?.startsWith('application/json')) return sendJson(res, 415, { error: 'Send JSON.' })
  const raw = await readBody(req)
  if (raw === null) return sendJson(res, 413, { error: 'Message is too long.' })
  const enquiry = parseEnquiry(raw)
  if (!enquiry) return sendJson(res, 400, { error: 'Please check the form and try again.' })
  if (isRateLimited(req)) return sendJson(res, 429, { error: 'Too many messages. Please try again later.' })
  try {
    await deliver(enquiry)
    sendJson(res, 200, { ok: true })
  } catch (error) {
    // Visitor details stay out of the log.
    console.error('Enquiry was not delivered:', error.message)
    sendJson(res, 502, { error: 'Message could not be sent.' })
  }
}

const server = createServer((req, res) => {
  const path = (req.url || '/').split('?')[0]
  if (path === '/api/enquiry') {
    handleEnquiry(req, res).catch((error) => {
      console.error('Enquiry failed:', error.message)
      if (!res.headersSent) sendJson(res, 500, { error: 'Something went wrong.' })
    })
    return
  }
  if (path.startsWith('/api/')) return sendJson(res, 404, { error: 'Not found.' })
  if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'Method not allowed.' })

  const file = site.get(path)
  if (file) return sendFile(req, res, file)
  // A missing file is a 404; anything else is a page address that React Router handles.
  if (extname(path)) return sendJson(res, 404, { error: 'Not found.' })
  sendFile(req, res, site.get('/index.html'))
})

server.listen(PORT, () => console.log(`BlueSoft IoT website is running on port ${PORT}`))
