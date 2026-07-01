import { useGame } from '../../engine/GameProvider.jsx'
import AsciiPortrait from './AsciiPortrait.jsx'

// The centered focal point: the active character as a large, breathing/blinking half-body figure.
export default function CharacterStage() {
  const { state, kind, activeCharacter, t, el } = useGame()

  if (!activeCharacter) {
    return (
      <div className="flex items-center justify-center py-10 text-center">
        <p className="mono text-sm" style={{ color: 'var(--muted)' }}>
          {kind === 'ghost' ? t('stage.chooseGhost') : t('stage.chooseSuspect')}
        </p>
      </div>
    )
  }

  const messages = state.chats[activeCharacter.id] || []
  const lastModel = [...messages].reverse().find((m) => m.role === 'model')

  return (
    <div className="flex flex-col items-center py-2 text-center">
      <AsciiPortrait
        art={activeCharacter.art}
        kind={kind}
        emotion={lastModel?.emotion}
        size="lg"
        blinkArt={activeCharacter.blinkArt}
      />
      <h3 className="mt-3 text-xl accent-text">{activeCharacter.name}</h3>
      <p className="text-xs" style={{ color: 'var(--muted)' }}>
        {kind === 'ghost' ? activeCharacter.boundTo : activeCharacter.relationship}
      </p>
      <p className="mono mt-1 text-[10px] uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
        {kind === 'ghost' ? t('tag.deadTruth') : t('tag.livingLie')}
        {lastModel?.emotion ? ` · ${el(lastModel.emotion)}` : ''}
      </p>
    </div>
  )
}
