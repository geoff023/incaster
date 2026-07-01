// ============================================================================
// THE SILENT OBSERVATORY  —  full data-driven mystery.
// Everything the engine, prompts, casebook, and accusation logic need lives here.
// To add a new mystery, create another file with this same shape.
// ============================================================================
// ---- Portraits ------------------------------------------------------------
// The ASCII art lives in ./portraits.js as plain, hand-editable strings.
// Edit that file to change any character's face.
import { PORTRAITS as FACES } from './portraits.js'

// ---- The story -------------------------------------------------------------
const story = {
  id: 'silent-observatory',

  meta: {
    title: 'The Silent Observatory',
    subtitle: 'Blackthorn Observatory Estate — a storm-locked night',
    victim: {
      name: 'Professor Adrian Blackthorn',
      art: FACES.victim.blink,
      bio: '67, world-renowned astronomer and historian. Found dead in his locked private study at 11:15 PM. He had discovered that several fortunes and reputations tied to the estate were built on forged documents, and announced: "Tomorrow I reveal everything."',
    },
    intro: [
      'A violent thunderstorm has sealed the Blackthorn Observatory Estate. No one can leave.',
      'At 11:15 PM, Professor Adrian Blackthorn was found dead in his study — door locked from the inside, a half-finished whiskey beside him, a document burned to ash in the fireplace, and the safe hanging open.',
      'The doctor suspects heart failure brought on by a rare cardiac toxin extracted from Monkshood.',
      'Four guests were summoned by Blackthorn hours before his death. Each had reason to fear what he would reveal at dawn.',
      'You are the detective. The living will lie to you. The dead cannot — but they only know what they saw.',
      'Cross into the Mind World to hear the ghosts. Compare their fragments against the living\'s alibis. Find the contradiction that names a killer.',
    ],
    officialScene:
      'Door locked from inside. Body collapsed beside the desk. Half-finished whiskey. A document burned in the fireplace. Safe left open. Window latched shut. Toxin in the bloodstream: Monkshood.',
  },

  // ---- Suspects (the living lie) ------------------------------------------
  suspects: [
    {
      id: 'helena',
      name: 'Helena Voss',
      art: FACES.helena.open,
      blinkArt: FACES.helena.blink,
      relationship: 'Estate lawyer and executor of Blackthorn\'s will.',
      voice: 'Cool, precise, controlled. Speaks like a lawyer choosing every word. Bristles when challenged.',
      motive: 'Would lose control over millions in trust assets if the fraud were exposed.',
      publicAlibi: 'Claims she spent the entire evening in the library cataloging documents.',
      secretLie: 'She DID leave the library. She confronted Blackthorn at 10:28 PM, threatened him, then returned. She lies because she threatened him — not because she killed him.',
      groundTruth:
        'At 10:28 PM Helena climbed to Blackthorn\'s study, argued furiously with him, threatened to ruin him if he went public, and left empty-handed. She carried no weapon and gave him no poison. She returned to the library afterward. She is innocent of the murder but terrified the threat makes her look guilty.',
      revealableClues: [
        { id: 'c_helenaAlibi', when: 'Immediately, as her stated alibi when first questioned.' },
        { id: 'c_libraryLog', when: 'When the detective asks for proof of her alibi — she offers the library sign-in book and her timestamped notes as evidence.' },
        { id: 'c_helenaConfession', when: 'ONLY when the detective confronts her with proof she was seen on the stairs / leaving the library (e.g. mentions she was witnessed climbing to the study). Then she breaks and admits the 10:28 confrontation — but insists she is no killer.' },
      ],
      stressTells: [
        'Her jaw tightens whenever the staircase or the time 10:28 is mentioned.',
        'She over-explains her library notes when pressed.',
      ],
    },
    {
      id: 'marcus',
      name: 'Marcus Hale',
      art: FACES.marcus.open,
      blinkArt: FACES.marcus.blink,
      relationship: 'Blackthorn\'s nephew.',
      voice: 'Nervous, defensive, a little slick. Deflects with charm, then panics under pressure.',
      motive: 'Massive gambling debts and an expected inheritance; exposure would cut him from the will.',
      publicAlibi: 'Claims he was drinking alone in the conservatory all evening.',
      secretLie: 'He entered the study at 10:40 PM and tried to steal incriminating letters from the safe. Blackthorn caught him; he fled. He fears being accused — he is not the murderer.',
      groundTruth:
        'At 10:40 PM Marcus sneaked into the study and opened the safe, hunting for letters that proved his debts and his place in the fraud. Blackthorn caught him in the act and he fled in a panic, taking nothing. Blackthorn was alive and angry when Marcus left. Marcus never had poison and never touched the whiskey or the pen.',
      revealableClues: [
        { id: 'c_marcusAlibi', when: 'Immediately, as his stated alibi when first questioned.' },
        { id: 'c_marcusConfession', when: 'ONLY when the detective confronts him with proof he opened the safe / was in the study (e.g. fingerprints, a witness to the trembling hand). Then he cracks and admits the 10:40 theft attempt — but swears he never harmed his uncle.' },
      ],
      stressTells: [
        'A sharp fear spike the instant the safe is named.',
        'He laughs too quickly when asked where he was at 10:40.',
      ],
    },
    {
      id: 'victor',
      name: 'Victor Ashcroft',
      art: FACES.victor.open,
      blinkArt: FACES.victor.blink,
      relationship: 'Historian and Blackthorn\'s research partner.',
      voice: 'Pompous, intellectual, condescending. Hides behind academic detachment.',
      motive: 'His entire academic reputation rests on forged archival "discoveries"; exposure means ruin.',
      publicAlibi: 'Claims he spent the night observing the storm from the observatory tower.',
      secretLie: 'He secretly entered the Underground Archive at 10:10 PM and stole the hidden ledger, believing possession of it protects him. He is not the murderer.',
      groundTruth:
        'At 10:10 PM Victor slipped into the Underground Archive and stole the ledger that proved decades of fraud, then carried it down from the tower. He believes that holding the ledger gives him leverage and protection. He never entered the study, never met Blackthorn that night, and had nothing to do with the poison.',
      revealableClues: [
        { id: 'c_victorAlibi', when: 'Immediately, as his stated alibi when first questioned.' },
        { id: 'c_victorConfession', when: 'ONLY when the detective confronts him with proof he was seen leaving the tower carrying a heavy book / stole the ledger. Then he admits the 10:10 theft and that he holds the ledger — but denies the murder.' },
      ],
      stressTells: [
        'His hand drifts protectively toward his coat when the ledger is mentioned.',
        'His superior tone falters when asked exactly what he carried down the tower stairs.',
      ],
    },
    {
      id: 'eleanor',
      name: 'Eleanor Finch',
      art: FACES.eleanor.open,
      blinkArt: FACES.eleanor.blink,
      isKiller: true,
      relationship: 'Blackthorn\'s former student and protégé.',
      voice: 'Warm, grieving, composed — the picture of a devoted former student. Underneath: ice and calculation.',
      motive: 'The forged records concealed that her father caused a fatal expedition disaster decades ago. Exposure would destroy her family legacy and her career. Beneath the grief is deep resentment toward Blackthorn.',
      publicAlibi: 'Claims she never saw Professor Blackthorn after dinner; her journal is timestamped 10:45 PM in her room.',
      secretLie: 'The journal timestamp was forged. She met Blackthorn privately at 10:52 PM and administered poison through a contaminated fountain pen, persuading him to sign a statement so he would repeatedly wet his fingers on the toxic nib.',
      groundTruth:
        'Eleanor is the murderer. At 10:52 PM she visited Blackthorn alone, carrying a fountain pen whose nib she had coated with concentrated Monkshood toxin. She persuaded him to sign a prepared statement; as he wrote he wet his fingers on the nib and the poison entered through tiny cuts. Slow-acting and almost undetectable. She left him alive; he locked the door himself after she went, then collapsed near 11:05 PM. She forged her 10:45 journal entry as a false alibi. She will deny everything with grief and poise — and will ONLY break when confronted with BOTH the fountain pen / poisoned ink AND the signed statement together.',
      revealableClues: [
        { id: 'c_eleanorAlibi', when: 'Immediately, as her stated alibi when first questioned (never saw him after dinner; journal at 10:45).' },
        { id: 'c_eleanorConfession', when: 'ONLY when the detective confronts her with BOTH the poisoned fountain pen AND the signed statement — i.e. accuses her of handing him the pen and making him sign. Then her composure shatters (emotion: cornered) and she confesses the poisoned-pen method. A vague accusation must NOT break her.' },
      ],
      stressTells: [
        'A flicker of certainty behind the grief whenever the pen or her "10:45" journal is mentioned.',
        'She goes very still — too still — when the signed statement is named.',
      ],
    },
  ],

  // ---- Ghosts (the dead cannot lie, but know only their fragment) ----------
  ghosts: [
    {
      id: 'clockHall',
      name: 'The Clock Hall Ghost',
      art: FACES.clockHall.open,
      blinkArt: FACES.clockHall.blink,
      boundTo: 'the great grandfather clock in the Clock Hall',
      identity: 'A former groundskeeper who died beneath the great clock decades ago.',
      voice: 'Slow, tolling, mournful — speaks in short fragmented verse, like a bell.',
      vision: 'The lawyer climbed the stairs while thunder hid her footsteps. She carried fury, not steel.',
      knows: 'You saw Helena Voss climb the stairs toward the study corridor late in the evening. She carried anger, NOT a weapon. You did NOT see what happened inside, and you know nothing of poison, the pen, or who killed him.',
      contradicts: 'Helena\'s claim that she never left the library.',
      revealClue: 'c_clockHallVision',
    },
    {
      id: 'safekeeper',
      name: 'The Safekeeper',
      art: FACES.safekeeper.open,
      blinkArt: FACES.safekeeper.blink,
      boundTo: 'Blackthorn\'s antique safe',
      identity: 'A spirit bound to the iron of the old safe.',
      voice: 'Heavy, metallic, guarded. Speaks in short clipped fragments.',
      vision: 'A trembling hand touched my handle. It sought paper, not blood.',
      knows: 'You felt a trembling hand open the safe, searching for papers — driven by panic and greed, NOT murder. You sensed it was a frightened man. You did NOT see poison, the pen, or the death itself.',
      contradicts: 'Marcus\'s claim that he never entered the study.',
      revealClue: 'c_safeVision',
    },
    {
      id: 'astronomersLens',
      name: "The Astronomer's Lens",
      art: FACES.astronomersLens.open,
      blinkArt: FACES.astronomersLens.blink,
      boundTo: 'the great brass telescope in the observatory tower',
      identity: 'A ghost bound to the glass of the observatory telescope.',
      voice: 'Distant, cold, precise — speaks as if measuring the stars.',
      vision: 'One man descended the tower carrying a book heavier than guilt.',
      knows: 'You saw one man leave the tower carrying a heavy book — the ledger. He stole it. You know nothing of the study, the poison, the pen, or the murder itself.',
      contradicts: 'Victor\'s claim that he stayed in the tower all night.',
      revealClue: 'c_lensVision',
    },
    {
      id: 'fireplace',
      name: 'The Fireplace Shadow',
      art: FACES.fireplace.open,
      blinkArt: FACES.fireplace.blink,
      boundTo: 'the study fireplace',
      identity: 'A spirit tied to the embers of the study hearth.',
      voice: 'Crackling, whispering, flickering — speaks in smoke and ash.',
      vision: 'The scholar burned names after every visitor had gone.',
      knows: 'You saw Blackthorn ALIVE and ALONE, burning a paper of names AFTER all his visitors had already left. This means none of his earlier visitors burned the evidence, and he was still living when the last of them was gone. You did NOT see who poisoned him.',
      contradicts: 'Any theory that Helena, Marcus, or Victor killed him and burned the evidence afterward.',
      revealClue: 'c_fireplaceVision',
    },
    {
      id: 'fountainPenEcho',
      name: "The Fountain Pen's Echo",
      art: FACES.fountainPen.open,
      blinkArt: FACES.fountainPen.blink,
      boundTo: "Blackthorn's favorite fountain pen",
      identity: 'The faintest ghostly imprint, woven into a single object. The hardest of the dead to reach.',
      voice: 'Barely there — a hush, a final breath. Fragments only, trailing into silence.',
      vision: "A woman's hand offered me. The old man signed. Fear followed certainty.",
      knows: 'You know only three things: a WOMAN\'s hand offered the pen; the old man SIGNED something with it; and this happened shortly before his death. You do NOT know her name, her face, or that the ink was poisoned. You only feel the wrongness of it.',
      contradicts: 'Eleanor\'s claim that she never visited Blackthorn after dinner.',
      revealClue: 'c_penVision',
      unlock: { requires: 'psychometry:fountainPen' },
    },
  ],

  // ---- Psychometry objects (touch to feel emotional echoes) ----------------
  objects: [
    {
      id: 'fountainPen',
      name: "Blackthorn's Fountain Pen",
      location: 'on the study desk, beside a freshly signed page',
      echoes: ['Anxiety', 'Desperation', 'Regret'],
      reveals: ['c_penResidue', 'c_signedStatement'],
      unlocksGhost: 'fountainPenEcho',
      note: 'A faint, almost-living imprint clings to it — strong enough that something of its last user lingers. You sense you could reach that echo now.',
    },
    {
      id: 'safeHandle',
      name: 'The Safe Handle',
      location: 'the open safe in the study',
      echoes: ['Panic', 'Greed'],
      reveals: ['c_safePanic'],
      note: 'A frantic, grasping memory — someone searching, terrified of being caught.',
    },
    {
      id: 'ledgerShelf',
      name: 'The Archive Ledger Shelf',
      location: 'the empty shelf in the Underground Archive',
      echoes: ['Urgency', 'Theft'],
      reveals: ['c_shelfTheft'],
      note: 'A hurried, furtive memory — a heavy book lifted and carried away in the dark.',
    },
  ],

  // ---- Clues (the casebook) ------------------------------------------------
  // source: 'scene' (known from the start), 'suspect', 'ghost', 'object', 'deduction'
  clues: [
    // Crime scene — known from the start
    { id: 'c_lockedRoom', label: 'Locked from inside', source: 'scene', text: 'The study door was locked from the inside. No murderer appears to have entered.' },
    { id: 'c_burnedDoc', label: 'Burned document', source: 'scene', text: 'A paper was burned to ash in the fireplace.' },
    { id: 'c_safeOpen', label: 'Safe left open', source: 'scene', text: 'The safe was found hanging open.' },
    { id: 'c_monkshood', label: 'Monkshood toxin', source: 'scene', text: 'A rare cardiac toxin extracted from Monkshood was found in the bloodstream. Slow-acting.' },
    { id: 'c_announcement', label: '"I reveal everything"', source: 'scene', text: 'Hours before death, Blackthorn announced he would expose decades of forgery and fraud at dawn.' },

    // Suspect alibis
    { id: 'c_helenaAlibi', label: 'Helena: "in the library"', source: 'suspect', text: 'Helena claims she spent the whole evening cataloging in the library.' },
    { id: 'c_marcusAlibi', label: 'Marcus: "in the conservatory"', source: 'suspect', text: 'Marcus claims he was drinking alone in the conservatory all night.' },
    { id: 'c_victorAlibi', label: 'Victor: "in the tower"', source: 'suspect', text: 'Victor claims he watched the storm from the observatory tower all night.' },
    { id: 'c_eleanorAlibi', label: 'Eleanor: "never saw him"', source: 'suspect', text: 'Eleanor claims she never saw Blackthorn after dinner; her journal is timestamped 10:45 PM.' },

    // Suspect evidence / confessions
    { id: 'c_libraryLog', label: 'Library sign-in log', source: 'suspect', text: 'Helena\'s library sign-in book and timestamped notes between 10 and 11 PM — her supposed proof of innocence.' },
    { id: 'c_helenaConfession', label: 'Helena admits the 10:28 row', source: 'suspect', text: 'Confronted, Helena admits she left the library and confronted Blackthorn at 10:28 PM, threatening him. She carried no weapon.' },
    { id: 'c_marcusConfession', label: 'Marcus admits the safe theft', source: 'suspect', text: 'Confronted, Marcus admits he opened the safe at 10:40 PM hunting for letters, was caught, and fled empty-handed.' },
    { id: 'c_victorConfession', label: 'Victor admits the ledger theft', source: 'suspect', text: 'Confronted, Victor admits stealing the ledger from the archive at 10:10 PM. He still holds it.' },
    { id: 'c_eleanorConfession', label: 'Eleanor breaks', source: 'suspect', text: 'Cornered with the pen and the signed statement, Eleanor confesses to the poisoned-pen murder.' },

    // Ghost visions
    { id: 'c_clockHallVision', label: 'Vision: "the lawyer climbed"', source: 'ghost', text: 'Clock Hall Ghost: "The lawyer climbed the stairs... she carried fury, not steel."' },
    { id: 'c_safeVision', label: 'Vision: "trembling hand"', source: 'ghost', text: 'Safekeeper: "A trembling hand sought paper, not blood."' },
    { id: 'c_lensVision', label: 'Vision: "a heavy book"', source: 'ghost', text: 'Astronomer\'s Lens: "One man descended the tower carrying a book heavier than guilt."' },
    { id: 'c_fireplaceVision', label: 'Vision: "burned names alone"', source: 'ghost', text: 'Fireplace Shadow: "The scholar burned names after every visitor had gone." He was alive and alone when the paper burned.' },
    { id: 'c_penVision', label: "Vision: \"a woman's hand\"", source: 'ghost', text: 'Fountain Pen\'s Echo: "A woman\'s hand offered me. The old man signed. Fear followed certainty."' },

    // Psychometry / object findings
    { id: 'c_penResidue', label: 'Residue on the nib', source: 'object', text: 'A strange residue clings to the fountain pen\'s nib — something more than ink.' },
    { id: 'c_signedStatement', label: 'A freshly signed statement', source: 'object', text: 'A statement in Blackthorn\'s hand, signed in fresh ink the night he died — written with the fountain pen.' },
    { id: 'c_safePanic', label: 'Echo of panic at the safe', source: 'object', text: 'The safe handle carries panic and greed — a frightened thief, not a killer.' },
    { id: 'c_shelfTheft', label: 'Echo of theft at the shelf', source: 'object', text: 'The archive shelf carries urgency and theft — the ledger was taken in haste.' },

    // Deductions (Logic Link results)
    { id: 'c_helenaLied', label: 'DEDUCTION: Helena lied', source: 'deduction', text: 'The library log places Helena inside, but the Clock Hall Ghost saw her on the stairs. She lied about never leaving.' },
    { id: 'c_marcusLied', label: 'DEDUCTION: Marcus lied', source: 'deduction', text: 'Marcus claimed the conservatory, but the Safekeeper felt his trembling hand on the safe. He lied about never entering the study.' },
    { id: 'c_victorLied', label: 'DEDUCTION: Victor lied', source: 'deduction', text: 'Victor claimed the tower, but the Lens saw him carry the ledger down. He lied — he stole it.' },
    { id: 'c_eleanorLied', label: 'DEDUCTION: Eleanor lied', source: 'deduction', text: 'Eleanor claimed she never visited, but the Pen\'s Echo places a woman handing Blackthorn the pen to sign. The only woman unaccounted for in that final window is Eleanor.' },
    { id: 'c_eleanorMethod', label: 'DEDUCTION: the poisoned pen', source: 'deduction', text: 'The signed statement plus the woman with the pen reveal the method: the Monkshood toxin was painted on the nib. Blackthorn poisoned himself wetting his fingers as he signed.' },
  ],

  // ---- Logic Links: combine two clues into a deduction ---------------------
  logicLinks: [
    { a: 'c_libraryLog', b: 'c_clockHallVision', yields: 'c_helenaLied', note: 'Her own log vs. the ghost on the stairs.' },
    { a: 'c_marcusAlibi', b: 'c_safeVision', yields: 'c_marcusLied', note: 'The conservatory claim vs. the trembling hand on the safe.' },
    { a: 'c_victorAlibi', b: 'c_lensVision', yields: 'c_victorLied', note: 'The tower claim vs. the heavy book carried down.' },
    { a: 'c_eleanorAlibi', b: 'c_penVision', yields: 'c_eleanorLied', note: 'Her "never visited" vs. the woman\'s hand at the pen.' },
    { a: 'c_penVision', b: 'c_signedStatement', yields: 'c_eleanorMethod', note: 'The signing and the pen together expose the poison\'s path.' },
  ],

  // ---- Timeline (entries reveal as their clue is found) --------------------
  timeline: [
    { time: '10:10 PM', text: 'Victor steals the ledger from the Underground Archive.', revealedBy: 'c_victorLied' },
    { time: '10:28 PM', text: 'Helena confronts Blackthorn in the study and threatens him.', revealedBy: 'c_helenaLied' },
    { time: '10:40 PM', text: 'Marcus opens the safe hunting for letters; Blackthorn catches him; he flees.', revealedBy: 'c_marcusLied' },
    { time: '10:52 PM', text: 'A woman visits Blackthorn and has him sign a statement with the fountain pen.', revealedBy: 'c_eleanorLied' },
    { time: '11:05 PM', text: 'Blackthorn, alone, burns a paper of names, then collapses as the poison takes hold.', revealedBy: 'c_fireplaceVision' },
    { time: '11:15 PM', text: 'Blackthorn is found dead in the study, locked from inside.', revealedBy: 'c_lockedRoom' },
  ],

  // ---- Advanced detective skills (copy for the UI) -------------------------
  skills: {
    insight: {
      name: 'Insight',
      blurb: 'Read micro-expressions and emotional leakage. While active, each answer surfaces a hidden stress tell.',
    },
    psychometry: {
      name: 'Psychometry',
      blurb: 'Touch an object and feel the emotions left behind — not memories, only feeling. Some echoes open doors to the dead.',
    },
    logicLink: {
      name: 'Logic Link',
      blurb: 'Combine two established clues to force a breakthrough deduction.',
    },
  },

  // ---- Solution ------------------------------------------------------------
  solution: {
    killer: 'eleanor',
    method: 'poisonedPen',
    methodOptions: [
      { id: 'poisonedPen', label: 'Poison painted on the fountain pen nib' },
      { id: 'poisonedWhiskey', label: 'Poison slipped into the whiskey' },
      { id: 'gunshot', label: 'A gunshot, then staged' },
      { id: 'strangulation', label: 'Strangulation' },
      { id: 'forcedSuicide', label: 'Forced to drink poison at gunpoint' },
    ],
    // Player must have surfaced the real method-chain before an accusation can land.
    requiredClues: ['c_penVision', 'c_signedStatement', 'c_eleanorMethod'],
    requiredHint:
      'You sense you are not ready to name the killer. Reach the Fountain Pen\'s Echo, find the signed statement, and link them into the method before you accuse.',
    reconstruction: [
      'Every suspect lied — but only one of the lies hid a murder.',
      'Victor stole the ledger at 10:10. Helena threatened Blackthorn at 10:28. Marcus raided the safe at 10:40 and fled. Each was seen by a ghost; each lie was real, and each was a dead end.',
      'The Fireplace Shadow proved Blackthorn was still alive and alone after every visitor had gone — so none of them struck the killing blow.',
      'But the Fountain Pen\'s Echo felt a woman\'s hand offer the pen, and the old man sign. The only woman unaccounted for in that final window was Eleanor Finch — her 10:45 journal a forgery.',
      'Eleanor had painted the nib with concentrated Monkshood. As Blackthorn signed her statement, he wet his fingers on the poisoned nib again and again. The toxin entered through tiny cuts — slow, silent, almost undetectable.',
      'She left him alive. He locked the door himself. The impossible locked room was an accident of his own hand.',
      'Only by weighing the lies of the living against the narrow truths of the dead could the contradiction be found. The killer is Eleanor Finch.',
    ],
    loss:
      'The accusation does not hold. Without the right contradiction, the truth slips away — and the real killer walks free into the storm.',
  },

  // ---- Final Solution: the closing examination -----------------------------
  // The player must reconstruct the whole night, not just name a killer.
  // To WIN, every question in `passRequires` must be answered correctly.
  finalSolution: {
    intro:
      'Gather the household. Lay out the full truth of the night — every lie, every theft, and the hand that truly killed.',
    passRequires: ['q_killer', 'q_method'],
    questions: [
      {
        id: 'q_killer',
        prompt: 'Who murdered Professor Blackthorn?',
        options: [
          { id: 'helena', label: 'Helena Voss — the estate lawyer' },
          { id: 'marcus', label: 'Marcus Hale — the nephew' },
          { id: 'victor', label: 'Victor Ashcroft — the research partner' },
          { id: 'eleanor', label: 'Eleanor Finch — the former protégé', correct: true },
        ],
      },
      {
        id: 'q_method',
        prompt: 'How was the poison delivered?',
        options: [
          { id: 'poisonedPen', label: 'Painted onto the fountain pen\'s nib — he poisoned himself signing', correct: true },
          { id: 'poisonedWhiskey', label: 'Slipped into the whiskey glass' },
          { id: 'forcedSuicide', label: 'Forced to drink it at gunpoint' },
          { id: 'gas', label: 'A toxic vapour released in the sealed study' },
        ],
      },
      {
        id: 'q_ledger',
        prompt: 'Who stole the hidden ledger from the Underground Archive?',
        options: [
          { id: 'helena', label: 'Helena Voss' },
          { id: 'marcus', label: 'Marcus Hale' },
          { id: 'victor', label: 'Victor Ashcroft', correct: true },
          { id: 'eleanor', label: 'Eleanor Finch' },
        ],
      },
      {
        id: 'q_confront',
        prompt: 'Who secretly climbed to the study and threatened Blackthorn at 10:28 PM?',
        options: [
          { id: 'helena', label: 'Helena Voss', correct: true },
          { id: 'marcus', label: 'Marcus Hale' },
          { id: 'victor', label: 'Victor Ashcroft' },
          { id: 'eleanor', label: 'Eleanor Finch' },
        ],
      },
      {
        id: 'q_safe',
        prompt: 'Who opened the safe hunting for letters, then fled when caught?',
        options: [
          { id: 'helena', label: 'Helena Voss' },
          { id: 'marcus', label: 'Marcus Hale', correct: true },
          { id: 'victor', label: 'Victor Ashcroft' },
          { id: 'eleanor', label: 'Eleanor Finch' },
        ],
      },
      {
        id: 'q_locked',
        prompt: 'Why was the study locked from the inside?',
        options: [
          { id: 'self', label: 'Blackthorn locked it himself after the killer had already gone', correct: true },
          { id: 'duplicate', label: 'The killer locked it from outside with a duplicate key' },
          { id: 'never', label: 'It was never truly locked — the doctor was mistaken' },
          { id: 'helena', label: 'Helena locked him in when she left' },
        ],
      },
      {
        id: 'q_motive',
        prompt: 'What truly drove the killer?',
        options: [
          { id: 'expedition', label: 'The forged records hid that her father caused a fatal expedition disaster', correct: true },
          { id: 'fortune', label: 'She wanted to inherit his fortune' },
          { id: 'chair', label: 'She coveted his academic chair' },
          { id: 'research', label: 'He had stolen her research' },
        ],
      },
    ],
  },
}

export default story
