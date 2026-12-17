import { Fragment, type ReactNode } from 'react'

/**
 * Wraps the first-and-every occurrence of `term` inside `text` with <mark className="hl">,
 * case-insensitively, recursively (mirrors the source site's hl() helper).
 */
export function highlightMatch(text: string, term: string): ReactNode {
  if (!term) return text
  const lower = text.toLowerCase()
  const needle = term.toLowerCase()
  const index = lower.indexOf(needle)
  if (index < 0) return text

  const before = text.slice(0, index)
  const match = text.slice(index, index + term.length)
  const after = text.slice(index + term.length)

  return (
    <Fragment>
      {before}
      <mark className="hl">{match}</mark>
      {highlightMatch(after, term)}
    </Fragment>
  )
}
