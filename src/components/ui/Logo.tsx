type LogoProps = {
  className?: string;
  /** size of the square logo mark in pixels */
  size?: number;
};

/**
 * Inline SVG rendition of the 4Tn logo.
 * Rendered inline (not as an <img>) so the Playfair Display web font applies
 * to the wordmark and it stays crisp at every size.
 */
export default function Logo({ className = '', size = 44 }: LogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="4Tn logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logoBar" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0878E8" />
          <stop offset="100%" stopColor="#4DA6FF" />
        </linearGradient>
        <linearGradient id="logoSwoosh" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0878E8" />
          <stop offset="100%" stopColor="#4DA6FF" />
        </linearGradient>
      </defs>

      {/* Rounded light-blue tile */}
      <rect width="120" height="120" rx="18" fill="#A9CBF5" />

      {/* Ascending bars */}
      <rect x="20" y="66" width="10" height="26" rx="1.5" fill="url(#logoBar)" />
      <rect x="35" y="54" width="10" height="38" rx="1.5" fill="url(#logoBar)" />
      <rect x="50" y="42" width="10" height="50" rx="1.5" fill="url(#logoBar)" />
      <rect x="65" y="30" width="10" height="62" rx="1.5" fill="url(#logoBar)" />

      {/* Swoosh under the bars */}
      <path
        d="M 16 88 Q 40 86 70 82 T 96 80"
        fill="none"
        stroke="url(#logoSwoosh)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Divider */}
      <line x1="82" y1="30" x2="82" y2="88" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6" />

      {/* Wordmark */}
      <text
        x="88"
        y="60"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="30"
        fontWeight="800"
        fill="#FFFFFF"
        dominantBaseline="middle"
        letterSpacing="-1.5"
      >
        4Tn
      </text>
    </svg>
  );
}
