import { useState } from 'react'
import { Link2, Sparkles } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import Modal from '../ui/Modal.jsx'

export default function LogicLinkBoard({ open, onClose }) {
  const { story, discoveredSet, tryLink, t } = useGame()
  const [picks, setPicks] = useState([])
  const [result, setResult] = useState(null) // { ok, text }

  // Only non-deduction clues are useful inputs to combine.
  const pool = story.clues.filter((c) => discoveredSet.has(c.id) && c.source !== 'deduction')

  function toggle(id) {
    setResult(null)
    setPicks((p) => {
      if (p.includes(id)) return p.filter((x) => x !== id)
      if (p.length >= 2) return [p[1], id]
      return [...p, id]
    })
  }

  function combine() {
    if (picks.length !== 2) return
    const link = tryLink(picks[0], picks[1])
    if (!link) {
      setResult({ ok: false, text: t('logic.noLink') })
      return
    }
    const yielded = story.clues.find((c) => c.id === link.yields)
    setResult({ ok: true, text: `${yielded.label} — ${yielded.text}` })
    setPicks([])
  }

  return (
    <Modal open={open} onClose={onClose} title={t('logic.title')} width="max-w-3xl">
      <p className="mono mb-4 text-xs" style={{ color: 'var(--muted)' }}>
        {t('logic.intro')}
      </p>

      <div className="grid max-h-[40vh] gap-2 overflow-y-auto sm:grid-cols-2 scroll">
        {pool.map((c) => (
          <button
            key={c.id}
            onClick={() => toggle(c.id)}
            className={`btn rounded-lg p-2.5 text-left text-sm ${picks.includes(c.id) ? 'btn-active' : ''}`}
          >
            <div>{c.label}</div>
            <div className="mt-0.5 text-[11px]" style={{ color: 'var(--muted)' }}>{c.text}</div>
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={combine} disabled={picks.length !== 2} className="btn inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm">
          <Link2 size={15} /> {t('logic.bind')}
        </button>
        <span className="mono text-xs" style={{ color: 'var(--muted)' }}>
          {t('logic.selected', { n: picks.length })}
        </span>
      </div>

      {result && (
        <div
          className="toast-in panel mt-4 rounded-lg p-4 text-sm"
          style={{ borderColor: result.ok ? 'var(--accent)' : 'var(--line)' }}
        >
          {result.ok && (
            <span className="accent-text mr-1 inline-flex items-center gap-1 align-middle">
              <Sparkles size={13} /> {t('logic.breakthrough')}
            </span>
          )}
          {result.text}
        </div>
      )}
    </Modal>
  )
}
