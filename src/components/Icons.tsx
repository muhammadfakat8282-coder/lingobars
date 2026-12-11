type P = { size?: number; className?: string }
const svg = (d: React.ReactNode, vb = '0 0 24 24') =>
  function Icon({ size = 24, className }: P) {
    return (
      <svg width={size} height={size} viewBox={vb} className={className} aria-hidden="true">
        {d}
      </svg>
    )
  }

export const Fire = svg(
  <path d="M12 2.5c.6 3.4 4.8 5.6 4.8 10.4a4.8 4.8 0 0 1-9.6 0c0-2.2 1-3.6 2-4.6.2 1.6.9 2.6 2 3.1-.6-3.2 0-6.2.8-8.9z" fill="currentColor" />,
)
export const Gem = svg(
  <g fill="currentColor">
    <path d="M7 3h10l4 5.5L12 21 3 8.5z" opacity=".55" />
    <path d="M7 3h10l4 5.5H3zM12 21 8 8.5h8z" />
  </g>,
)
export const Heart = svg(<path d="M12 21s-8.5-5.2-8.5-11.6A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3c0 6.4-8.5 11.6-8.5 11.6z" fill="currentColor" />)
export const Close = svg(<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />)
export const Speaker = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
    <path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
  </g>,
)
export const Snail = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18h15a3 3 0 0 0 3-3V9" />
    <circle cx="10" cy="12" r="5.5" />
    <path d="M10 12a2 2 0 1 1 2-2" />
    <path d="M19 9l-1-3M21 9l1-3" />
  </g>,
)
export const Mic = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </g>,
)
export const Lock = svg(
  <g fill="currentColor">
    <rect x="5" y="10" width="14" height="11" rx="3" />
    <path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" strokeWidth="2.4" />
  </g>,
)
export const Check = svg(<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />)
export const Star = svg(<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="currentColor" />)
export const Book = svg(
  <path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />,
)
export const Cards = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
    <rect x="3.5" y="7.5" width="12.5" height="13" rx="2.5" />
    <path d="M8 7.5V5.8a2.3 2.3 0 0 1 2.3-2.3h7.9a2.3 2.3 0 0 1 2.3 2.3v8.9a2.3 2.3 0 0 1-2.3 2.3H16" />
  </g>,
)
export const Scroll = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M6.5 4.5h11a2 2 0 0 1 2 2v11.5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z" />
    <path d="M8.5 9h7M8.5 12.5h7M8.5 16h4" />
  </g>,
)
export const Pad = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 7h10a5 5 0 0 1 4.9 6l-.9 4.2a2.3 2.3 0 0 1-4 1L15 16H9l-2 2.2a2.3 2.3 0 0 1-4-1L2.1 13A5 5 0 0 1 7 7z" />
    <path d="M7 10.5v3M5.5 12h3" />
    <circle cx="16" cy="11" r=".6" fill="currentColor" />
    <circle cx="18" cy="13" r=".6" fill="currentColor" />
  </g>,
)
export const Chat = svg(
  <path d="M4 5.5h16v10H10l-4.5 4v-4H4z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />,
)
export const User = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.2">
    <circle cx="12" cy="8.5" r="4" />
    <path d="M4 20.5c1.2-4 4.2-6 8-6s6.8 2 8 6" strokeLinecap="round" />
  </g>,
)
export const Clock = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </g>,
)
export const Target = svg(
  <g fill="none" stroke="currentColor" strokeWidth="2.4">
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </g>,
)
