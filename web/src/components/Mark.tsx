// Our own mark: the sun rising behind a peak.
export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="mark">
      <circle cx="16" cy="13" r="8" fill="var(--marigold)" />
      <path d="M2 27 L12 12 L16.5 18 L20 14 L30 27 Z" fill="currentColor" />
      <path d="M12 12 L14.6 15.5 L12.4 17.6 L10 15 Z" fill="var(--snow)" opacity="0.9" />
    </svg>
  );
}
