'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/admin/components/Media'

export type CardPostData = {
  slug?: string
  categories?: unknown[]
  excerpt?: string
  image?: MediaType | number | string | null
  title?: string
}

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: string
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, excerpt, image: metaImage, title } = doc || {}
  const description = excerpt

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = `/${relationTo}/${slug}`

  return (
    <article
      className={cn(
        'border border-border rounded-lg overflow-hidden bg-card hover:cursor-pointer',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative w-full ">
        {!metaImage && <div className="">No image</div>}
        {metaImage && typeof metaImage !== 'string' && typeof metaImage !== 'number' && (
          <Media resource={metaImage as MediaType} size="33vw" />
        )}
      </div>
      <div className="p-4">
        {showCategories && hasCategories && (
          <div className="uppercase text-sm mb-4">
            {showCategories && hasCategories && (
              <div>
                {categories?.map((category, index) => {
                  if (typeof category === 'object' && category !== null && 'title' in category) {
                    // Handle category object with title
                    const title = (category as { title?: string | Record<string, unknown> }).title
                    let categoryTitle = 'Untitled category'

                    if (typeof title === 'string') {
                      categoryTitle = title
                    } else if (typeof title === 'object' && title !== null) {
                      // Handle localized title
                      const localizedTitle = title as Record<string, unknown>
                      categoryTitle =
                        (localizedTitle.en as string | undefined) ??
                        (localizedTitle['zh-TW'] as string | undefined) ??
                        'Untitled category'
                    }

                    const isLast = index === categories.length - 1

                    return (
                      <Fragment key={index}>
                        {categoryTitle}
                        {!isLast && <Fragment>, &nbsp;</Fragment>}
                      </Fragment>
                    )
                  }

                  // If category is still a number (ID), skip it as it should be resolved
                  return null
                })}
              </div>
            )}
          </div>
        )}
        {titleToUse && (
          <div className="prose">
            <h3>
              <Link className="not-prose" href={href} ref={link.ref}>
                {titleToUse}
              </Link>
            </h3>
          </div>
        )}
        {description && <div className="mt-2">{description && <p>{sanitizedDescription}</p>}</div>}
      </div>
    </article>
  )
}
