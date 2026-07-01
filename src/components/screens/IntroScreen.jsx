import { useState } from 'react'
import { Search, RotateCcw } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import OpeningSequence from './OpeningSequence.jsx'
import LanguageToggle from '../ui/LanguageToggle.jsx'

export default function IntroScreen() {
  const { story, state, setScreen, markSeenOpening, t } = useGame()
  const { meta, skills } = story
  // Play the cinematic only the first time; later returns land straight on the briefing.
  const [phase, setPhase] = useState(state.seenOpening ? 'briefing' : 'opening')

  if (phase === 'opening') {
    return (
      <OpeningSequence
        story={story}
        onDone={() => {
          markSeenOpening()
          setPhase('briefing')
        }}
      />
    )
  }

  // Has the player already started? Then the primary button resumes instead of starting fresh.
  const sceneClues = story.clues.filter((c) => c.source === 'scene').length
  const hasProgress =
    Object.keys(state.chats).length > 0 ||
    state.usedPsychometry.length > 0 ||
    state.discovered.length > sceneClues

  return (
    <div className="world-real stage-bg h-full overflow-y-auto scroll">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-2 flex justify-end">
          <LanguageToggle />
        </div>
        <p className="mono text-xs tracking-[0.4em] uppercase accent-text">{t('intro.briefing')}</p>
        <h1 className="gold-gradient mt-2 text-5xl font-extrabold sm:text-6xl">{meta.title}</h1>
        <p className="mt-2 text-sm italic" style={{ color: 'var(--muted)' }}>{meta.subtitle}</p>

        <pre className="ascii glitch accent-text my-6 text-xs">{meta.victim.art}</pre>

        <div className="panel mt-2 rounded-xl p-4">
          <h3 className="mono mb-1 text-[10px] uppercase tracking-widest accent-text">{t('intro.victim')}</h3>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--ink)' }}>{meta.victim.name}</strong> — {meta.victim.bio}
          </p>
          <h3 className="mono mb-1 mt-4 text-[10px] uppercase tracking-widest accent-text">{t('intro.scene')}</h3>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>{meta.officialScene}</p>
        </div>

        <div className="panel mt-4 rounded-xl p-4">
          <h3 className="mono mb-2 text-[10px] uppercase tracking-widest accent-text">{t('intro.skills')}</h3>
          <ul className="space-y-2 text-sm">
            {Object.values(skills).map((s) => (
              <li key={s.name}>
                <span className="accent-text">{s.name}</span>
                <span style={{ color: 'var(--muted)' }}> — {s.blurb}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setScreen('playing')}
            className="btn inline-flex items-center gap-2 rounded-lg px-6 py-3 text-base"
            style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
          >
            <Search size={18} /> {hasProgress ? t('intro.continue') : t('intro.begin')}
          </button>
          <button onClick={() => setPhase('opening')} className="btn inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm">
            <RotateCcw size={15} /> {t('intro.replay')}
          </button>
        </div>
      </div>
    </div>
  )
}
