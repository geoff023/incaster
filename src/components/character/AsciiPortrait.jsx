import { useEffect, useState } from 'react'

// Mood tints the portrait; ghosts flicker + drift; the living breathe, sigh, and blink.
const MOOD_COLOR = {
  calm: 'var(--ink)',
  defensive: '#e6c98a',
  nervous: '#e6c98a',
  evasive: '#e6c98a',
  fearful: '#ef8f6b',
  angry: '#ef6b6b',
  sorrowful: '#8aa6e6',
  cryptic: 'var(--spectral)',
  cornered: '#ef6b6b',
}

// blinkArt: the eyes-closed frame, shown briefly during a blink.
export default function AsciiPortrait({ art, kind = 'suspect', emotion, size = 'md', blinkArt }) {
  const isGhost = kind === 'ghost'
  const color = isGhost ? undefined : MOOD_COLOR[emotion] || 'var(--ink)'
  // Faces are ~54 chars wide, so they need a smaller font than the compact ghost icons.
  // Tweak these px values to scale the portraits up or down.
  const sizeCls =
    size === 'sm'
      ? 'text-[8px]'
      : size === 'lg'
        ? isGhost
          ? 'text-[12px]'
          : 'text-[8px] sm:text-[9px]'
        : 'text-[11px] sm:text-xs'

  const [closed, setClosed] = useState(false)

  // Schedule natural, slightly-random blinks (with the occasional double-blink).
  useEffect(() => {
    if (!blinkArt) return
    let alive = true
    const timers = []
    const wink = (ms, fn) => { const t = setTimeout(fn, ms); timers.push(t); return t }
    const loop = () => {
      wink(2600 + Math.random() * 3800, () => {
        if (!alive) return
        setClosed(true)
        wink(150, () => {
          if (!alive) return
          setClosed(false)
          if (Math.random() < 0.22) {
            wink(170, () => { if (alive) setClosed(true) })
            wink(320, () => { if (alive) { setClosed(false); loop() } })
          } else {
            loop()
          }
        })
      })
    }
    loop()
    return () => { alive = false; timers.forEach(clearTimeout) }
  }, [blinkArt])

  const shown = closed && blinkArt ? blinkArt : art

  const pre = (
    <pre
      className={`ascii ${sizeCls} ${isGhost ? 'ascii-ghost glitch-ghost' : 'glitch'}`}
      style={color ? { color } : undefined}
      aria-hidden="true"
    >
      {shown}
    </pre>
  )

  // Ghosts drift; the living breathe. Nest so the transforms don't fight.
  return (
    <div className={`text-center ${isGhost ? 'sway' : ''}`}>
      <div className="breathe">{pre}</div>
    </div>
  )
}
