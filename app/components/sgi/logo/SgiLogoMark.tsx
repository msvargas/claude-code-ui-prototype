interface SgiLogoMarkProps {
  readonly size?: number;
  readonly className?: string;
}

/**
 * LaCaja AI logo mark — inline SVG, no font dependency, crisp at all sizes.
 * Purple rounded-square with a geometric C letterform.
 */
export function SgiLogoMark({ size = 32, className }: SgiLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background: brand purple with subtle rounded square */}
      <rect width="32" height="32" rx="8" fill="#4845A8" />

      {/* Top inner highlight for depth */}
      <rect x="1" y="1" width="30" height="15" rx="6" fill="white" fillOpacity={0.1} />

      {/* C letterform: center (16,16), radius 7, opening on the right */}
      <path
        d="M 21.2 11.1 A 7 7 0 1 0 21.2 20.9"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
