import type { KeyboardEvent, Ref } from 'react'
import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

interface DocHeroProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  onSearchEnter: () => void
  onSearchEscape: () => void
  inputRef: Ref<HTMLInputElement>
}

export function DocHero({ searchTerm, onSearchChange, onSearchEnter, onSearchEscape, inputRef }: DocHeroProps) {
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') onSearchEnter()
    if (e.key === 'Escape') onSearchEscape()
  }

  return (
    <section className="dhero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <div className="crumbs">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" viewBox="0 0 24 24" icon="<polyline points=&quot;9 18 15 12 9 6&quot;></polyline>" />
            <Link to="/help-center">Resources</Link>
            <InlineSvg className="ic" viewBox="0 0 24 24" icon="<polyline points=&quot;9 18 15 12 9 6&quot;></polyline>" />
            <b>Documentation</b>
          </div>
          <span className="tag">
            <i />
            Developer Documentation
          </span>
          <h1>
            Build with the <em>Bluesoft</em> Platform
          </h1>
          <p className="sub">
            Guides, API references and SDKs for connecting devices, running AI services and shipping cloud-native
            software on Bluesoft IoT.
          </p>
          <div className="cta">
            <a href="#quick-start" className="btn btn-a">
              Start Quick Guide <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </a>
            <a href="#api-reference" className="btn btn-o">
              API Reference
            </a>
          </div>
          <label className="dsearch">
            <InlineSvg className="ic" viewBox="0 0 24 24" icon="<circle cx=&quot;11&quot; cy=&quot;11&quot; r=&quot;8&quot;></circle><line x1=&quot;21&quot; y1=&quot;21&quot; x2=&quot;16.65&quot; y2=&quot;16.65&quot;></line>" />
            <input
              id="dq"
              ref={inputRef}
              type="search"
              placeholder="Search the documentation&hellip;"
              aria-label="Search documentation"
              autoComplete="off"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <kbd>/</kbd>
          </label>
        </div>
        <div className="dterm" aria-hidden="true">
          <div className="bar">
            <i />
            <i />
            <i />
            <span>terminal &mdash; bluesoft</span>
          </div>
          <pre>
            <span className="tk-c"># install the CLI and connect a device</span>
            {'\n'}
            <span className="tk-f">$</span> npm i -g @bluesoft/cli{'\n'}
            <span className="tk-f">$</span> bluesoft login{'\n'}
            <span className="tk-n">&#10003;</span> Authenticated as dev@acme.my{'\n'}
            <span className="tk-f">$</span> bluesoft device create <span className="tk-s">&quot;gateway-01&quot;</span>
            {'\n'}
            <span className="tk-n">&#10003;</span> Device registered &nbsp;<span className="tk-k">dev_8F2kQ1</span>
            {'\n'}
            <span className="tk-f">$</span> bluesoft publish dev_8F2kQ1 <span className="tk-s">&apos;{'{'}&quot;temp&quot;:27.4{'}'}&apos;</span>
            {'\n'}
            <span className="tk-n">&#10003;</span> Message delivered in <span className="tk-n">42ms</span>
          </pre>
        </div>
      </div>
    </section>
  )
}
