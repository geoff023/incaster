import { useState } from 'react'
import { Gavel } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'
import Modal from '../ui/Modal.jsx'

// The Final Solution — a fixed examination the detective must answer to close the case.
export default function FinalSolutionPanel({ open, onClose }) {
  const { story, submitFinal, canAccuse, t } = useGame()
  const { intro, questions } = story.finalSolution
  const [answers, setAnswers] = useState({})
  const ready = canAccuse()

  const answeredCount = questions.filter((q) => answers[q.id]).length
  const allAnswered = answeredCount === questions.length

  function pick(qid, oid) {
    setAnswers((a) => ({ ...a, [qid]: oid }))
  }

  function commit() {
    if (!allAnswered) return
    submitFinal(answers)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={t('final.title')} width="max-w-2xl">
      {!ready ? (
        <div className="panel rounded-lg p-4 text-sm" style={{ color: 'var(--muted)' }}>
          {story.solution.requiredHint}
        </div>
      ) : (
        <>
          <p className="mb-1 text-sm italic" style={{ color: 'var(--muted)' }}>{intro}</p>
          <p className="mono mb-5 text-xs accent-text">
            {t('final.answerAll', { n: questions.length })}
          </p>

          <ol className="space-y-5">
            {questions.map((q, i) => (
              <li key={q.id}>
                <div className="mb-2 text-sm">
                  <span className="mono mr-2 accent-text">{i + 1}.</span>
                  {q.prompt}
                </div>
                <div className="flex flex-col gap-2">
                  {q.options.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => pick(q.id, o.id)}
                      className={`btn rounded-lg px-3 py-2 text-left text-sm ${answers[q.id] === o.id ? 'btn-active' : ''}`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-center justify-between">
            <span className="mono text-xs" style={{ color: 'var(--muted)' }}>
              {t('final.answered', { n: answeredCount, m: questions.length })}
            </span>
            <button
              onClick={commit}
              disabled={!allAnswered}
              className="btn inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm"
              style={allAnswered ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined}
            >
              <Gavel size={15} /> {t('final.deliver')}
            </button>
          </div>
        </>
      )}
    </Modal>
  )
}
