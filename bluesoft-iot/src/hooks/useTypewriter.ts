import { useEffect, useState } from 'react'

const TYPE_MS = 95
const DELETE_MS = 45
const HOLD_MS = 1900
const GAP_MS = 350

/** Types each word, holds it, deletes it and moves on to the next. Reduced motion keeps the first word. */
export function useTypewriter(words: readonly string[]) {
  const [state, setState] = useState({ word: 0, length: words[0].length, deleting: false })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const full = words[state.word].length
    const { length, deleting } = state
    const delay = deleting ? (length === 0 ? GAP_MS : DELETE_MS) : length === full ? HOLD_MS : TYPE_MS

    const timer = setTimeout(() => {
      if (!deleting) setState({ ...state, length: Math.min(length + 1, full), deleting: length === full })
      else if (length > 0) setState({ ...state, length: length - 1 })
      else setState({ word: (state.word + 1) % words.length, length: 0, deleting: false })
    }, delay)
    return () => clearTimeout(timer)
  }, [state, words])

  return words[state.word].slice(0, state.length)
}
