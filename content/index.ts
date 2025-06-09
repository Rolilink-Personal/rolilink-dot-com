import BuildingAI, { metadata as buildingAIMeta } from './articles/building-ai-powered-coding-tools.mdx'
import Evolution, { metadata as evolutionMeta } from './articles/evolution-of-frontend-architecture.mdx'
import { talks, talkCategories } from './talks'

export const posts = [
  { id: 1, slug: 'building-ai-powered-coding-tools', component: BuildingAI, ...buildingAIMeta },
  { id: 2, slug: 'evolution-of-frontend-architecture', component: Evolution, ...evolutionMeta },
]

export const postsBySlug = {
  'building-ai-powered-coding-tools': { component: BuildingAI, metadata: buildingAIMeta },
  'evolution-of-frontend-architecture': { component: Evolution, metadata: evolutionMeta },
} as const

export { talks, talkCategories }
