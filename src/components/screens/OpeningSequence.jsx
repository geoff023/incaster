import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronRight, ChevronsRight } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'

// Full-screen, text-only opening crawl — a game-style cold open for the background story.
export default function OpeningSequence({ story, onDone }) {
  const { t } = useGame()
  const beats = useMemo(() => {
    const b = [{ kind: 'title' }]
    for (const line of story.meta.intro) b.push({ kind: 'line', text: line })
    return b
  }, [story])

  const [i, setI] = useState(0)
  const [show, setShow] = useState(false)
  const timers = useRef([])
  const clearAll = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const go = useCallback(
    (idx) => {
      clearAll()
      if (idx >= beats.length) {
        onDone()
        return
      }
      setI(idx)
      setShow(false)
      const beat = beats[idx]
      const text = beat.kind === 'title' ? story.meta.title + story.meta.subtitle : beat.text
      const hold = Math.max(2800, 1300 + text.length * 42)
      timers.current.push(setTimeout(() => setShow(true), 120))
      timers.current.push(setTimeout(() => setShow(false), hold))
      timers.current.push(setTimeout(() => go(idx + 1), hold + 1100))
    },
    [beats, onDone, story],
  )

  useEffect(() => {
    go(0)
    return clearAll
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Click / Space / Enter advances to the next beat; Escape skips the whole thing.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        clearAll()
        onDone()
      } else if (e.key === ' ' || e.key === 'Enter') {
        go(i + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [i, go, onDone])

  const beat = beats[i]

  return (
    <div className="cinematic" onClick={() => go(i + 1)}>
      <button
        className="cinematic-skip inline-flex items-center gap-1"
        onClick={(e) => {
          e.stopPropagation()
          clearAll()
          onDone()
        }}
      >
        {t('opening.skip')} <ChevronsRight size={13} />
      </button>

      {beat.kind === 'title' ? (
        <div className={`cinematic-line ${show ? 'show' : ''}`}>
          <p className="mono text-xs tracking-[0.5em] uppercase accent-text">{t('opening.presents')}</p>
          <h1 className="gold-gradient mt-4 text-5xl font-extrabold sm:text-6xl">{story.meta.title}</h1>
          <p className="mt-3 text-sm italic" style={{ color: 'var(--muted)' }}>{story.meta.subtitle}</p>
        </div>
      ) : (
        <p className={`cinematic-line cinematic-text ${show ? 'show' : ''}`}>{beat.text}</p>
      )}

      <div className="cinematic-hint inline-flex items-center gap-1">
        {t('opening.continue')} <ChevronRight size={12} />
      </div>
    </div>
  )
}
