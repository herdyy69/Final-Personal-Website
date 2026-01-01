import React, { forwardRef } from 'react'

type ArrowScrollIconProps = {
  className?: string
}

export const ArrowScrollIcon = forwardRef<SVGSVGElement, ArrowScrollIconProps>(
  ({ className }, ref) => {
    return (
      <svg
        ref={ref}
        width="42"
        height="58"
        viewBox="0 0 42 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M21 1V57"
          stroke="#607D8B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1 37L21 57L41 37"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
)

ArrowScrollIcon.displayName = 'ArrowScrollIcon'
