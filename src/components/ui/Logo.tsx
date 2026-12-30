interface LogoProps {
  size?: number
  className?: string
}

export function Logo({ size = 40, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="YK logo"
      className={className}
    >
      <defs>
        <linearGradient id="yk-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#05C8F5" />
          <stop offset="1" stopColor="#168BFF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#160F3B" stroke="url(#yk-grad)" strokeWidth="2.5" />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontFamily="'Space Grotesk', Arial, sans-serif"
        fontWeight="700"
        fontSize="26"
        fill="url(#yk-grad)"
      >
        YK
      </text>
    </svg>
  )
}
