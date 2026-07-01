import { getStory, DEFAULT_STORY_ID } from '../data/stories/index.js'

const STORAGE_KEY = 'incaster.save.v1'

function uniq(arr) {
  return Array.from(new Set(arr))
}

// Ghosts with no `unlock` requirement are reachable from the start.
function initialGhosts(story) {
  return story.ghosts.filter((g) => !g.unlock).map((g) => g.id)
}

export function initialState(storyId = DEFAULT_STORY_ID) {
  const story = getStory(storyId)
  // Crime-scene clues are known from the very start.
  const sceneClues = story.clues.filter((c) => c.source === 'scene').map((c) => c.id)
  return {
    storyId,
    screen: 'intro', // 'intro' | 'playing' | 'ending'
    world: 'real', // 'real' | 'mind'
    activeId: null,
    chats: {},
    discovered: sceneClues,
    unlockedGhosts: initialGhosts(story),
    usedPsychometry: [],
    insight: false,
    busy: false,
    lastReveal: [], // clue ids surfaced most recently (for the toast)
    finalResult: null, // { answers, perQuestion, score, total, won }
    seenOpening: false, // once true, returning to the title skips the cinematic
    language: 'en', // 'en' | 'zh'
  }
}

export function reducer(state, action) {
  switch (action.type) {
    case 'SET_SCREEN':
      return { ...state, screen: action.screen }

    case 'SEEN_OPENING':
      return { ...state, seenOpening: true }

    case 'SET_LANGUAGE':
      return { ...state, language: action.language }

    case 'SET_WORLD':
      return { ...state, world: action.world, activeId: null }

    case 'SELECT':
      return { ...state, activeId: action.id }

    case 'TOGGLE_INSIGHT':
      return { ...state, insight: !state.insight }

    case 'SET_BUSY':
      return { ...state, busy: action.busy }

    case 'PUSH_USER_MSG': {
      const chat = state.chats[action.id] || []
      return {
        ...state,
        chats: { ...state.chats, [action.id]: [...chat, { role: 'user', text: action.text }] },
      }
    }

    case 'PUSH_MODEL_MSG': {
      const chat = state.chats[action.id] || []
      return {
        ...state,
        chats: {
          ...state.chats,
          [action.id]: [
            ...chat,
            {
              role: 'model',
              text: action.msg.reply,
              emotion: action.msg.emotion,
              stressTell: action.msg.stressTell,
            },
          ],
        },
      }
    }

    case 'DISCOVER': {
      const next = uniq([...state.discovered, ...action.clueIds])
      const added = action.clueIds.filter((id) => !state.discovered.includes(id))
      return { ...state, discovered: next, lastReveal: added }
    }

    case 'USE_PSYCHOMETRY': {
      const discovered = uniq([...state.discovered, ...(action.reveals || [])])
      const added = (action.reveals || []).filter((id) => !state.discovered.includes(id))
      const unlockedGhosts = action.unlocksGhost
        ? uniq([...state.unlockedGhosts, action.unlocksGhost])
        : state.unlockedGhosts
      return {
        ...state,
        discovered,
        unlockedGhosts,
        usedPsychometry: uniq([...state.usedPsychometry, action.objectId]),
        lastReveal: added,
      }
    }

    case 'LINK': {
      if (state.discovered.includes(action.yields)) return state
      return {
        ...state,
        discovered: uniq([...state.discovered, action.yields]),
        lastReveal: [action.yields],
      }
    }

    case 'CLEAR_REVEAL':
      return { ...state, lastReveal: [] }

    case 'SUBMIT_FINAL':
      return {
        ...state,
        finalResult: action.result,
        screen: 'ending',
      }

    case 'RESET':
      // keep the player's chosen language across a new game
      return { ...initialState(state.storyId), language: state.language }

    case 'LOAD':
      return action.state

    default:
      return state
  }
}

// ---- localStorage persistence ----
export function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || !parsed.storyId) return null
    return parsed
  } catch {
    return null
  }
}

export function persist(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

export function clearSaved() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}
