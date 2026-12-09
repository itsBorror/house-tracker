import { useEffect, useState } from 'react'

const KEY = 'ht:hide-amounts'
const EVENT = 'ht:hide-amounts'

/** Dots shown instead of an amount while amounts are hidden. */
export const HIDDEN = '•••••'

function read() {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Hide money amounts, like banking apps. Saved on this device only and shared
 * by every screen, so hiding on Home also hides amounts on Workers.
 */
export function useHideAmounts(): [boolean, () => void] {
  const [hidden, setHidden] = useState(read)
  useEffect(() => {
    const sync = () => setHidden(read())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  const toggle = () => {
    try {
      localStorage.setItem(KEY, read() ? '0' : '1')
    } catch {
      /* private mode: ignore */
    }
    window.dispatchEvent(new Event(EVENT))
  }
  return [hidden, toggle]
}
