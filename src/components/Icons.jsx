const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const FridgeIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...props}>
    <rect x="6" y="2.5" width="12" height="19" rx="2" />
    <line x1="6" y1="10" x2="18" y2="10" />
    <line x1="9" y1="5.5" x2="9" y2="7.5" />
    <line x1="9" y1="13" x2="9" y2="16" />
  </svg>
)

export const DashboardIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
  </svg>
)

export const ScanIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
    <path d="M4 8V6a2 2 0 0 1 2-2h2" />
    <path d="M16 4h2a2 2 0 0 1 2 2v2" />
    <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
    <path d="M8 20H6a2 2 0 0 1-2-2v-2" />
    <line x1="4" y1="12" x2="20" y2="12" />
  </svg>
)

export const BookIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13Z" />
    <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
  </svg>
)

export const GearIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.35a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.65 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.65 1.7 1.7 0 0 0 10.03 3.1V3a2 2 0 1 1 4 0v.09c0 .68.4 1.29 1.03 1.56.61.26 1.32.13 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.27.62.88 1.03 1.56 1.03H21a2 2 0 1 1 0 4h-.09c-.68 0-1.29.4-1.51.97Z" />
  </svg>
)

export const CameraIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" {...base} {...props}>
    <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
    <circle cx="12" cy="14" r="3.5" />
  </svg>
)

export const UploadIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" {...base} {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 8 12 3 17 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
)

export const SearchIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.5" y2="16.5" />
  </svg>
)

export const BellIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
    <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </svg>
)

export const BookmarkIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" {...base} {...props}>
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z" />
  </svg>
)

export const ClockIcon = (props) => (
  <svg viewBox="0 0 24 24" width="13" height="13" {...base} {...props}>
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15.5 14" />
  </svg>
)

export const ChevronLeft = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
    <polyline points="14.5 6 8.5 12 14.5 18" />
  </svg>
)

export const ChevronRight = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
    <polyline points="9.5 6 15.5 12 9.5 18" />
  </svg>
)

export const HelpIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.2 9a2.8 2.8 0 0 1 5.5.7c0 1.8-2.7 2.3-2.7 3.8" />
    <line x1="12" y1="17" x2="12" y2="17.01" />
  </svg>
)

export const SparkleIcon = (props) => (
  <svg viewBox="0 0 24 24" width="13" height="13" {...base} {...props}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
  </svg>
)

export const PiggyIcon = (props) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...props}>
    <path d="M19 9c.6.3 1 .9 1 1.6V13a1 1 0 0 0 1 1h1" />
    <path d="M4 12c0-3.9 3.6-7 8-7 2.2 0 4.2.8 5.6 2.1.9.8 1.4 1.9 1.4 3.1 0 .6-.1 1.2-.4 1.8l-.6 1.5V17a1 1 0 0 1-1 1h-2l-1-1.5h-4L9 18H7a1 1 0 0 1-1-1v-2.2C4.8 13.9 4 13 4 12Z" />
    <circle cx="15" cy="10" r="0.5" fill="currentColor" />
    <path d="M2 10v2a2 2 0 0 0 2 2" />
  </svg>
)

export const CheckIcon = (props) => (
  <svg viewBox="0 0 24 24" width="13" height="13" {...base} strokeWidth="2.6" {...props}>
    <polyline points="5 12.5 10 17.5 19 7" />
  </svg>
)

export const ZoomIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" {...base} {...props}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.5" y2="16.5" />
    <line x1="8.5" y1="11" x2="13.5" y2="11" />
    <line x1="11" y1="8.5" x2="11" y2="13.5" />
  </svg>
)

export const FlashIcon = (props) => (
  <svg viewBox="0 0 24 24" width="17" height="17" {...base} {...props}>
    <polygon points="13 2 4.5 13.5 11 13.5 10 22 19.5 10 13 10 13 2" />
  </svg>
)

export const UtensilsIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
    <path d="M7 3v7a2 2 0 0 1-2 2v9" />
    <path d="M3 3v4a2 2 0 0 0 4 0V3" />
    <path d="M17 3c-2 1.5-3 4-3 7 0 2 1 3 3 3v8" />
    <path d="M17 3v10" />
  </svg>
)

export const PauseIcon = (props) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} strokeWidth="2.4" {...props}>
    <line x1="9" y1="6" x2="9" y2="18" />
    <line x1="15" y1="6" x2="15" y2="18" />
  </svg>
)

export const PlayIcon = (props) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} {...props}>
    <polygon points="8 5 19 12 8 19 8 5" />
  </svg>
)

export const SpeakerIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...props}>
    <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5" />
    <path d="M15 9a4 4 0 0 1 0 6" />
    <path d="M17.5 6.5a8 8 0 0 1 0 11" />
  </svg>
)

export const ArrowLeftIcon = (props) => (
  <svg viewBox="0 0 24 24" width="15" height="15" {...base} {...props}>
    <line x1="20" y1="12" x2="4" y2="12" />
    <polyline points="10 6 4 12 10 18" />
  </svg>
)

export const ArrowRightIcon = (props) => (
  <svg viewBox="0 0 24 24" width="15" height="15" {...base} {...props}>
    <line x1="4" y1="12" x2="20" y2="12" />
    <polyline points="14 6 20 12 14 18" />
  </svg>
)

export const BulbIcon = (props) => (
  <svg viewBox="0 0 24 24" width="15" height="15" {...base} {...props}>
    <path d="M9 18h6" />
    <path d="M10 21h4" />
    <path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1.3 1.5 1.5 2.5h5c.2-1 .7-1.8 1.5-2.5A6 6 0 0 0 12 3Z" />
  </svg>
)

export const FilterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} {...props}>
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="7" y1="12" x2="17" y2="12" />
    <line x1="10" y1="17" x2="14" y2="17" />
  </svg>
)
