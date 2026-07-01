import { useEffect } from 'react'

// A ~900ms full-screen veil played when crossing between worlds.
export default function WorldTransition({ to, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 880)
    return () => clearTimeout(t)
  }, [onDone])

  const word = to === 'mind' ? 'crossing the veil' : 'returning'

  return (
    <div className={`transition-veil ${to === 'real' ? 'to-real' : ''}`}>
      <div className="transition-ripple" />
      <div className="transition-word">{word}</div>
    </div>
  )
}
