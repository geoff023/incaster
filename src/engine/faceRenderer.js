// Procedural luminance-ASCII portrait renderer.
// Shades a head with a simple lighting model and maps brightness to a density ramp
// (" .:-=+*#%@"), the photo-to-ASCII look. Returns eyes-open and eyes-closed frames
// so portraits can blink. Deterministic (hash noise, no Math.random) for stable output.

const RAMP = ' .:-=+*#%@' // light -> dark, 10 steps

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
function ss(a, b, x) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
function hash(x, y) {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return s - Math.floor(s)
}

const PRESETS = {
  // hair: 'short'|'long'|'bun'|'balding'|'wild'|'none' ; beard 0..1 ; mouth -1..1
}

export function renderFace(o = {}) {
  const W = o.w ?? 54
  const H = o.h ?? 30
  const ghost = !!o.ghost
  const cx = o.cx ?? W / 2
  const cy = o.cy ?? H * 0.42
  const rx = o.rx ?? 15
  const ry = o.ry ?? 11.5
  const hair = o.hair ?? 'short'
  const beard = o.beard ?? 0
  const brow = o.brow ?? 0 // tilt/intensity
  const mouth = o.mouth ?? 0 // -1 frown .. 1 smile
  const accessory = o.accessory ?? null
  const hollow = ghost || o.hollow
  const eyeNx = o.eyeNx ?? 0.4

  // hairline curve (normalized ny) by style
  function hairTop(nx) {
    const base = -0.34 - 0.12 * nx * nx
    if (hair === 'balding') return -0.78
    if (hair === 'wild') return base - 0.12 + (hash(nx * 50, 7) - 0.5) * 0.34
    return base
  }

  function hairAt(nx, ny, r2, x, y) {
    if (hair === 'none' || hair === 'bald') {
      // a little side/back fringe so the head doesn't float
      if (Math.abs(nx) > 0.78 && ny < 0.2 && r2 <= 1.12) return 0.8
      return 0
    }
    let m = 0
    // top cap (covers crown, extends just beyond the skull)
    if (r2 <= 1.22 && ny < hairTop(nx)) m = 1
    // sideburns / temples
    if (Math.abs(nx) > 0.74 && ny < 0.2 && r2 <= 1.12) m = Math.max(m, 0.85)
    if (hair === 'balding') {
      // only sides + thin back band; bare crown
      m = 0
      if (Math.abs(nx) > 0.5 && ny < 0.15 && r2 <= 1.12) m = 0.85
      if (ny < -0.62 && r2 <= 1.18) m = 0.7
    }
    if (hair === 'long') {
      // strands framing the face down to the shoulders
      if (Math.abs(nx) > 0.78 && ny > -0.4 && ny < 1.7 && Math.abs((x - cx) / rx) < 1.12) {
        m = Math.max(m, 0.92)
      }
    }
    if (hair === 'bun') {
      const bx = (x - cx) / (rx * 0.42)
      const by = (y - (cy - ry * 1.28)) / (ry * 0.42)
      if (bx * bx + by * by < 1) m = 1
    }
    return m
  }

  function frame(closed) {
    let out = ''
    for (let y = 0; y < H; y++) {
      let row = ''
      for (let x = 0; x < W; x++) {
        const nx = (x - cx) / rx
        const ny = (y - cy) / ry
        const r2 = nx * nx + ny * ny
        let d = null // null = background

        // --- shoulders / clothing (behind) ---
        const shTop = cy + ry * 1.0
        if (y >= shTop) {
          const hw = rx * 0.95 + (y - shTop) * 1.5
          if (Math.abs(x - cx) < hw) {
            const t = (y - shTop) / Math.max(1, H - shTop)
            d = 0.62 + 0.16 * Math.abs((x - cx) / hw) - 0.08 * (1 - t)
          }
        }
        // --- neck ---
        if (y >= cy + ry * 0.76 && y <= cy + ry * 1.14 && Math.abs(x - cx) < rx * 0.34) {
          d = 0.52 + 0.24 * Math.abs((x - cx) / (rx * 0.34))
        }

        // --- head skin (lit sphere) ---
        if (r2 <= 1.06) {
          const nz = Math.sqrt(Math.max(0, 1 - Math.min(1, r2)))
          const diff = Math.max(0, nx * -0.45 + ny * -0.55 + nz * 0.7)
          let s = 0.36 - 0.34 * diff // lighter skin so the face reads bright
          s += ss(0.84, 1.1, r2) * 0.46 // thin rim darkening at the very edge
          d = s
        }

        // --- hair (over head + crown) ---
        const hm = hairAt(nx, ny, r2, x, y)
        if (hm > 0.4) {
          const hd = 0.9 + (hash(x, y) - 0.5) * 0.12
          d = d === null ? hd : d * (1 - hm) + hd * hm
        }

        // --- facial features (only on the face, not hair) ---
        const onFace = r2 <= 1.0 && (hm <= 0.4 || ny > hairTop(nx))
        if (onFace && d !== null) {
          const eyeNy = -0.06
          for (const sgn of [-1, 1]) {
            const dxc = nx - sgn * eyeNx
            if (closed) {
              if (Math.abs(ny - eyeNy) < 0.045 && Math.abs(dxc) < 0.2) d = 0.8 // shut lid
            } else {
              const ex = dxc / 0.22
              const ey = (ny - eyeNy) / 0.15
              const e2 = ex * ex + ey * ey
              if (e2 < 1) {
                d = hollow ? 0.86 : 0.34 // eye white / hollow socket
                if (e2 < 0.42) d = 0.93 // iris + pupil
                if (!hollow && dxc < -0.02 && ny - eyeNy < -0.01 && e2 < 0.3) d = 0.16 // glint
              }
            }
            // eyebrow
            if (Math.abs(dxc) < 0.18 && Math.abs(ny - (eyeNy - 0.24 - sgn * brow * 0.04)) < 0.045) {
              d = Math.max(d, 0.7 + Math.abs(brow) * 0.18)
            }
          }
          // nose: right-side shadow + nostrils + tip highlight
          if (Math.abs(nx) < 0.12 && ny > eyeNy + 0.05 && ny < 0.32) {
            if (nx > -0.02) d = Math.min(1, d + 0.16)
            if (nx < -0.03 && ny > 0.18 && ny < 0.27) d = Math.max(0, d - 0.12)
          }
          if (ny > 0.27 && ny < 0.33 && Math.abs(Math.abs(nx) - 0.07) < 0.03) d = Math.max(d, 0.62)
          // mouth
          const mW = 0.3
          const curve = mouth * (1 - Math.min(1, (nx / mW) ** 2)) * 0.07
          if (Math.abs(nx) < mW && Math.abs(ny - (0.52 - curve)) < 0.05) d = Math.max(d, 0.52)
          // beard
          if (beard > 0 && ny > 0.16) {
            d = Math.max(d, 0.6 + beard * 0.24 + (hash(x, y) - 0.5) * 0.12)
          }
          // monocle around the right eye
          if (accessory === 'monocle') {
            const md = Math.sqrt((nx - eyeNx) ** 2 + ((ny - eyeNy) * 0.85) ** 2)
            if (Math.abs(md - 0.2) < 0.022) d = 0.95
          }
        }

        // --- ghost treatment: lower contrast, dissolve at the bottom ---
        if (d !== null && ghost) {
          d = 0.34 + (d - 0.34) * 0.72
          const fade = ss(H * 0.78, H * 1.05, y) // bottom dissolves into mist
          if (fade > 0 && hash(x * 3, y * 3) < fade) d = null
        }

        if (d === null) {
          row += ghost ? ' ' : '='
        } else {
          d = clamp01(d + (hash(x, y) - 0.5) * 0.04) // dither to avoid banding
          row += RAMP[Math.round(d * (RAMP.length - 1))]
        }
      }
      out += row
      if (y < H - 1) out += '\n'
    }
    return out
  }

  return { open: frame(false), blink: frame(true) }
}

export { PRESETS }
