import { type ReactNode, useEffect, useRef } from 'react'
import { lockScroll } from '@/lib/scroll.ts'

interface Props {
  open: boolean
  onClose: () => void
  label: string
  className?: string
  children: ReactNode
}

/** Native <dialog>: focus trap, Escape and focus return come from the browser. */
export function Modal({ open, onClose, label, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (!open) return
    el.showModal()
    lockScroll(true)
    return () => {
      el.close()
      lockScroll(false)
    }
  }, [open])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
      className={className}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && children}
    </dialog>
  )
}
