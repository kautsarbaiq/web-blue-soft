import { InlineSvg } from '@/components/common/InlineSvg'
import { sidebarGroups } from '../data/sidebarGroups'

interface DocSidebarProps {
  activeId: string | null
  hiddenIds: Set<string>
  mobileOpen: boolean
  onToggleMobile: () => void
  onLinkClick: () => void
}

export function DocSidebar({ activeId, hiddenIds, mobileOpen, onToggleMobile, onLinkClick }: DocSidebarProps) {
  const groupsWithVisibility = sidebarGroups.map((group) => ({
    ...group,
    visible: group.links.some((link) => !hiddenIds.has(link.id)),
  }))
  const empty = groupsWithVisibility.every((g) => !g.visible)

  return (
    <aside>
      <button
        type="button"
        className="sidebtn"
        aria-expanded={mobileOpen}
        onClick={onToggleMobile}
      >
        <span>
          <InlineSvg
            className="ic"
            viewBox="0 0 24 24"
            icon="<line x1=&quot;3&quot; y1=&quot;12&quot; x2=&quot;21&quot; y2=&quot;12&quot;></line><line x1=&quot;3&quot; y1=&quot;6&quot; x2=&quot;21&quot; y2=&quot;6&quot;></line><line x1=&quot;3&quot; y1=&quot;18&quot; x2=&quot;21&quot; y2=&quot;18&quot;></line>"
          />{' '}
          Browse documentation
        </span>
        <InlineSvg
          className="ic"
          viewBox="0 0 24 24"
          icon="<polyline points=&quot;6 9 12 15 18 9&quot;></polyline>"
        />
      </button>
      <nav className={`side${mobileOpen ? ' open' : ''}${empty ? ' empty' : ''}`} aria-label="Documentation">
        {groupsWithVisibility.map((group) => (
          <div className={`grp${group.visible ? '' : ' hide'}`} key={group.heading}>
            <h6>{group.heading}</h6>
            {group.links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`${activeId === link.id ? 'on' : ''}${hiddenIds.has(link.id) ? ' hide' : ''}`}
                onClick={onLinkClick}
              >
                <InlineSvg className="ic" viewBox="0 0 24 24" icon={link.icon} />
                {link.label}
              </a>
            ))}
          </div>
        ))}
        <p className="none">No sections match your search.</p>
      </nav>
    </aside>
  )
}
