import { useState } from 'react'
import { Eye, Hand, Link2, BookOpen, Scroll } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import Casebook from '../casebook/Casebook.jsx'
import PsychometryPanel from '../casebook/PsychometryPanel.jsx'
import LogicLinkBoard from '../casebook/LogicLinkBoard.jsx'
import FinalSolutionPanel from '../casebook/AccusationPanel.jsx'

export default function SkillBar() {
  const { state, story, discoveredSet, toggleInsight, t } = useGame()
  const [modal, setModal] = useState(null) // 'casebook' | 'psychometry' | 'logic' | 'accuse'

  const found = story.clues.filter((c) => discoveredSet.has(c.id)).length

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={toggleInsight}
        className={`btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${state.insight ? 'btn-active' : ''}`}
        title={story.skills.insight.blurb}
      >
        <Eye size={15} /> {t('skill.insight')} {state.insight ? t('common.on') : t('common.off')}
      </button>

      <button onClick={() => setModal('psychometry')} className="btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm" title={story.skills.psychometry.blurb}>
        <Hand size={15} /> {t('skill.psychometry')}
      </button>

      <button onClick={() => setModal('logic')} className="btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm" title={story.skills.logicLink.blurb}>
        <Link2 size={15} /> {t('skill.logicLink')}
      </button>

      <div className="mx-1 h-6 w-px" style={{ background: 'var(--line)' }} />

      <button onClick={() => setModal('casebook')} className="btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm">
        <BookOpen size={15} /> {t('nav.casebook')} <span className="mono text-xs" style={{ color: 'var(--muted)' }}>({found})</span>
      </button>

      <button
        onClick={() => setModal('accuse')}
        className="btn inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm"
        style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
      >
        <Scroll size={15} /> {t('nav.finalSolution')}
      </button>

      <Casebook open={modal === 'casebook'} onClose={() => setModal(null)} />
      <PsychometryPanel open={modal === 'psychometry'} onClose={() => setModal(null)} />
      <LogicLinkBoard open={modal === 'logic'} onClose={() => setModal(null)} />
      <FinalSolutionPanel open={modal === 'accuse'} onClose={() => setModal(null)} />
    </div>
  )
}
