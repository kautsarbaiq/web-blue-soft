import { useId } from 'react'

/** BlueSoft "B" mark, redrawn as vector from the supplied logo. */
export function LogoMark({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg className={className} viewBox="32 18 360 354" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2490F3" />
          <stop offset="1" stopColor="#0FA2FF" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1B5FC4" />
          <stop offset="1" stopColor="#3390F7" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id}-a)`}
        d="M40 26H240C298 26 331 56 331 98C331 119 326 136 316 151C357 165 383 200 383 240C383 310 318 362 228 364C288 345 308 311 308 275C308 225 265 187 205 187C190 187 177 188 165 190V335C165 353 152 364 135 364H107V141C107 124 119 113 135 113H165V139L215 140C241 140 256 130 256 113C256 95 242 87 215 87L70 85C51 84 40 72 40 55Z"
      />
      <path
        fill={`url(#${id}-b)`}
        d="M148 194C172 180 198 173 225 173C290 173 334 214 334 265C334 310 292 347 228 364C288 345 308 311 308 275C308 225 265 187 205 187C185 187 165 189 148 194Z"
      />
    </svg>
  )
}
