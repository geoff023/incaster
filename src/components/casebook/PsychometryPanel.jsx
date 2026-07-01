import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import Modal from '../ui/Modal.jsx'

export default function PsychometryPanel({ open, onClose }) {
  const { story, state, usePsychometry, t } = useGame()
  const [active, setActive] = useState(null) // { objectId, echoes, note, unlockedName }

  function touch(obj) {
    usePsychometry(obj.id)
    const ghost = obj.unlocksGhost ? story.ghosts.find((g) => g.id === obj.unlocksGhost) : null
    setActive({
      objectId: obj.id,
      name: obj.name,
      echoes: obj.echoes,
      note: obj.note,
      unlockedName: ghost?.name || null,
    })
  }

  return (
    <Modal open={open} onClose={onClose} title={t('psy.title')} width="max-w-2xl">
      <p className="mono mb-4 text-xs" style={{ color: 'var(--muted)' }}>
        {t('psy.intro')}
      </p>

      <div className="grid gap-3 sm:grid-cols-3">
        {story.objects.map((obj) => {
          const used = state.usedPsychometry.includes(obj.id)
          return (
            <button
              key={obj.id}
              onClick={() => touch(obj)}
              className={`btn rounded-lg p-3 text-left text-sm ${active?.objectId === obj.id ? 'btn-active' : ''}`}
            >
              <div>{obj.name}</div>
              <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>
                {obj.location}
              </div>
              {used && (
                <div className="mono mt-1 inline-flex items-center gap-1 text-[10px] accent-text">
                  <Check size={11} /> {t('psy.touched')}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {active && (
        <div className="toast-in panel mt-5 rounded-lg p-4">
          <div className="mono text-[10px] uppercase tracking-widest accent-text">{active.name}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {active.echoes.map((e) => (
              <span key={e} className="rounded-full px-3 py-1 text-xs" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                {e}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm italic" style={{ color: 'var(--muted)' }}>
            {active.note}
          </p>
          {active.unlockedName && (
            <p className="mono mt-3 inline-flex items-center gap-1.5 text-xs" style={{ color: 'var(--spectral)' }}>
              <Sparkles size={13} /> {t('psy.echoStirs', { name: active.unlockedName })}
            </p>
          )}
        </div>
      )}
    </Modal>
  )
}
