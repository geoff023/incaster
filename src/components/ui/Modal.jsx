import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children, width = 'max-w-2xl' }) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-40 grid place-items-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className={`panel w-full ${width} max-h-[85vh] overflow-hidden rounded-xl shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b px-5 py-3" style={{ borderColor: 'var(--line)' }}>
          <h2 className="mono text-sm tracking-widest uppercase accent-text">{title}</h2>
          <button className="btn inline-flex items-center rounded p-1.5" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="scroll max-h-[72vh] overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  )
}
