import { cn } from '@/lib/utils'

interface IconProps {
  className?: string
  size?: number
}

export const CrescentIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("crescent-shadow", className)}
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.19 0 2.34-.21 3.41-.6C13.85 20.65 12 18.51 12 16c0-4.42 3.58-8 8-8 .34 0 .67.02 1 .07C20.4 4.84 16.55 2 12 2z"
      fill="currentColor"
      className="fill-accent"
    />
  </svg>
)

export const MosqueIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(className)}
  >
    <path
      d="M12 2L4 8v12h16V8l-8-6z"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
    <path
      d="M10 18v-4a2 2 0 0 1 4 0v4"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
    <circle cx="12" cy="5" r="1" fill="currentColor" />
    <path d="m12 4 0-2" stroke="currentColor" strokeWidth={2} />
  </svg>
)

export const KaabaIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(className)}
  >
    <rect
      x="3"
      y="8"
      width="18"
      height="12"
      rx="1"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
    <rect
      x="6"
      y="5"
      width="12"
      height="3"
      rx="0.5"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
    <path
      d="M9 12h6v4H9z"
      stroke="currentColor"
      strokeWidth={1.5}
      fill="none"
    />
    <path
      d="M10 13h4"
      stroke="currentColor"
      strokeWidth={1}
    />
  </svg>
)

export const QurbanIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(className)}
  >
    <path
      d="M3 12c0-2.5 2-4.5 4.5-4.5S12 9.5 12 12v7H3v-7z"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
    <path
      d="M12 12c0-2.5 2-4.5 4.5-4.5S21 9.5 21 12v7H12v-7z"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
    <path
      d="M7.5 7.5V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v2.5"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
    <path
      d="M14.5 7.5V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v2.5"
      stroke="currentColor"
      strokeWidth={2}
      fill="none"
    />
  </svg>
)

export const StarIcon = ({ className, size = 24 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(className)}
  >
    <path
      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      fill="currentColor"
      className="fill-accent"
    />
  </svg>
)
