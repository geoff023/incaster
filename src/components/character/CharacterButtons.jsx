import { User, Ghost, Lock } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'

// Real world -> suspect buttons. Mind world -> ghost buttons (locked ones shown faintly).
export default function CharacterButtons() {
  const { state, story, kind, select, t } = useGame()

  if (kind === 'ghost') {
    const unlocked = new Set(state.unlockedGhosts)
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {story.ghosts.map((g) => {
          const isUnlocked = unlocked.has(g.id)
          const active = state.activeId === g.id
          return (
            <button
              key={g.id}
              disabled={!isUnlocked}
              onClick={() => select(g.id)}
              className={`btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active ? 'btn-active' : ''}`}
              title={isUnlocked ? g.boundTo : 'This echo is not yet within reach...'}
            >
              {isUnlocked ? <Ghost size={15} /> : <Lock size={14} />}
              {isUnlocked ? g.name : t('ghost.locked')}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {story.suspects.map((s) => {
        const active = state.activeId === s.id
        return (
          <button
            key={s.id}
            onClick={() => select(s.id)}
            className={`btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active ? 'btn-active' : ''}`}
            title={s.relationship}
          >
            <User size={15} /> {s.name}
          </button>
        )
      })}
    </div>
  )
}
