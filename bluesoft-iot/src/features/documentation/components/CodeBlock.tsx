import { useState } from 'react'
import { InlineSvg } from '@/components/common/InlineSvg'
import { highlightCode, type CodeLang } from '../utils/highlightCode'

export interface CodeTab {
  label: string
  lang: CodeLang
  code: string
}

interface CodeBlockProps {
  tabs: CodeTab[]
}

const copyIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>',
}

export function CodeBlock({ tabs }: CodeBlockProps) {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    const text = tabs[active]?.code ?? ''
    const done = () => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done, () => {})
    } else {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
        done()
      } catch {
        /* ignore */
      }
      document.body.removeChild(ta)
    }
  }

  return (
    <div className="code">
      <div className="ch">
        <div className="tabs">
          {tabs.length > 1 ? (
            tabs.map((tab, i) => (
              <button
                key={tab.label}
                type="button"
                className={`tab${i === active ? ' on' : ''}`}
                onClick={() => setActive(i)}
              >
                {tab.label}
              </button>
            ))
          ) : (
            <span style={{ padding: '.4rem .2rem' }}>{tabs[0]?.label}</span>
          )}
        </div>
        <button type="button" className={`cp${copied ? ' done' : ''}`} onClick={handleCopy}>
          <InlineSvg className="ic" {...copyIcon} />
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      {tabs.map((tab, i) => (
        <div className={`pn${i === active ? ' on' : ''}`} key={tab.label}>
          <pre>
            <code>{highlightCode(tab.code, tab.lang)}</code>
          </pre>
        </div>
      ))}
    </div>
  )
}
