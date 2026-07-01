import { ZH } from '../data/stories/silentObservatory.zh.js'

// Translation packs by language. Each pack only needs to contain the player-facing
// fields it wants to override; anything missing falls back to the English story.
const PACKS = { zh: ZH }

// Returns a localized deep-ish copy of the story. Components read story.* as usual,
// so no component needs to know about languages.
export function localizeStory(story, lang) {
  const z = PACKS[lang]
  if (!z) return story

  return {
    ...story,
    meta: {
      ...story.meta,
      title: z.meta?.title ?? story.meta.title,
      subtitle: z.meta?.subtitle ?? story.meta.subtitle,
      officialScene: z.meta?.officialScene ?? story.meta.officialScene,
      victim: {
        ...story.meta.victim,
        name: z.meta?.victim?.name ?? story.meta.victim.name,
        bio: z.meta?.victim?.bio ?? story.meta.victim.bio,
      },
      intro: z.meta?.intro ?? story.meta.intro,
    },
    suspects: story.suspects.map((s) => ({
      ...s,
      name: z.suspects?.[s.id]?.name ?? s.name,
      relationship: z.suspects?.[s.id]?.relationship ?? s.relationship,
    })),
    ghosts: story.ghosts.map((g) => ({
      ...g,
      name: z.ghosts?.[g.id]?.name ?? g.name,
      boundTo: z.ghosts?.[g.id]?.boundTo ?? g.boundTo,
    })),
    objects: story.objects.map((o) => ({
      ...o,
      name: z.objects?.[o.id]?.name ?? o.name,
      location: z.objects?.[o.id]?.location ?? o.location,
      echoes: z.objects?.[o.id]?.echoes ?? o.echoes,
      note: z.objects?.[o.id]?.note ?? o.note,
    })),
    clues: story.clues.map((c) => ({
      ...c,
      label: z.clues?.[c.id]?.label ?? c.label,
      text: z.clues?.[c.id]?.text ?? c.text,
    })),
    timeline: story.timeline.map((t, i) => ({
      ...t,
      text: z.timeline?.[i] ?? t.text,
    })),
    skills: {
      insight: { ...story.skills.insight, ...(z.skills?.insight || {}) },
      psychometry: { ...story.skills.psychometry, ...(z.skills?.psychometry || {}) },
      logicLink: { ...story.skills.logicLink, ...(z.skills?.logicLink || {}) },
    },
    solution: {
      ...story.solution,
      methodOptions: story.solution.methodOptions.map((m) => ({
        ...m,
        label: z.solution?.methodOptions?.[m.id]?.label ?? m.label,
      })),
      requiredHint: z.solution?.requiredHint ?? story.solution.requiredHint,
      reconstruction: z.solution?.reconstruction ?? story.solution.reconstruction,
      loss: z.solution?.loss ?? story.solution.loss,
    },
    finalSolution: {
      ...story.finalSolution,
      intro: z.finalSolution?.intro ?? story.finalSolution.intro,
      questions: story.finalSolution.questions.map((q) => ({
        ...q,
        prompt: z.finalSolution?.questions?.[q.id]?.prompt ?? q.prompt,
        options: q.options.map((o) => ({
          ...o,
          label: z.finalSolution?.questions?.[q.id]?.options?.[o.id]?.label ?? o.label,
        })),
      })),
    },
  }
}
