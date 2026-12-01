import { useEffect, useRef } from 'react'

/** Shared behavior for single-control dialogs: scroll lock, Escape, focus in and back out */
export function useDialog(onClose: () => void) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      // The close button is the only control, so focus stays on it
      if (e.key === 'Tab') e.preventDefault()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = overflow
      opener?.focus({ preventScroll: true })
    }
  }, [onClose])

  return closeRef
}
