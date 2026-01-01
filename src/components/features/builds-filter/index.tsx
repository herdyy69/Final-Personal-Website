'use client'

import { useState } from 'react'
import styles from './builds-filter.module.scss'

type FilterOption = {
  id: string
  label: string
}

type BuildsFilterProps = {
  activeFilter?: string
  onFilterChange?: (filterId: string) => void
  filters?: FilterOption[]
}

const DEFAULT_FILTERS: FilterOption[] = [
  { id: 'all', label: '*All*' },
  { id: 'systems', label: 'Systems' },
  { id: 'ui', label: 'UI/Compro' },
  { id: 'ai', label: 'AI/Exp' },
]

export const BuildsFilter = ({
  activeFilter = 'all',
  onFilterChange,
  filters = DEFAULT_FILTERS,
}: BuildsFilterProps) => {
  const [currentFilter, setCurrentFilter] = useState(activeFilter)

  const handleFilterClick = (filterId: string) => {
    setCurrentFilter(filterId)
    onFilterChange?.(filterId)
  }

  return (
    <section className={styles.buildsFilter}>
      <div className={styles.filterContainer}>
        <div className={styles.filterCommand}>
          <span className={styles.prompt}>&gt; filterBy:</span>
          <div className={styles.filterOptions}>
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`${styles.filterOption} ${
                  currentFilter === filter.id ? styles.filterActive : ''
                }`}
                onClick={() => handleFilterClick(filter.id)}
              >
                [{filter.label}]
              </button>
            ))}
          </div>
          <span className={styles.cursor}>_</span>
        </div>
      </div>
    </section>
  )
}
