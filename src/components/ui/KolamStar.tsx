export function KolamStar({
  className = "size-3",
  strokeWidth = 1.25,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 13 13"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g clipPath="url(#kolam-clip)">
        <path
          d="M6.5 0.54V12.46M0.54 6.5H12.46M2.28 2.28L10.72 10.72M10.72 2.28L2.28 10.72"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <path
          d="M6.5 2.8V10.2M2.8 6.5H10.2"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>
      <defs>
        <clipPath id="kolam-clip">
          <rect width="13" height="13" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
