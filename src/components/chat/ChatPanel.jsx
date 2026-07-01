import { useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import MessageList from './MessageList.jsx'

export default function ChatPanel() {
  const { state, kind, activeCharacter, talk, error, t } = useGame()
  const [draft, setDraft] = useState('')

  if (!activeCharacter) return null

  const messages = state.chats[activeCharacter.id] || []

  function submit(e) {
    e.preventDefault()
    if (!draft.trim() || state.busy) return
    talk(draft)
    setDraft('')
  }

  return (
    <div className="panel flex flex-1 flex-col overflow-hidden rounded-xl min-h-[280px]">
      <MessageList messages={messages} busy={state.busy} characterName={activeCharacter.name} />

      {error && (
        <p className="mono inline-flex items-center gap-1.5 px-4 pb-1 text-[11px]" style={{ color: '#ef8f6b' }}>
          <AlertTriangle size={12} /> {error}
        </p>
      )}

      <form onSubmit={submit} className="flex gap-2 border-t p-3" style={{ borderColor: 'var(--line)' }}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={state.busy}
          placeholder={kind === 'ghost' ? t('chat.askGhost') : t('chat.askSuspect')}
          className="panel flex-1 rounded-lg px-3 py-2 text-sm outline-none"
          style={{ color: 'var(--ink)' }}
        />
        <button type="submit" disabled={state.busy || !draft.trim()} className="btn rounded-lg px-4 py-2 text-sm">
          {t('chat.send')}
        </button>
      </form>
    </div>
  )
}
