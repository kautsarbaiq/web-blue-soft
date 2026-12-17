import { emailHref } from '@/config/company'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'
import { DocHero } from '../components/DocHero'
import { DocMain } from '../components/DocMain'
import { DocSidebar } from '../components/DocSidebar'
import { QuickStartRibbon } from '../components/QuickStartRibbon'
import { sidebarGroups } from '../data/sidebarGroups'
import '../documentation.css'

const PAGE_TITLE = 'Documentation — BLUESOFT IOT SDN BHD | API, IoT & AI Developer Guides'
const PAGE_DESCRIPTION =
  'Developer documentation for the Bluesoft platform: quick start, authentication, device connectivity, AI services, webhooks, API reference and SDKs.'

const allLinkIds = sidebarGroups.flatMap((group) => group.links.map((link) => link.id))

export default function DocumentationPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set())
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = PAGE_TITLE
    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null
    meta?.setAttribute('content', PAGE_DESCRIPTION)
    return () => {
      document.title = previousTitle
      if (previousDescription !== null) meta?.setAttribute('content', previousDescription)
    }
  }, [])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = document.activeElement
      const isTyping = target instanceof HTMLElement && /^(INPUT|TEXTAREA)$/.test(target.tagName)
      if (e.key === '/' && !isTyping) {
        e.preventDefault()
        searchInputRef.current?.focus()
        searchInputRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleSearchEnter = useCallback(() => {
    const firstVisible = allLinkIds.find((id) => !hiddenIds.has(id))
    if (firstVisible) document.getElementById(firstVisible)?.scrollIntoView({ behavior: 'smooth' })
  }, [hiddenIds])

  const handleSearchEscape = useCallback(() => {
    setSearchTerm('')
    searchInputRef.current?.blur()
  }, [])

  return (
    <div className="doc-page">
      <DocHero
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchEnter={handleSearchEnter}
        onSearchEscape={handleSearchEscape}
        inputRef={searchInputRef}
      />
      <QuickStartRibbon />
      <div className="wrap dlayout">
        <DocSidebar
          activeId={activeId}
          hiddenIds={hiddenIds}
          mobileOpen={mobileSidebarOpen}
          onToggleMobile={() => setMobileSidebarOpen((v) => !v)}
          onLinkClick={() => setMobileSidebarOpen(false)}
        />
        <DocMain
          searchTerm={searchTerm}
          onVisibleSectionsChange={setHiddenIds}
          onActiveSectionChange={setActiveId}
        />
      </div>
      <section className="cta-s" id="contact">
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h3>Ready to build something intelligent? Let&rsquo;s talk about your project.</h3>
              <p>Tell us what you are working on &mdash; we will reply within one business day.</p>
            </div>
            <a href={emailHref} className="btn">
              Get in Touch <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
