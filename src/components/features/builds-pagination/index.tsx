'use client'

import { useState } from 'react'
import styles from './builds-pagination.module.scss'

type BuildsPaginationProps = {
  currentPage?: number
  totalPages?: number
  onLoadMore?: () => void
  showLoadMore?: boolean
}

export const BuildsPagination = ({
  currentPage = 1,
  totalPages = 3,
  onLoadMore,
  showLoadMore = true,
}: BuildsPaginationProps) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadMore = async () => {
    setIsLoading(true)
    await onLoadMore?.()
    setTimeout(() => setIsLoading(false), 500)
  }

  return (
    <section className={styles.buildsPagination}>
      <div className={styles.paginationContainer}>
        {showLoadMore ? (
          <button
            className={styles.loadMoreButton}
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            {isLoading ? '[ LOADING... ]' : '[ LOAD MORE DATA... ]'}
          </button>
        ) : (
          <div className={styles.pageInfo}>
            <span className={styles.prompt}>&gt; end of results.</span>
            <span className={styles.pageNumber}>
              page {currentPage}/{totalPages}.
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
