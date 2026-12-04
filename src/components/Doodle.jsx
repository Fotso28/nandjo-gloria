// Petites illustrations au trait, dans l'esprit du livret et de l'avion en papier
// de l'affiche de l'école. Purement décoratives.

const sparks = (
  <>
    <path d="M50 6v8" />
    <path d="M33 10l4 7" />
    <path d="M67 10l-4 7" />
  </>
)

const shapes = {
  book: {
    box: '0 0 100 90',
    body: (
      <>
        <g transform="translate(0 6)">{sparks}</g>
        <path d="M50 36c-10-8-24-9-38-5v42c14-4 28-3 38 5" />
        <path d="M50 36c10-8 24-9 38-5v42c-14-4-28-3-38 5" />
        <path d="M50 36v42" />
        <path d="M20 42c7-2 15-2 22 1" />
        <path d="M20 52c7-2 15-2 22 1" />
        <path d="M20 62c7-2 15-2 22 1" />
        <path d="M58 43c7-3 15-3 22-1" />
        <path d="M58 53c7-3 15-3 22-1" />
      </>
    ),
  },
  plane: {
    box: '0 0 170 100',
    body: (
      <>
        <path d="M6 92c18-6 30-22 50-22s28 12 44-2" strokeDasharray="2 9" />
        <path d="M110 46L164 10 140 80 124 58z" />
        <path d="M124 58L164 10" />
        <path d="M110 46l14 12-2 18 10-12" />
      </>
    ),
  },
  pencil: {
    box: '0 0 100 100',
    body: (
      <>
        <path d="M22 78l6-20 44-44 14 14-44 44z" />
        <path d="M28 58l14 14" />
        <path d="M64 22l14 14" />
        <path d="M22 78l10-3" />
        <path d="M14 90c10 2 18-4 28-2" strokeDasharray="2 7" />
      </>
    ),
  },
  star: {
    box: '0 0 100 100',
    body: (
      <>
        <path d="M50 18l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z" />
        <path d="M86 18v10M81 23h10" />
        <path d="M16 72v8M12 76h8" />
      </>
    ),
  },
  sun: {
    box: '0 0 100 100',
    body: (
      <>
        <circle cx="50" cy="50" r="16" />
        <path d="M50 14v10M50 76v10M14 50h10M76 50h10M25 25l7 7M68 68l7 7M75 25l-7 7M32 68l-7 7" />
      </>
    ),
  },
  cloud: {
    box: '0 0 110 70',
    body: (
      <path d="M28 58h54a14 14 0 0 0 1-28 20 20 0 0 0-38-6 15 15 0 0 0-17 34z" />
    ),
  },
  abc: {
    box: '0 0 120 70',
    body: (
      <>
        <path d="M8 52l12-36 12 36M12 40h16" />
        <path d="M44 16v36h10c7 0 11-4 11-9s-4-9-11-9h-10M44 16h9c6 0 9 3 9 8s-3 9-9 9" />
        <path d="M108 22c-3-5-8-7-13-7-10 0-16 8-16 19s6 19 16 19c5 0 10-2 13-7" />
        <path d="M8 64c12-4 24 4 36 0s24 4 36 0 20 3 30 0" strokeDasharray="2 7" />
      </>
    ),
  },
  heart: {
    box: '0 0 100 100',
    body: (
      <>
        <path d="M50 80S18 60 18 38c0-10 8-18 17-18 7 0 12 4 15 10 3-6 8-10 15-10 9 0 17 8 17 18 0 22-32 42-32 42z" />
        <path d="M84 16l-5 6M90 30h-7" />
      </>
    ),
  },
  squiggle: {
    box: '0 0 140 24',
    body: <path d="M4 14c10-12 20 12 30 0s20 12 30 0 20 12 30 0 20 12 30 0 10 0 12 0" />,
  },
}

export default function Doodle({ name, color = 'coral', className = '', style, strokeWidth = 3 }) {
  const s = shapes[name]
  if (!s) return null
  return (
    <svg
      className={`doodle ${className}`}
      viewBox={s.box}
      fill="none"
      stroke={`var(--${color})`}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      {s.body}
    </svg>
  )
}
