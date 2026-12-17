import { emailHref } from '@/config/company'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { InlineSvg } from '@/components/common/InlineSvg'
import { CodeBlock } from './CodeBlock'

interface DocMainProps {
  searchTerm: string
  onVisibleSectionsChange: (hidden: Set<string>) => void
  onActiveSectionChange: (id: string) => void
}

const TOTAL_SECTIONS = 14

function Anchor({ id }: { id: string }) {
  return (
    <a className="anc" href={`#${id}`} aria-label="Link to this section">
      #
    </a>
  )
}

function Note({ title, children, warn }: { title: string; children: ReactNode; warn?: boolean }) {
  return (
    <div className={`note${warn ? ' warn' : ''}`}>
      <InlineSvg
        className="ic"
        viewBox="0 0 24 24"
        icon={
          warn
            ? '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>'
            : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>'
        }
      />
      <p>
        <b>{title}</b>
        {children}
      </p>
    </div>
  )
}

export function DocMain({ searchTerm, onVisibleSectionsChange, onActiveSectionChange }: DocMainProps) {
  const mainRef = useRef<HTMLElement>(null)
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    const main = mainRef.current
    if (!main) return
    const sections = Array.from(main.querySelectorAll<HTMLElement>('section[id]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onActiveSectionChange(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const main = mainRef.current
    if (!main) return
    const term = searchTerm.trim().toLowerCase()
    const sections = Array.from(main.querySelectorAll<HTMLElement>('section[id]'))
    const hidden = new Set<string>()
    if (term) {
      for (const section of sections) {
        if (!(section.textContent ?? '').toLowerCase().includes(term)) hidden.add(section.id)
      }
    }
    setHiddenIds(hidden)
    onVisibleSectionsChange(hidden)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm])

  const cls = (id: string) => (hiddenIds.has(id) ? 'hide' : undefined)

  return (
    <main className="doc" id="doc" ref={mainRef}>
      <section id="overview" className={cls('overview')}>
        <span className="eyebrow">Getting Started</span>
        <h2>Overview</h2>
        <p>
          The Bluesoft platform gives engineering teams one consistent way to <b>connect devices</b>,{' '}
          <b>process data</b> and <b>run AI models</b>. Everything is exposed through a single REST API, a secure
          MQTT gateway and a set of official SDKs, so you can start small and scale without re-architecting.
        </p>
        <ul className="ul">
          <li>
            <b>Device Hub</b> &mdash; register sensors and gateways, manage certificates and push firmware updates.
          </li>
          <li>
            <b>Data Streams</b> &mdash; ingest telemetry in real time, store it and query it with time-series
            filters.
          </li>
          <li>
            <b>AI Services</b> &mdash; vision, prediction and language models available as simple inference
            endpoints.
          </li>
          <li>
            <b>Automation</b> &mdash; rules, webhooks and agents that react to events without manual work.
          </li>
        </ul>
        <Note title="Base URL">
          All REST requests use <code className="i">https://api.bluesoftiot.com/v1</code> and must be sent over
          HTTPS. Plain HTTP requests are rejected.
        </Note>
      </section>

      <section id="quick-start" className={cls('quick-start')}>
        <span className="eyebrow">Getting Started</span>
        <h2>Quick Start</h2>
        <p>Follow these four steps to go from a new account to live data flowing through the platform.</p>
        <div className="dsteps">
          <div className="step">
            <div className="n">1</div>
            <h4>Create project</h4>
            <p>Sign in to the console and create a project.</p>
          </div>
          <div className="step">
            <div className="n">2</div>
            <h4>Get API key</h4>
            <p>Generate a secret key under Settings &rarr; API Keys.</p>
          </div>
          <div className="step">
            <div className="n">3</div>
            <h4>Add a device</h4>
            <p>Register a device and download its credentials.</p>
          </div>
          <div className="step">
            <div className="n">4</div>
            <h4>Send data</h4>
            <p>Publish telemetry and watch it arrive live.</p>
          </div>
        </div>
        <h3 id="first-request">
          Make your first request
          <Anchor id="first-request" />
        </h3>
        <p>Export your key, then list the devices in your project:</p>
        <CodeBlock
          tabs={[
            {
              label: 'cURL',
              lang: 'sh',
              code: `# list devices in your project
export BLUESOFT_KEY="bs_live_xxxxxxxxxxxxxxxx"

curl https://api.bluesoftiot.com/v1/devices \\
  -H "Authorization: Bearer $BLUESOFT_KEY"`,
            },
            {
              label: 'Python',
              lang: 'py',
              code: `# pip install bluesoft
from bluesoft import Client

client = Client(api_key="bs_live_xxxxxxxxxxxxxxxx")
for device in client.devices.list(limit=10):
    print(device.id, device.name, device.status)`,
            },
            {
              label: 'Node.js',
              lang: 'js',
              code: `// npm install @bluesoft/sdk
import { Bluesoft } from "@bluesoft/sdk";

const client = new Bluesoft({ apiKey: process.env.BLUESOFT_KEY });
const devices = await client.devices.list({ limit: 10 });
console.log(devices.data);`,
            },
          ]}
        />
        <Note warn title="Keep keys secret">
          Never embed secret keys in mobile apps or browser code. Use a back-end service, or a short-lived token for
          client-side access.
        </Note>
      </section>

      <section id="concepts" className={cls('concepts')}>
        <span className="eyebrow">Getting Started</span>
        <h2>Core Concepts</h2>
        <p>A few building blocks appear throughout the documentation. Understanding them makes every other page easier to follow.</p>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Concept</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Project</td>
                <td>An isolated workspace that holds devices, keys, rules and data. Use one project per environment or product.</td>
              </tr>
              <tr>
                <td>Device</td>
                <td>A physical or virtual thing that connects to the platform and has a unique ID, credentials and metadata.</td>
              </tr>
              <tr>
                <td>Stream</td>
                <td>An ordered series of messages (telemetry) sent by a device on a named topic.</td>
              </tr>
              <tr>
                <td>Rule</td>
                <td>A condition evaluated on incoming data that triggers an action such as an alert, webhook or AI job.</td>
              </tr>
              <tr>
                <td>Model</td>
                <td>A trained AI model, hosted by Bluesoft or imported by you, that can be called through an inference endpoint.</td>
              </tr>
              <tr>
                <td>Environment</td>
                <td>
                  <code className="i">sandbox</code> for testing with synthetic limits, or <code className="i">live</code> for
                  production traffic.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="authentication" className={cls('authentication')}>
        <span className="eyebrow">Platform</span>
        <h2>Authentication</h2>
        <p>Every request must be authenticated. Bluesoft supports two methods depending on where the call originates.</p>
        <div className="two">
          <div className="note" style={{ margin: 0 }}>
            <InlineSvg
              className="ic"
              viewBox="0 0 24 24"
              icon='<path d="M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>'
            />
            <p>
              <b>API keys</b>Long-lived secrets for server-to-server calls. Prefixed <code className="i">bs_live_</code> or{' '}
              <code className="i">bs_test_</code>.
            </p>
          </div>
          <div className="note" style={{ margin: 0 }}>
            <InlineSvg
              className="ic"
              viewBox="0 0 24 24"
              icon='<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>'
            />
            <p>
              <b>OAuth 2.0 tokens</b>Short-lived bearer tokens for user-facing apps. Valid for 60 minutes.
            </p>
          </div>
        </div>
        <h3 id="bearer">
          Sending your credentials
          <Anchor id="bearer" />
        </h3>
        <p>
          Pass the key or token in the <code className="i">Authorization</code> header as a bearer token.
        </p>
        <CodeBlock
          tabs={[
            {
              label: 'HTTP',
              lang: 'sh',
              code: `GET /v1/projects HTTP/1.1
Host: api.bluesoftiot.com
Authorization: Bearer bs_live_xxxxxxxxxxxxxxxx
Accept: application/json`,
            },
          ]}
        />
        <h3 id="oauth">
          Requesting an OAuth token
          <Anchor id="oauth" />
        </h3>
        <CodeBlock
          tabs={[
            {
              label: 'cURL',
              lang: 'sh',
              code: `curl -X POST https://api.bluesoftiot.com/v1/oauth/token \\
  -d grant_type=client_credentials \\
  -d client_id=YOUR_CLIENT_ID \\
  -d client_secret=YOUR_CLIENT_SECRET \\
  -d scope="devices:read streams:write"`,
            },
          ]}
        />
        <p>
          The response contains an <code className="i">access_token</code>, its <code className="i">expires_in</code> value
          in seconds and the granted <code className="i">scope</code>.
        </p>
      </section>

      <section id="devices" className={cls('devices')}>
        <span className="eyebrow">Platform</span>
        <h2>Connecting Devices</h2>
        <p>
          Devices talk to Bluesoft over <b>MQTT 3.1.1 / 5.0</b> with TLS. Constrained devices can also use HTTPS for
          low-frequency uploads.
        </p>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Setting</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Broker host</td>
                <td>
                  <code className="i">mqtt.bluesoftiot.com</code>
                </td>
              </tr>
              <tr>
                <td>Secure port</td>
                <td>
                  <code className="i">8883</code> (TLS 1.2+)
                </td>
              </tr>
              <tr>
                <td>Client ID</td>
                <td>
                  The device ID, e.g. <code className="i">dev_8F2kQ1</code>
                </td>
              </tr>
              <tr>
                <td>Username / password</td>
                <td>Device ID and the device secret issued at registration</td>
              </tr>
              <tr>
                <td>Keep-alive</td>
                <td>30&ndash;120 seconds recommended</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 id="topics">
          Topics
          <Anchor id="topics" />
        </h3>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Topic</th>
                <th>Direction</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code className="i">devices/{'{'}id{'}'}/telemetry</code>
                </td>
                <td>Device &rarr; Cloud</td>
                <td>Publish sensor readings as JSON.</td>
              </tr>
              <tr>
                <td>
                  <code className="i">devices/{'{'}id{'}'}/status</code>
                </td>
                <td>Device &rarr; Cloud</td>
                <td>Report online state, firmware and battery.</td>
              </tr>
              <tr>
                <td>
                  <code className="i">devices/{'{'}id{'}'}/commands</code>
                </td>
                <td>Cloud &rarr; Device</td>
                <td>Receive commands and configuration changes.</td>
              </tr>
              <tr>
                <td>
                  <code className="i">devices/{'{'}id{'}'}/ota</code>
                </td>
                <td>Cloud &rarr; Device</td>
                <td>Over-the-air firmware update notifications.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 id="publish">
          Publishing telemetry
          <Anchor id="publish" />
        </h3>
        <CodeBlock
          tabs={[
            {
              label: 'Python',
              lang: 'py',
              code: `import json, ssl
import paho.mqtt.client as mqtt

c = mqtt.Client(client_id="dev_8F2kQ1")
c.username_pw_set("dev_8F2kQ1", "DEVICE_SECRET")
c.tls_set(cert_reqs=ssl.CERT_REQUIRED)
c.connect("mqtt.bluesoftiot.com", 8883, keepalive=60)

c.publish("devices/dev_8F2kQ1/telemetry",
          json.dumps({"temp": 27.4, "humidity": 61}), qos=1)`,
            },
            {
              label: 'Node.js',
              lang: 'js',
              code: `import mqtt from "mqtt";

const client = mqtt.connect("mqtts://mqtt.bluesoftiot.com:8883", {
  clientId: "dev_8F2kQ1",
  username: "dev_8F2kQ1",
  password: process.env.DEVICE_SECRET,
});

client.on("connect", () => {
  client.publish("devices/dev_8F2kQ1/telemetry",
    JSON.stringify({ temp: 27.4, humidity: 61 }), { qos: 1 });
});`,
            },
            {
              label: 'Payload',
              lang: 'js',
              code: `{
  "ts": "2026-11-07T08:15:30Z",
  "temp": 27.4,
  "humidity": 61,
  "battery": 88,
  "location": { "lat": 3.139, "lng": 101.6869 }
}`,
            },
          ]}
        />
        <Note title="Tip">
          Use QoS 1 for important readings. If <code className="i">ts</code> is omitted, the server timestamp is used.
        </Note>
      </section>

      <section id="ai-services" className={cls('ai-services')}>
        <span className="eyebrow">Platform</span>
        <h2>AI Services</h2>
        <p>Run trained models without managing GPUs or inference servers. Choose a hosted model or bring your own.</p>
        <div className="mini">
          <div className="card">
            <div className="ibox">
              <InlineSvg
                className="ic"
                viewBox="0 0 24 24"
                icon='<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>'
              />
            </div>
            <h3>Vision</h3>
            <p>Object detection, inspection and recognition on images and video frames.</p>
            <code className="i">POST /ai/vision</code>
          </div>
          <div className="card">
            <div className="ibox">
              <InlineSvg
                className="ic"
                viewBox="0 0 24 24"
                icon='<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>'
              />
            </div>
            <h3>Prediction</h3>
            <p>Forecasting and anomaly detection on your time-series streams.</p>
            <code className="i">POST /ai/predict</code>
          </div>
          <div className="card">
            <div className="ibox">
              <InlineSvg
                className="ic"
                viewBox="0 0 24 24"
                icon='<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>'
              />
            </div>
            <h3>Assistants</h3>
            <p>Chat and copilots grounded in your own knowledge base.</p>
            <code className="i">POST /ai/chat</code>
          </div>
        </div>
        <h3 id="inference">
          Example: detect objects in an image
          <Anchor id="inference" />
        </h3>
        <CodeBlock
          tabs={[
            {
              label: 'cURL',
              lang: 'sh',
              code: `curl -X POST https://api.bluesoftiot.com/v1/ai/vision \\
  -H "Authorization: Bearer $BLUESOFT_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "detect-v2",
    "image_url": "https://example.com/line-camera-04.jpg",
    "min_confidence": 0.7
  }'`,
            },
          ]}
        />
        <CodeBlock
          tabs={[
            {
              label: 'Response &middot; 200 OK',
              lang: 'js',
              code: `{
  "id": "inf_3Hq90a",
  "model": "detect-v2",
  "objects": [
    { "label": "bottle", "confidence": 0.97, "box": [112, 40, 220, 310] },
    { "label": "cap_missing", "confidence": 0.91, "box": [118, 36, 214, 70] }
  ],
  "latency_ms": 184
}`,
            },
          ]}
        />
      </section>

      <section id="webhooks" className={cls('webhooks')}>
        <span className="eyebrow">Platform</span>
        <h2>Webhooks</h2>
        <p>
          Webhooks push events to your server as they happen, so you do not need to poll. Add an endpoint under{' '}
          <b>Settings &rarr; Webhooks</b> and choose the events you care about.
        </p>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Sent when</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code className="i">device.online</code>
                </td>
                <td>A device connects to the broker.</td>
              </tr>
              <tr>
                <td>
                  <code className="i">device.offline</code>
                </td>
                <td>A device disconnects or misses its keep-alive.</td>
              </tr>
              <tr>
                <td>
                  <code className="i">stream.threshold</code>
                </td>
                <td>A rule condition on telemetry is met.</td>
              </tr>
              <tr>
                <td>
                  <code className="i">ota.completed</code>
                </td>
                <td>A firmware update finishes on a device.</td>
              </tr>
              <tr>
                <td>
                  <code className="i">ai.job.completed</code>
                </td>
                <td>An asynchronous AI job finishes.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 id="signature">
          Verifying signatures
          <Anchor id="signature" />
        </h3>
        <p>
          Each delivery includes an <code className="i">X-Bluesoft-Signature</code> header, an HMAC-SHA256 of the raw
          request body using your webhook secret. Always verify it before trusting a payload.
        </p>
        <CodeBlock
          tabs={[
            {
              label: 'Node.js',
              lang: 'js',
              code: `import crypto from "crypto";

export function verify(rawBody, signature, secret) {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");
  return crypto.timingSafeEqual(
    Buffer.from(expected),
    Buffer.from(signature)
  );
}`,
            },
          ]}
        />
        <p>
          Respond with any <code className="i">2xx</code> status within 10 seconds. Failed deliveries are retried up
          to 8 times with exponential back-off.
        </p>
      </section>

      <section id="api-reference" className={cls('api-reference')}>
        <span className="eyebrow">Reference</span>
        <h2>API Reference</h2>
        <p>The REST API is organised around resources, returns JSON and uses standard HTTP verbs and status codes.</p>
        <h3 id="endpoints">
          Endpoints
          <Anchor id="endpoints" />
        </h3>
        <div className="tbl ep">
          <table>
            <thead>
              <tr>
                <th>Method</th>
                <th>Path</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['get', '/v1/devices', 'List devices in the project.'],
                ['post', '/v1/devices', 'Register a new device.'],
                ['get', '/v1/devices/{id}', 'Retrieve one device.'],
                ['put', '/v1/devices/{id}', 'Update name, tags or metadata.'],
                ['del', '/v1/devices/{id}', 'Remove a device and revoke credentials.'],
                ['get', '/v1/devices/{id}/telemetry', 'Query stored telemetry with time filters.'],
                ['post', '/v1/devices/{id}/commands', 'Send a command to a device.'],
                ['get', '/v1/rules', 'List automation rules.'],
                ['post', '/v1/rules', 'Create a rule.'],
                ['post', '/v1/ai/vision', 'Run image inference.'],
              ].map(([method, path, desc]) => (
                <tr key={path + method}>
                  <td>
                    <span className={`m ${method}`}>{method === 'del' ? 'DELETE' : method.toUpperCase()}</span>
                  </td>
                  <td>
                    <code>{path}</code>
                  </td>
                  <td>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 id="create-device">
          Create a device
          <Anchor id="create-device" />
        </h3>
        <CodeBlock
          tabs={[
            {
              label: 'Request',
              lang: 'sh',
              code: `curl -X POST https://api.bluesoftiot.com/v1/devices \\
  -H "Authorization: Bearer $BLUESOFT_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "gateway-01",
    "type": "gateway",
    "tags": ["factory-a", "line-2"]
  }'`,
            },
            {
              label: 'Response',
              lang: 'js',
              code: `{
  "id": "dev_8F2kQ1",
  "name": "gateway-01",
  "type": "gateway",
  "status": "offline",
  "tags": ["factory-a", "line-2"],
  "secret": "ds_9xK2...",
  "created_at": "2026-11-07T08:12:04Z"
}`,
            },
          ]}
        />
        <h3 id="pagination">
          Pagination
          <Anchor id="pagination" />
        </h3>
        <p>
          List endpoints are cursor-paginated. Use <code className="i">limit</code> (1&ndash;100, default 20) and pass
          the returned <code className="i">next_cursor</code> as <code className="i">cursor</code> to fetch the next
          page.
        </p>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Type</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>limit</td>
                <td>integer</td>
                <td>Number of items to return. Maximum 100.</td>
              </tr>
              <tr>
                <td>cursor</td>
                <td>string</td>
                <td>Opaque cursor from a previous response.</td>
              </tr>
              <tr>
                <td>sort</td>
                <td>string</td>
                <td>
                  <code className="i">created_at</code> or <code className="i">-created_at</code> for descending.
                </td>
              </tr>
              <tr>
                <td>tag</td>
                <td>string</td>
                <td>Return only resources that carry this tag.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="errors" className={cls('errors')}>
        <span className="eyebrow">Reference</span>
        <h2>Errors &amp; Limits</h2>
        <p>
          Bluesoft uses conventional HTTP status codes. Errors return a JSON body with a machine-readable{' '}
          <code className="i">code</code> and a human-readable <code className="i">message</code>.
        </p>
        <CodeBlock
          tabs={[
            {
              label: 'Error &middot; 404',
              lang: 'js',
              code: `{
  "error": {
    "code": "device_not_found",
    "message": "No device exists with id dev_missing.",
    "request_id": "req_71aF0c"
  }
}`,
            },
          ]}
        />
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Status</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>200 / 201</td>
                <td>Success. The resource was returned or created.</td>
              </tr>
              <tr>
                <td>400</td>
                <td>Bad request. A parameter is missing or invalid.</td>
              </tr>
              <tr>
                <td>401</td>
                <td>Missing or invalid credentials.</td>
              </tr>
              <tr>
                <td>403</td>
                <td>The key lacks permission for this action.</td>
              </tr>
              <tr>
                <td>404</td>
                <td>The resource does not exist.</td>
              </tr>
              <tr>
                <td>429</td>
                <td>
                  Rate limit exceeded. Retry after the delay in <code className="i">Retry-After</code>.
                </td>
              </tr>
              <tr>
                <td>5xx</td>
                <td>Server error. Safe to retry with back-off.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 id="limits">
          Rate limits
          <Anchor id="limits" />
        </h3>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Plan</th>
                <th>REST requests</th>
                <th>MQTT messages</th>
                <th>Connections</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sandbox</td>
                <td>60 / minute</td>
                <td>10 / second</td>
                <td>50 devices</td>
              </tr>
              <tr>
                <td>Growth</td>
                <td>600 / minute</td>
                <td>200 / second</td>
                <td>5,000 devices</td>
              </tr>
              <tr>
                <td>Enterprise</td>
                <td>Custom</td>
                <td>Custom</td>
                <td>Unlimited</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Note title="Idempotency">
          Send an <code className="i">Idempotency-Key</code> header on POST requests to safely retry without creating
          duplicates.
        </Note>
      </section>

      <section id="sdks" className={cls('sdks')}>
        <span className="eyebrow">Reference</span>
        <h2>SDKs &amp; CLI</h2>
        <p>Official libraries wrap authentication, retries and pagination so you can focus on your product.</p>
        <div className="mini">
          {[
            ['Python', 'For back-ends, data science and edge gateways.', 'pip install bluesoft'],
            ['Node.js', 'Typed client for servers and serverless functions.', 'npm i @bluesoft/sdk'],
            ['Java', 'For enterprise services and Android back-ends.', 'com.bluesoft:sdk'],
            ['Flutter', 'Cross-platform mobile apps for iOS and Android.', 'flutter pub add bluesoft'],
            ['CLI', 'Manage devices, rules and deployments from your terminal.', 'npm i -g @bluesoft/cli'],
            ['Embedded C', 'Lightweight MQTT client for microcontrollers.', 'bluesoft-embedded'],
          ].map(([title, desc, install]) => (
            <div className="card" key={title}>
              <div className="ibox">
                <InlineSvg
                  className="ic"
                  viewBox="0 0 24 24"
                  icon='<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>'
                />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <code className="i">{install}</code>
            </div>
          ))}
        </div>
      </section>

      <section id="security" className={cls('security')}>
        <span className="eyebrow">Operations</span>
        <h2>Security</h2>
        <p>Security is built into every layer of the platform rather than added at the end.</p>
        <ul className="ul">
          <li>
            <b>Encryption</b> &mdash; TLS 1.2+ in transit and AES-256 at rest for all stored data.
          </li>
          <li>
            <b>Device identity</b> &mdash; unique credentials per device, with instant revocation.
          </li>
          <li>
            <b>Least privilege</b> &mdash; scope API keys to the minimum resources they need.
          </li>
          <li>
            <b>Audit logs</b> &mdash; every administrative action is recorded and exportable.
          </li>
          <li>
            <b>Data residency</b> &mdash; choose the region where your project data is stored.
          </li>
        </ul>
        <Note warn title="Rotate regularly">
          Rotate API keys and device secrets at least every 90 days, and immediately if you suspect exposure.
        </Note>
      </section>

      <section id="deployment" className={cls('deployment')}>
        <span className="eyebrow">Operations</span>
        <h2>Deployment</h2>
        <p>
          Promote your work from sandbox to production with separate keys and projects. The gateway agent can also
          run inside your own network for on-premise or edge scenarios.
        </p>
        <h3 id="docker">
          Run the edge gateway with Docker
          <Anchor id="docker" />
        </h3>
        <CodeBlock
          tabs={[
            {
              label: 'Docker',
              lang: 'sh',
              code: `docker run -d --name bluesoft-gateway \\
  -e BLUESOFT_KEY=$BLUESOFT_KEY \\
  -e GATEWAY_ID=gw_edge_01 \\
  -p 1883:1883 \\
  --restart unless-stopped \\
  bluesoft/gateway:latest`,
            },
          ]}
        />
        <h3 id="checklist">
          Go-live checklist
          <Anchor id="checklist" />
        </h3>
        <ol className="ol">
          <li>
            Switch to <code className="i">bs_live_</code> keys and a production project.
          </li>
          <li>Verify webhook signatures and respond within 10 seconds.</li>
          <li>
            Handle <code className="i">429</code> and <code className="i">5xx</code> responses with exponential
            back-off.
          </li>
          <li>
            Set alerts on <code className="i">device.offline</code> events for critical hardware.
          </li>
          <li>Restrict key scopes and enable audit-log export.</li>
        </ol>
      </section>

      <section id="changelog" className={cls('changelog')}>
        <span className="eyebrow">Operations</span>
        <h2>Changelog</h2>
        <div className="log">
          <div className="it">
            <div className="v">
              v1.8.0 <span className="tg">NEW</span>
              <span>November 2026</span>
            </div>
            <ul className="ul">
              <li>
                Added <code className="i">detect-v2</code> vision model with faster inference.
              </li>
              <li>Webhook delivery retries increased to 8 attempts.</li>
            </ul>
          </div>
          <div className="it">
            <div className="v">
              v1.7.0 <span>September 2026</span>
            </div>
            <ul className="ul">
              <li>MQTT 5.0 support with shared subscriptions.</li>
              <li>New Flutter SDK for mobile apps.</li>
            </ul>
          </div>
          <div className="it">
            <div className="v">
              v1.6.0 <span>July 2026</span>
            </div>
            <ul className="ul">
              <li>Cursor pagination on all list endpoints.</li>
              <li>Audit-log export to CSV.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="faq" className={`faq${cls('faq') ? ' hide' : ''}`}>
        <span className="eyebrow">Operations</span>
        <h2>Frequently Asked Questions</h2>
        <details open>
          <summary>
            Is there a free sandbox?
            <InlineSvg className="ic" viewBox="0 0 24 24" icon='<polyline points="6 9 12 15 18 9"></polyline>' />
          </summary>
          <p>
            Yes. Every project starts in sandbox with test keys and relaxed limits, so you can build and experiment
            before going live.
          </p>
        </details>
        <details>
          <summary>
            Which protocols do devices support?
            <InlineSvg className="ic" viewBox="0 0 24 24" icon='<polyline points="6 9 12 15 18 9"></polyline>' />
          </summary>
          <p>MQTT 3.1.1 and 5.0 over TLS are the primary options. HTTPS is available for devices that upload infrequently.</p>
        </details>
        <details>
          <summary>
            Can I use my own AI models?
            <InlineSvg className="ic" viewBox="0 0 24 24" icon='<polyline points="6 9 12 15 18 9"></polyline>' />
          </summary>
          <p>Yes. Upload a model in ONNX or TensorFlow format and call it through the same inference endpoints as hosted models.</p>
        </details>
        <details>
          <summary>
            Can the platform run on-premise?
            <InlineSvg className="ic" viewBox="0 0 24 24" icon='<polyline points="6 9 12 15 18 9"></polyline>' />
          </summary>
          <p>The edge gateway runs inside your network and syncs with the cloud. Fully private deployments are available on the Enterprise plan.</p>
        </details>
        <details>
          <summary>
            How do I get help with integration?
            <InlineSvg className="ic" viewBox="0 0 24 24" icon='<polyline points="6 9 12 15 18 9"></polyline>' />
          </summary>
          <p>Contact our engineers any time using the options below. Enterprise customers also receive a dedicated technical contact.</p>
        </details>
        <div className="helpbox">
          <a href={emailHref}>
            <span className="ibox">
              <InlineSvg
                className="ic"
                viewBox="0 0 24 24"
                icon='<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>'
              />
            </span>
            <div>
              <b>Email support</b>
              <span>Reply within one business day</span>
            </div>
          </a>
          <a href="/contact">
            <span className="ibox">
              <InlineSvg
                className="ic"
                viewBox="0 0 24 24"
                icon='<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>'
              />
            </span>
            <div>
              <b>Talk to an engineer</b>
              <span>Plan your integration</span>
            </div>
          </a>
          <a href="/help-center">
            <span className="ibox">
              <InlineSvg
                className="ic"
                viewBox="0 0 24 24"
                icon='<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>'
              />
            </span>
            <div>
              <b>Visit the help center</b>
              <span>Guides and best practices</span>
            </div>
          </a>
        </div>
      </section>

      <div className={`nores${hiddenIds.size === TOTAL_SECTIONS ? ' on' : ''}`}>
        <b>No results found.</b>
        <br />
        Try a different keyword such as &ldquo;MQTT&rdquo;, &ldquo;webhook&rdquo; or &ldquo;API key&rdquo;.
      </div>
    </main>
  )
}
