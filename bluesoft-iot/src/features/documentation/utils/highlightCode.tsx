import type { ReactNode } from 'react'

export type CodeLang = 'sh' | 'py' | 'js' | 'json' | 'http' | 'docker' | 'text'

const KEYWORDS =
  'import|from|const|let|var|export|function|return|for|in|await|async|new|def|print|true|false|null|None|class'

const RX: Partial<Record<CodeLang, RegExp>> = {
  sh: new RegExp(
    `((?<!\\S)#[^\\n]*)|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')|((?<=\\s)--?[A-Za-z][\\w-]*)|\\b(\\d+(?:\\.\\d+)?)\\b|\\b(curl|export|docker|run|GET|POST|Host|Authorization|Accept)\\b`,
    'g',
  ),
  py: new RegExp(
    `((?<!\\S)#[^\\n]*)|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')|()\\b(\\d+(?:\\.\\d+)?)\\b|\\b(${KEYWORDS})\\b`,
    'g',
  ),
  js: new RegExp(
    `((?<![:\\w"'])\\/\\/[^\\n]*)|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)|()\\b(\\d+(?:\\.\\d+)?)\\b|\\b(${KEYWORDS})\\b`,
    'g',
  ),
}

/** Ports the documentation.html regex-based tokenizer to React spans (.tk-c/.tk-s/.tk-n/.tk-k). */
export function highlightCode(src: string, lang: CodeLang): ReactNode[] {
  const re = RX[lang] ?? RX.js!
  const out: ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  re.lastIndex = 0
  let key = 0

  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index))
    const cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-k' : m[4] ? 'tk-n' : 'tk-k'
    out.push(
      <span className={cls} key={key++}>
        {m[0]}
      </span>,
    )
    last = re.lastIndex
    if (m[0] === '') re.lastIndex++
  }
  if (last < src.length) out.push(src.slice(last))
  return out
}
