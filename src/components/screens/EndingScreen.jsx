import { RotateCcw, Check, X } from 'lucide-react'
import { useGame } from '../../engine/GameProvider.jsx'

export default function EndingScreen() {
  const { story, state, reset, t } = useGame()
  const result = state.finalResult
  const won = result?.won

  return (
    <div className={`${won ? 'world-real' : 'world-mind'} stage-bg h-full overflow-y-auto scroll`}>
      <div className="mx-auto max-w-2xl px-6 py-12">
        <p className="mono text-xs tracking-[0.4em] uppercase accent-text">
          {won ? t('end.caseClosed') : t('end.slips')}
        </p>
        <h1 className={`mt-2 text-4xl sm:text-5xl font-extrabold ${won ? 'gold-gradient' : ''}`}>
          {won ? t('end.won') : t('end.lost')}
        </h1>

        {result && (
          <div className="panel mt-6 rounded-xl p-4">
            <div className="mono mb-3 text-sm">
              {t('end.score', { score: result.score, total: result.total })}
            </div>
            <ul className="space-y-3">
              {result.perQuestion.map((r) => (
                <li key={r.id} className="text-sm">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5" style={{ color: r.correct ? 'var(--accent)' : '#ef6b6b' }}>
                      {r.correct ? <Check size={14} /> : <X size={14} />}
                    </span>
                    <div>
                      <div style={{ color: 'var(--muted)' }}>{r.prompt}</div>
                      <div style={{ color: r.correct ? 'var(--ink)' : '#ef8f6b' }}>
                        {t('end.yourAnswer', { answer: r.chosenLabel })}
                      </div>
                      {!r.correct && (
                        <div className="accent-text">{t('end.truth', { answer: r.correctLabel })}</div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 space-y-3 text-[15px] leading-relaxed">
          {won
            ? story.solution.reconstruction.map((line, i) => <p key={i}>{line}</p>)
            : <p>{story.solution.loss}</p>}
        </div>

        {!won && (
          <p className="mono mt-6 text-xs" style={{ color: 'var(--muted)' }}>
            {t('end.hint')}
          </p>
        )}

        <button
          onClick={reset}
          className="btn mt-8 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-base"
          style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
        >
          <RotateCcw size={17} /> {t('end.newGame')}
        </button>
      </div>
    </div>
  )
}
