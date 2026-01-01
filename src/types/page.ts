import type { Media } from '@/payload-types'

type BaseBlock = {
  id?: string | number
  blockName?: string | null
  blockType: string
}

// Template: Add your block data types here
// Example:
// export type ExampleBlockData = BaseBlock & {
//   blockType: 'example'
//   title?: string | null
//   image?: Media | number | null
// }

export type PageSection = BaseBlock
// Add your block types to this union:
// export type PageSection = ExampleBlockData | AnotherBlockData

export type PageDocument = {
  id: string | number
  title?: string | null
  slug: string
  layout?: string
  sections?: PageSection[]
  seo?: {
    title?: string | null
    description?: string | null
    image?: Media | number | null
  }
}
