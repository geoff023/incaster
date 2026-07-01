// Generates src/data/stories/portraits.js.
// Run with:  npm run gen:portraits
// The living (suspects + victim) are rendered as luminance-ASCII faces.
// The ghosts keep their original hand-drawn block-art icons (clock, safe, lens,
// pen, hearth). After generating you can hand-edit portraits.js directly.
import { writeFileSync } from 'node:fs'
import { renderFace } from '../src/engine/faceRenderer.js'

// Living characters — procedurally rendered faces. Tweak and re-run.
const SPECS = {
  victim: { hair: 'balding', beard: 0.65, brow: 0.3, mouth: -0.2 },
  helena: { hair: 'bun', rx: 14, brow: 0.4, mouth: -0.1 },
  marcus: { hair: 'wild', rx: 16, brow: 0.6, mouth: 0.15 },
  victor: { hair: 'balding', beard: 0.55, accessory: 'monocle', mouth: -0.05 },
  eleanor: { hair: 'long', rx: 14, brow: -0.2, mouth: 0.3 },
}

// Ghosts — original block-art icons (spectral, themed to each spirit's object).
const GHOSTS = {
  clockHall: `       ░▒▓▓████▓▓▒░
     ░▒▓██▀▀▀▀▀▀██▓▒░
    ░▓█▘  ▒▒▒▒▒▒  ▝█▓░
    ▒█▌ ▕  ▘12▝  ▏ ▐█▒
    ▓█  ▕ 9  ◉──▶ ▏ █▓
    ▒█▌ ▕   ▖6▗   ▏ ▐█▒
    ░▓█▖  ▒▒▒▒▒▒  ▗█▓░
     ░▒▓██▄▄▄▄▄▄██▓▒░
       ░▒▓▓████▓▓▒░
      ╲ ░▒▓╱╲▓▒░ ╱
        ░ ╲░▒░╱ ░`,
  safekeeper: `    ▟▓████████████▓▙
    █▀▀▀▀▀▀▀▀▀▀▀▀▀▀█
    █ ░▒▒▒▒▒▒▒▒▒▒░ █
    █ ▒ ▟▀▙  ▟▀▙ ▒ █
    █ ▒ ▜▄▛  ▜▄▛ ▒ █
    █ ░▒   ╺╋╸   ▒░ █
    █ ▒▓ ◟▄▄▄▄◞ ▓▒ █
    █ ░▒▒▒▒▒▒▒▒▒▒░ █
    █▄▄▄▄[▪▪▪▪]▄▄▄▄█
    ▜▓████████████▓▛`,
  astronomersLens: `        ░▒▓██▓▒░
      ░▒▓██████▓▒░
     ░▓██▀▒▒▒▒▀██▓░
    ░▓█▌ ◜▀▀▀▀◝ ▐█▓░
    ▒▓█  ▕ ◉◉ ▏  █▓▒
    ░▓█▌ ◟▄▄▄▄◞ ▐█▓░
     ░▓██▄▒▒▒▒▄██▓░
       ░▒▓████▓▒░
        ╲▏ ██ ▕╱
       ░▒▏ ██ ▕▒░
      ░▒░ ▟██▙ ░▒░`,
  fountainPen: `      ░  ▒   ░  ▒
    ▒  ░ ╲▒▒╱ ░  ▒
      ░▒▓ ◠  ◠ ▓▒░
     ░▒▓  ░  ░  ▓▒░
      ░▒▓ ░╶┬╴░ ▓▒░
       ░▒░  │  ░▒░
      ░  ░ ╿ ░  ░
     ░ ▒  ╲▒╱  ▒ ░
        ░ ╲╿╱ ░
         ░ ▿ ░`,
  fireplace: `        ░   ▒   ░
      ▒  ░ ▒▓▒ ░  ▒
     ░▒ ░▒▓ ▓ ▓▒░ ▒░
     ▒▓ ◢▓███▓◣ ▓▒
     ▓▒▐ ▜▀ ▀▛ ▌▒▓
     ▒▓  ◥▓▆▆▓◤  ▓▒
     ░▒▓▄▄▄▄▄▄▄▄▓▒░
     ▓███▓▒░░▒▓███▓
     ▀█▀ ▀▀▀▀▀▀ ▀█▀`,
}

const tick = '`'
const header = `// ============================================================================
// PORTRAITS — editable ASCII art for every character.
//
// These are plain multiline strings. Edit them freely by hand to change a face.
//   open  = the portrait shown normally
//   blink = shown for a split second when the character blinks (ghosts don't blink,
//           so their two frames are identical)
//
// The victim uses its closed-eyes frame as the displayed portrait (he is dead).
//
// Living faces come from src/engine/faceRenderer.js; ghosts are hand-drawn icons.
// Regenerate with:  npm run gen:portraits   (this OVERWRITES this file)
// ============================================================================

export const PORTRAITS = {
`

function entry(id, open, blink) {
  return (
    `  ${id}: {\n` +
    `    open: String.raw` + tick + '\n' + open + '\n' + tick + ',\n' +
    `    blink: String.raw` + tick + '\n' + blink + '\n' + tick + ',\n' +
    `  },\n`
  )
}

let out = header
for (const [id, spec] of Object.entries(SPECS)) {
  const f = renderFace(spec)
  out += entry(id, f.open, f.blink)
}
for (const [id, art] of Object.entries(GHOSTS)) {
  out += entry(id, art, art) // ghosts: blink frame == open frame
}
out += `}\n`

const dest = new URL('../src/data/stories/portraits.js', import.meta.url)
writeFileSync(dest, out)
console.log('Wrote', dest.pathname)
