import { useEffect, useRef } from 'react'
import { Eye } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'

export default function MessageList({ messages, busy, characterName }) {
  const { t, el } = useGame()
  const endRef = useRef(null)
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, busy])

  return (
    <div className="scroll flex-1 space-y-3 overflow-y-auto px-1 py-2">
      {messages.length === 0 && (
        <p className="mono mt-6 text-center text-xs" style={{ color: 'var(--muted)' }}>
          {t('chat.empty')}
        </p>
      )}

      {messages.map((m, i) =>
        m.role === 'user' ? (
          <div key={i} className="flex justify-end">
            <div className="max-w-[80%] rounded-2xl rounded-br-sm px-3 py-2 text-sm" style={{ background: 'var(--accent-soft)' }}>
              {m.text}
            </div>
          </div>
        ) : (
          <div key={i} className="flex flex-col items-start">
            <div className="panel max-w-[85%] rounded-2xl rounded-bl-sm px-3 py-2 text-sm">
              {m.text}
            </div>
            <div className="mt-1 flex items-center gap-2 pl-1">
              {m.emotion && (
                <span className="mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                  {el(m.emotion)}
                </span>
              )}
              {m.stressTell && (
                <span className="toast-in mono inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px]" style={{ background: 'rgba(239,107,107,0.12)', color: '#ef8f6b' }}>
                  <Eye size={11} /> {m.stressTell}
                </span>
              )}
            </div>
          </div>
        ),
      )}

      {busy && (
        <div className="flex items-center gap-2 pl-1 text-sm" style={{ color: 'var(--muted)' }}>
          <span className="mono text-xs">{t('chat.thinking', { name: characterName })}</span>
          <span className="animate-pulse">…</span>
        </div>
      )}
      <div ref={endRef} />
    </div>
  )
}
