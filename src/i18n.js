// UI string translations (the game chrome). Story content is localized separately
// via engine/localize.js. Add a language by adding a column to each entry.
//
// Usage: t('skill.insight') or t('casebook.cluesCount', { n: 3, m: 28 }).

export const LANGUAGES = ['en', 'zh']
export const LANGUAGE_LABEL = { en: 'English', zh: '中文' }

const UI = {
  // top bar / nav
  'nav.title': { en: 'Title', zh: '标题' },
  'nav.titleHint': { en: 'Back to the title screen (your progress is kept)', zh: '返回标题画面（进度会保留）' },
  'nav.casebook': { en: 'Casebook', zh: '案簿' },
  'nav.finalSolution': { en: 'Final Solution', zh: '最终解答' },
  'nav.language': { en: 'Language', zh: '语言' },

  // worlds
  'world.real': { en: 'Real World', zh: '现实世界' },
  'world.mind': { en: 'Enter the Mind World', zh: '进入心象世界' },
  'label.living': { en: 'The living', zh: '在世者' },
  'label.echoes': { en: 'Echoes within reach', zh: '可触及的回响' },
  'toast.newClue': { en: 'New clue', zh: '新线索' },

  // character stage
  'stage.chooseSuspect': { en: 'Choose someone to question.', zh: '选择一位询问。' },
  'stage.chooseGhost': { en: 'Choose an echo to commune with.', zh: '选择一缕回响交流。' },
  'tag.livingLie': { en: 'the living may lie', zh: '生者会说谎' },
  'tag.deadTruth': { en: 'the dead cannot lie', zh: '逝者无法说谎' },
  'ghost.locked': { en: '??? (locked)', zh: '？？？（未解锁）' },

  // chat
  'chat.askSuspect': { en: 'Ask your question…', zh: '提出你的问题…' },
  'chat.askGhost': { en: 'Ask what it witnessed…', zh: '询问它所目睹的…' },
  'chat.send': { en: 'Ask', zh: '询问' },
  'chat.empty': { en: 'No words yet. Open with a question.', zh: '还没有对话。先提个问题吧。' },
  'chat.thinking': { en: '{name} is', zh: '{name} 正在' },

  // skills
  'skill.insight': { en: 'Insight', zh: '洞察' },
  'skill.psychometry': { en: 'Psychometry', zh: '触物感应' },
  'skill.logicLink': { en: 'Logic Link', zh: '逻辑链接' },
  'common.on': { en: 'ON', zh: '开' },
  'common.off': { en: 'OFF', zh: '关' },

  // casebook
  'casebook.title': { en: 'The Casebook', zh: '案簿' },
  'casebook.caseFile': { en: 'Case File', zh: '案件档案' },
  'casebook.cluesCount': { en: '{n} of {m} clues uncovered', zh: '已揭示 {n} / {m} 条线索' },
  'casebook.timeline': { en: 'Reconstructed timeline', zh: '重建的时间线' },
  'casebook.timelineEmpty': { en: 'The night is still a blur. Break the alibis to fill it in.', zh: '那一夜仍是一片模糊。揭穿不在场证明来补全它。' },
  'casebook.evidence': { en: 'Evidence', zh: '证据' },
  'casebook.noEvidence': { en: 'No evidence collected yet.', zh: '尚未收集到证据。' },
  'casebook.filedUnder': { en: '— filed under {source}', zh: '— 归档于 {source}' },

  // clue sources
  'source.scene': { en: 'Crime Scene', zh: '犯罪现场' },
  'source.suspect': { en: 'Testimony', zh: '证词' },
  'source.ghost': { en: 'Vision', zh: '幻象' },
  'source.object': { en: 'Psychometry', zh: '触感' },
  'source.deduction': { en: 'Deduction', zh: '推断' },

  // psychometry panel
  'psy.title': { en: 'Psychometry — touch the residue of feeling', zh: '触物感应 —— 触碰残留的情感' },
  'psy.intro': { en: 'Lay your hand on an object and feel only the emotion it kept — never the memory.', zh: '将手放在物件上，只感受它留存的情感 —— 而非记忆。' },
  'psy.touched': { en: 'touched', zh: '已触碰' },
  'psy.echoStirs': { en: 'An echo stirs — {name} can now be reached in the Mind World.', zh: '一缕回响被唤动 —— 现在可以在心象世界触及 {name}。' },

  // logic link
  'logic.title': { en: 'Logic Link — force a deduction', zh: '逻辑链接 —— 推出结论' },
  'logic.intro': { en: 'Select two clues that seem to contradict, then bind them.', zh: '选择两条看似矛盾的线索，将它们联系起来。' },
  'logic.bind': { en: 'Bind clues', zh: '联系线索' },
  'logic.selected': { en: '{n}/2 selected', zh: '已选 {n}/2' },
  'logic.breakthrough': { en: 'Breakthrough —', zh: '突破 ——' },
  'logic.noLink': { en: 'These two clues do not connect. The thread leads nowhere.', zh: '这两条线索无法联系。线索到此为止。' },

  // final solution
  'final.title': { en: 'The Final Solution', zh: '最终解答' },
  'final.answerAll': { en: 'Answer all {n} questions, then deliver your verdict.', zh: '回答全部 {n} 道问题，然后宣布你的裁决。' },
  'final.answered': { en: '{n}/{m} answered', zh: '已回答 {n}/{m}' },
  'final.deliver': { en: 'Deliver the verdict', zh: '宣布裁决' },

  // intro / briefing
  'intro.briefing': { en: 'The case briefing', zh: '案情简报' },
  'intro.victim': { en: 'The Victim', zh: '死者' },
  'intro.scene': { en: 'The Scene', zh: '现场' },
  'intro.skills': { en: 'Your Skills', zh: '你的能力' },
  'intro.begin': { en: 'Begin the investigation', zh: '开始调查' },
  'intro.continue': { en: 'Continue the investigation', zh: '继续调查' },
  'intro.replay': { en: 'Replay the opening', zh: '重看开场' },

  // opening cinematic
  'opening.presents': { en: 'Incaster presents', zh: 'Incaster 呈现' },
  'opening.skip': { en: 'Skip', zh: '跳过' },
  'opening.continue': { en: 'click to continue', zh: '点击继续' },

  // ending
  'end.caseClosed': { en: 'Case closed', zh: '结案' },
  'end.slips': { en: 'The case slips away', zh: '真相溜走了' },
  'end.won': { en: 'You named the killer.', zh: '你指认了凶手。' },
  'end.lost': { en: 'A killer walks free.', zh: '凶手逍遥法外。' },
  'end.score': { en: 'Verdict score: {score} / {total} correct', zh: '裁决得分：{score} / {total} 正确' },
  'end.yourAnswer': { en: 'Your answer: {answer}', zh: '你的回答：{answer}' },
  'end.truth': { en: 'Truth: {answer}', zh: '真相：{answer}' },
  'end.hint': { en: "Hint: weigh every ghost's narrow truth against the alibis. Only one woman is unaccounted for in the final hour.", zh: '提示：将每个亡魂的片段真相与不在场证明相互比对。最后一小时里，只有一位女性下落不明。' },
  'end.newGame': { en: 'Begin a new investigation', zh: '开始新的调查' },
}

// Emotion enum (kept English in the model output) -> display label.
export const EMOTION_LABEL = {
  calm: { en: 'calm', zh: '镇定' },
  defensive: { en: 'defensive', zh: '戒备' },
  nervous: { en: 'nervous', zh: '紧张' },
  evasive: { en: 'evasive', zh: '回避' },
  fearful: { en: 'fearful', zh: '恐惧' },
  angry: { en: 'angry', zh: '愤怒' },
  sorrowful: { en: 'sorrowful', zh: '悲伤' },
  cryptic: { en: 'cryptic', zh: '晦涩' },
  cornered: { en: 'cornered', zh: '被逼到绝境' },
}

function interpolate(str, vars) {
  if (!vars) return str
  return str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m))
}

// Returns a t() function bound to a language.
export function makeT(lang) {
  return (key, vars) => {
    const entry = UI[key]
    const s = entry ? entry[lang] ?? entry.en : key
    return interpolate(s, vars)
  }
}

export function emotionLabel(emotion, lang) {
  const e = EMOTION_LABEL[emotion]
  return e ? e[lang] ?? e.en : emotion
}
