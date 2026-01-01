import type React from 'react'
import type { Page } from '@/payload-types'

import { getCachedDocument } from '@/utilities/getDocument'
import { getCachedRedirects } from '@/utilities/getRedirects'
import { notFound, redirect } from 'next/navigation'

type RedirectItem = {
  id: number
  from: string
  to?: {
    url?: string | null
      reference?: {
        relationTo: string
        value: string | number | Page | null
      } | null
  } | null
  createdAt: string
  updatedAt: string
}

interface Props {
  disableNotFound?: boolean
  url: string
}

/* This component helps us with SSR based dynamic redirects */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = (await getCachedRedirects()()) as RedirectItem[]

  const redirectItem = redirects.find((redirect) => redirect.from === url)

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(redirectItem.to.url)
    }

    let redirectUrl: string

    if (typeof redirectItem.to?.reference?.value === 'string') {
      const collection = redirectItem.to?.reference?.relationTo as 'pages' | 'media'
      const id = redirectItem.to?.reference?.value

      const document = (await getCachedDocument(collection, id)()) as Page
      redirectUrl = `/${redirectItem.to?.reference?.relationTo}/${document?.slug}`
    } else {
      redirectUrl = `/${redirectItem.to?.reference?.relationTo}/${
        typeof redirectItem.to?.reference?.value === 'object'
          ? redirectItem.to?.reference?.value?.slug
          : ''
      }`
    }

    if (redirectUrl) redirect(redirectUrl)
  }

  if (disableNotFound) return null

  notFound()
}
