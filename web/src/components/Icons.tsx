export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" className="arrow">
      <path d="M4 10h11M11 5.500 15.500 10 11 14.500" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Tick() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className="tick">
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="M6 10.400l2.600 2.600L14 7.600" fill="none" stroke="var(--ink)" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const two = (n: number) => String(n).padStart(2, "0");
