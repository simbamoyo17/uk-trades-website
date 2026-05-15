import { Star } from 'lucide-react'

type StarRatingProps = {
  rating: number
  className?: string
}

export function StarRating({ rating, className = '' }: StarRatingProps) {
  const full = Math.floor(rating)
  const hasHalf = rating - full >= 0.5

  return (
    <div className={`flex items-center gap-1 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full || (i === full && hasHalf)
        return (
          <Star
            key={i}
            className={`h-4 w-4 ${filled ? 'fill-accent text-accent' : 'text-white/15'}`}
            strokeWidth={1.25}
          />
        )
      })}
    </div>
  )
}
