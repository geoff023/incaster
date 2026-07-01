import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { getStory } from '../data/stories/index.js'
import { reducer, initialState, loadSaved, persist, clearSaved } from './gameState.js'
import { buildPrompt } from './prompts.js'
import { findLink } from './logicLink.js'
import { sendChat } from '../api/geminiClient.js'
import { localizeStory } from './localize.js'
import { makeT, emotionLabel } from '../i18n.js'

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadSaved() || initialState())
  const [error, setError] = useState(null)
  const sending = useRef(false)

  // Canonical English story drives the LLM prompts; the localized copy drives display.
  const baseStory = useMemo(() => getStory(state.storyId), [state.storyId])
  const story = useMemo(() => localizeStory(baseStory, state.language), [baseStory, state.language])
  const t = useMemo(() => makeT(state.language), [state.language])
  const el = useMemo(() => (emotion) => emotionLabel(emotion, state.language), [state.language])

  // Persist on every change.
  useEffect(() => {
    persist(state)
  }, [state])

  // Derived: who is being spoken to, and are they a suspect or a ghost?
  const kind = state.world === 'mind' ? 'ghost' : 'suspect'
  const roster = kind === 'ghost' ? story.ghosts : story.suspects
  const activeCharacter = roster.find((c) => c.id === state.activeId) || null

  const discoveredSet = useMemo(() => new Set(state.discovered), [state.discovered])
  const validClueIds = useMemo(() => new Set(story.clues.map((c) => c.id)), [story])

  // ---- actions ----
  const actions = useMemo(() => {
    function applyReveal(ids) {
      const clean = (ids || []).filter((id) => validClueIds.has(id))
      if (clean.length) dispatch({ type: 'DISCOVER', clueIds: clean })
    }

    async function talk(message) {
      const text = message.trim()
      if (!text || sending.current) return
      const character = activeCharacter
      if (!character) return

      sending.current = true
      setError(null)
      dispatch({ type: 'PUSH_USER_MSG', id: character.id, text })
      dispatch({ type: 'SET_BUSY', busy: true })

      const history = (state.chats[character.id] || []).map((m) => ({ role: m.role, text: m.text }))
      // Build the prompt from the canonical English character so persona/ground-truth
      // stay stable; a language directive makes the character reply in the chosen language.
      const enRoster = kind === 'ghost' ? baseStory.ghosts : baseStory.suspects
      const enCharacter = enRoster.find((c) => c.id === character.id) || character
      const systemPrompt = buildPrompt(baseStory, enCharacter, kind, { insight: state.insight, lang: state.language })

      try {
        const msg = await sendChat({ systemPrompt, history, message: text })
        dispatch({ type: 'PUSH_MODEL_MSG', id: character.id, msg })
        applyReveal(msg.revealedClueIds)
      } catch (err) {
        setError(err.message || 'The connection to the other side faltered.')
        dispatch({
          type: 'PUSH_MODEL_MSG',
          id: character.id,
          msg: { reply: '( ... silence. Something interrupted the exchange. )', emotion: 'cryptic', stressTell: '' },
        })
      } finally {
        dispatch({ type: 'SET_BUSY', busy: false })
        sending.current = false
      }
    }

    function usePsychometry(objectId) {
      const obj = story.objects.find((o) => o.id === objectId)
      if (!obj) return null
      dispatch({
        type: 'USE_PSYCHOMETRY',
        objectId,
        reveals: obj.reveals,
        unlocksGhost: obj.unlocksGhost || null,
      })
      return obj
    }

    function tryLink(a, b) {
      const link = findLink(story, a, b)
      if (!link) return null
      dispatch({ type: 'LINK', yields: link.yields })
      return link
    }

    function submitFinal(answers) {
      const { questions, passRequires } = story.finalSolution
      const perQuestion = questions.map((q) => {
        const chosen = answers[q.id]
        const correctOpt = q.options.find((o) => o.correct)
        return {
          id: q.id,
          prompt: q.prompt,
          chosen,
          chosenLabel: q.options.find((o) => o.id === chosen)?.label || '—',
          correctId: correctOpt?.id,
          correctLabel: correctOpt?.label,
          correct: chosen === correctOpt?.id,
        }
      })
      const score = perQuestion.filter((r) => r.correct).length
      const won = passRequires.every((qid) => perQuestion.find((r) => r.id === qid)?.correct)
      dispatch({
        type: 'SUBMIT_FINAL',
        result: { answers, perQuestion, score, total: questions.length, won },
      })
    }

    function canAccuse() {
      return story.solution.requiredClues.every((id) => discoveredSet.has(id))
    }

    return {
      setScreen: (screen) => dispatch({ type: 'SET_SCREEN', screen }),
      markSeenOpening: () => dispatch({ type: 'SEEN_OPENING' }),
      setWorld: (world) => dispatch({ type: 'SET_WORLD', world }),
      select: (id) => dispatch({ type: 'SELECT', id }),
      toggleInsight: () => dispatch({ type: 'TOGGLE_INSIGHT' }),
      clearReveal: () => dispatch({ type: 'CLEAR_REVEAL' }),
      reset: () => {
        clearSaved()
        dispatch({ type: 'RESET' })
      },
      setLanguage: (language) => dispatch({ type: 'SET_LANGUAGE', language }),
      toggleLanguage: () => dispatch({ type: 'SET_LANGUAGE', language: state.language === 'zh' ? 'en' : 'zh' }),
      talk,
      usePsychometry,
      tryLink,
      submitFinal,
      canAccuse,
    }
  }, [story, baseStory, kind, activeCharacter, state.chats, state.insight, state.language, validClueIds, discoveredSet])

  const value = {
    state,
    story,
    kind,
    roster,
    activeCharacter,
    discoveredSet,
    error,
    t,
    el,
    language: state.language,
    ...actions,
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside <GameProvider>')
  return ctx
}
