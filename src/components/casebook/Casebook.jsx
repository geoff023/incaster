import { useState } from 'react'
import { useGame } from '../../engine/GameProvider.jsx'
import Modal from '../ui/Modal.jsx'

const SOURCE_COLOR = {
  scene: '#6b7280',
  suspect: '#4f7fd8',
  ghost: '#2bb3aa',
  object: '#9b6dd8',
  deduction: '#c79a3a',
}

export default function Casebook({ open, onClose }) {
  const { story, discoveredSet, t } = useGame()
  const srcLabel = (s) => t('source.' + s)
  const found = story.clues.filter((c) => discoveredSet.has(c.id))
  const [selectedId, setSelectedId] = useState(null)
  // Default to the most recently uncovered clue.
  const selected = found.find((c) => c.id === selectedId) || found[found.length - 1] || null
  const timeline = story.timeline.filter((t) => discoveredSet.has(t.revealedBy))

  return (
    <Modal open={open} onClose={onClose} title={t('casebook.title')} width="max-w-4xl">
      <div className="book">
        <div className="book-pages">
          {/* LEFT PAGE — case file + reconstructed timeline */}
          <div className="book-page left">
            <div className="text-[10px] uppercase tracking-[0.22em]" style={{ color: '#8a7350' }}>
              {t('casebook.caseFile')}
            </div>
            <h3 className="mt-1 text-lg font-bold" style={{ color: '#2e2519' }}>
              {story.meta.title}
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: '#7a6a52' }}>
              {t('casebook.cluesCount', { n: found.length, m: story.clues.length })}
            </p>

            <div className="mt-5 text-[10px] uppercase tracking-[0.22em]" style={{ color: '#8a7350' }}>
              {t('casebook.timeline')}
            </div>
            {timeline.length === 0 ? (
              <p className="mt-2 text-sm" style={{ color: '#7a6a52' }}>
                {t('casebook.timelineEmpty')}
              </p>
            ) : (
              <ol className="mt-3 space-y-2.5 border-l-2 pl-3" style={{ borderColor: 'rgba(120,90,40,0.3)' }}>
                {timeline.map((ev, i) => (
                  <li key={i}>
                    <div className="text-xs font-semibold" style={{ color: '#3a2f1e' }}>{ev.time}</div>
                    <div className="text-sm" style={{ color: '#4a3f2c' }}>{ev.text}</div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="book-spine" />

          {/* RIGHT PAGE — the selected piece of evidence */}
          <div className="book-page right">
            {selected ? (
              <>
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[10px] uppercase tracking-[0.22em]" style={{ color: '#8a7350' }}>
                    {t('casebook.evidence')}
                  </div>
                  <span className="book-stamp" style={{ color: SOURCE_COLOR[selected.source] }}>
                    {srcLabel(selected.source)}
                  </span>
                </div>
                <h3
                  className="mt-3 text-xl font-bold"
                  style={{ color: selected.source === 'deduction' ? '#9a6f1e' : '#2e2519' }}
                >
                  {selected.label}
                </h3>
                <div className="mt-2 h-px" style={{ background: 'rgba(120,90,40,0.25)' }} />
                <p className="mt-4 text-[15px] leading-relaxed" style={{ color: '#3f3424' }}>
                  {selected.text}
                </p>
                <p className="mt-8 text-xs italic" style={{ color: '#8a7350' }}>
                  {t('casebook.filedUnder', { source: srcLabel(selected.source) })}
                </p>
              </>
            ) : (
              <p className="text-sm" style={{ color: '#7a6a52' }}>{t('casebook.noEvidence')}</p>
            )}
          </div>
        </div>

        {/* BOOKMARKS — one ribbon per piece of evidence, coloured by source */}
        <div className="bm-rail scroll">
          {found.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className={`bookmark ${selected?.id === c.id ? 'active' : ''}`}
              style={{ '--bm': SOURCE_COLOR[c.source] }}
              title={`${c.label} · ${srcLabel(c.source)}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </Modal>
  )
}
