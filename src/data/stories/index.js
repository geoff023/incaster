import silentObservatory from './silentObservatory.js'

// Story registry. Add new mysteries here.
export const stories = {
  [silentObservatory.id]: silentObservatory,
}

export const DEFAULT_STORY_ID = silentObservatory.id

export function getStory(id = DEFAULT_STORY_ID) {
  return stories[id] || silentObservatory
}
