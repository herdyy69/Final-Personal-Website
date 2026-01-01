import type { PageDocument } from '@/types/page'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

export async function getPageBySlug(slug: string, locale?: Locale, depth = 2) {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages' as never,
    where: {
      slug: {
        equals: slug,
      },
    },
    depth,
    locale,
  })

  return result.docs?.[0] as PageDocument | undefined
}
