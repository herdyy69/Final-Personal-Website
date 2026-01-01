import React, { forwardRef } from 'react'

type ArrowUpRightIconProps = {
  className?: string
}

export const ArrowUpRightIcon = forwardRef<SVGSVGElement, ArrowUpRightIconProps>(
  ({ className }, ref) => {
    return (
      <svg
        ref={ref}
        width="17"
        height="17"
        viewBox="0 0 17 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M1 15.4L15.4 1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.4 9.4V1H7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
)

ArrowUpRightIcon.displayName = 'ArrowUpRightIcon'
