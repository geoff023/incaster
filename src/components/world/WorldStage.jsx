import { useEffect, useState } from 'react'
import { Users, Ghost, Home } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import CharacterButtons from '../character/CharacterButtons.jsx'
import CharacterStage from '../character/CharacterStage.jsx'
import ChatPanel from '../chat/ChatPanel.jsx'
import SkillBar from '../chat/SkillBar.jsx'
import WorldTransition from './WorldTransition.jsx'
import LanguageToggle from '../ui/LanguageToggle.jsx'

export default function WorldStage() {
  const { state, story, t, setScreen, setWorld, clearReveal } = useGame()
  const [transitionTo, setTransitionTo] = useState(null)

  const isMind = state.world === 'mind'

  // Auto-dismiss the reveal toast.
  useEffect(() => {
    if (!state.lastReveal.length) return
    const t = setTimeout(clearReveal, 4200)
    return () => clearTimeout(t)
  }, [state.lastReveal, clearReveal])

  function crossTo(world) {
    if (world === state.world) return
    setTransitionTo(world)
  }

  function finishTransition() {
    setWorld(transitionTo)
    setTransitionTo(null)
  }

  const revealedClues = state.lastReveal
    .map((id) => story.clues.find((c) => c.id === id))
    .filter(Boolean)

  return (
    <div className={`stage-bg flex h-full flex-col ${isMind ? 'world-mind scanlines' : 'world-real'} relative overflow-hidden`}>
      {transitionTo && <WorldTransition to={transitionTo} onDone={finishTransition} />}

      {/* top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3" style={{ borderColor: 'var(--line)' }}>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setScreen('intro')}
            className="btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
            title={t('nav.titleHint')}
          >
            <Home size={15} /> {t('nav.title')}
          </button>
          <LanguageToggle />
          <div>
            <h1 className="mono gold-gradient text-sm font-semibold tracking-[0.3em] uppercase">INCASTER</h1>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>{story.meta.title}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => crossTo('real')}
            className={`btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${!isMind ? 'btn-active' : ''}`}
          >
            <Users size={15} /> {t('world.real')}
          </button>
          <button
            onClick={() => crossTo('mind')}
            className={`btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${isMind ? 'btn-active' : ''}`}
          >
            <Ghost size={15} /> {t('world.mind')}
          </button>
        </div>
      </header>

      {/* reveal toast */}
      {revealedClues.length > 0 && (
        <div className="pointer-events-none absolute left-1/2 top-20 z-30 -translate-x-1/2">
          <div className="toast-in panel rounded-lg px-4 py-2 text-sm shadow-xl">
            <span className="accent-text mono mr-2 text-xs uppercase">{t('toast.newClue')}</span>
            {revealedClues.map((c) => c.label).join(' · ')}
          </div>
        </div>
      )}

      {/* body */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto scroll p-4">
        <div className="flex flex-col items-center gap-2">
          <p className="mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
            {isMind ? t('label.echoes') : t('label.living')}
          </p>
          <CharacterButtons />
        </div>

        <CharacterStage />

        <ChatPanel />

        <div className="border-t pt-3" style={{ borderColor: 'var(--line)' }}>
          <SkillBar />
        </div>
      </div>
    </div>
  )
}
