// Logic Link: combine two discovered clue IDs into a deduction, if a link exists.

export function findLink(story, a, b) {
  if (!a || !b || a === b) return null
  return (
    story.logicLinks.find(
      (l) => (l.a === a && l.b === b) || (l.a === b && l.b === a),
    ) || null
  )
}

// Which clue pairs could still produce a NEW deduction given what's discovered.
export function availableLinks(story, discoveredSet) {
  return story.logicLinks.filter(
    (l) =>
      discoveredSet.has(l.a) &&
      discoveredSet.has(l.b) &&
      !discoveredSet.has(l.yields),
  )
}
