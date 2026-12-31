import { type ReactNode, useId } from 'react'

export const APPLE_PATH =
  'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701'

export const Apple = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={APPLE_PATH} />
  </svg>
)

const Line = ({ children, size = 20 }: { children: ReactNode; size?: number }) => (
  <svg viewBox="0 0 20 20" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)
export const Chevron = ({ right = false }) => (
  <Line>
    <path d={right ? 'M7.5 4l6 6-6 6' : 'M12.5 4l-6 6 6 6'} />
  </Line>
)
export const BackArrow = ({ size = 26 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 12H4.5M11 5.5 4.5 12l6.5 6.5" />
  </svg>
)
export const SearchGlyph = ({ size = 18 }: { size?: number }) => (
  <Line size={size}>
    <circle cx="8.5" cy="8.5" r="5.5" />
    <path d="M12.7 12.7L17 17" />
  </Line>
)
/** 열린 문 */
export const DoorGlyph = () => (
  <Line>
    <path d="M2 16.8h7M16 16.8h2M9 3.4H6.3A1.3 1.3 0 0 0 5 4.7v12.1M9 3.2v14.2l7-1.4V5L10.4 2.3A1 1 0 0 0 9 3.2zM12 10.2v.6" />
  </Line>
)
export const SaveGlyph = () => (
  <Line>
    <path d="M10 3v9.5M6.2 8.8L10 12.6l3.8-3.8M3.5 16.5h13" />
  </Line>
)
export const FolderGlyph = () => (
  <Line size={18}>
    <path d="M2.5 15V5.5A1.5 1.5 0 0 1 4 4h3.5L9.5 6H16a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 15z" />
  </Line>
)
export const SendGlyph = () => (
  <Line>
    <path d="M17 3L9 11M17 3l-5 14-3-6-6-3z" />
  </Line>
)
export const Wifi = () => (
  <svg viewBox="0 0 20 16" width="18" height="14" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
    <path d="M2 6a11.5 11.5 0 0 1 16 0M5 9.3a7.2 7.2 0 0 1 10 0" />
    <circle cx="10" cy="13" r="1.3" fill="currentColor" stroke="none" />
  </svg>
)
export const Battery = () => (
  <svg viewBox="0 0 28 14" width="27" height="13" aria-hidden="true">
    <rect x=".7" y=".7" width="23" height="12.6" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.2" />
    <rect x="2.4" y="2.4" width="19.6" height="9.2" rx="2.3" fill="currentColor" />
    <path d="M25.2 4.8v4.4c1.3-.4 1.3-4 0-4.4z" fill="currentColor" fillOpacity=".5" />
  </svg>
)

export const Folder = () => {
  // 숨겨진 창의 그라디언트를 참조하면 색이 사라지므로 아이콘마다 id를 따로 씁니다.
  const id = useId()
  return (
  <svg viewBox="0 0 64 54" aria-hidden="true">
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#7fd0fb" />
        <stop offset="1" stopColor="#45aef0" />
      </linearGradient>
    </defs>
    <path d="M4 9a5 5 0 0 1 5-5h13c2 0 3 .6 4.3 1.9L29 8.6h26a5 5 0 0 1 5 5V45a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#2f97dc" />
    <path d="M4 18a4.5 4.5 0 0 1 4.5-4.5h47A4.5 4.5 0 0 1 60 18v27a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill={`url(#${id})`} />
    <path d="M5 17.8a4 4 0 0 1 4-3.6h46a4 4 0 0 1 4 3.6" fill="none" stroke="#fff" strokeOpacity=".5" />
  </svg>
  )
}
export const PdfFile = () => (
  <svg viewBox="0 0 64 54" aria-hidden="true">
    <path d="M15 5a3 3 0 0 1 3-3h20l11 11v36a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3z" fill="#fff" />
    <path d="M38 2l11 11H41a3 3 0 0 1-3-3z" fill="#d3d6db" />
    <path d="M21 12h12M21 19h22M21 24h22M21 29h16" stroke="#b9bec7" strokeWidth="2" />
    <text x="32" y="45" textAnchor="middle" fontSize="10" fontWeight="800" fill="#e0443a">
      PDF
    </text>
  </svg>
)

/** 앱 아이콘. macOS 아이콘과 같은 둥근 사각형 위에 직접 그렸습니다. */
const Tile = ({ from, to, children }: { from: string; to: string; children: ReactNode }) => {
  const id = useId()
  return (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id={`g-${id}`} x2="0" y2="1">
        <stop stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
      <clipPath id={`c-${id}`}>
        <rect x="3" y="3" width="58" height="58" rx="13.5" />
      </clipPath>
    </defs>
    <g clipPath={`url(#c-${id})`}>
      <rect width="64" height="64" fill={`url(#g-${id})`} />
      {children}
    </g>
    <rect x="3.4" y="3.4" width="57.2" height="57.2" rx="13.1" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth=".8" />
  </svg>
  )
}

const GEAR = Array.from({ length: 12 }, (_, i) => i * 30)

const ICONS = {
  projects: () => (
    <Tile from="#5cc3ff" to="#1273ea">
      <path d="M36 0c-4 11-6 21-6 33h7c0 11 1 21 4 31h23V0z" fill="#eef4fb" />
      <path d="M36 3c-4 10-6 20-6 30h7c0 10 1 19 4 28" fill="none" stroke="#17427f" strokeWidth="2" />
      <path d="M19 22v6M46 22v6M14 42c10 9 27 9 37 0" fill="none" stroke="#17427f" strokeWidth="3" strokeLinecap="round" />
    </Tile>
  ),
  about: () => (
    <Tile from="#d9b48c" to="#a87b50">
      <rect x="10" y="3" width="44" height="58" fill="#f6f1ea" />
      <path d="M54 12h7v10h-7zM54 25h7v10h-7zM54 38h7v10h-7z" fill="#8c8f96" />
      <circle cx="32" cy="26" r="8.5" fill="#9b9fa8" />
      <path d="M16 50c0-9 7-13 16-13s16 4 16 13z" fill="#9b9fa8" />
    </Tile>
  ),
  career: () => (
    <Tile from="#fff" to="#f1f1f3">
      <text x="32" y="21" textAnchor="middle" fontSize="12" fontWeight="700" fill="#f0382e">
        {new Date().toLocaleDateString('ko-KR', { weekday: 'short' })}
      </text>
      <text x="32" y="52" textAnchor="middle" fontSize="32" fontWeight="300" fill="#1d1d1f">
        {new Date().getDate()}
      </text>
    </Tile>
  ),
  skills: () => (
    <Tile from="#e3e5e9" to="#9da2ab">
      <g fill="#50545c">
        {GEAR.map((r) => (
          <rect key={r} x="29" y="9.5" width="6" height="8" rx="1.5" transform={`rotate(${r} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="16.5" fill="none" stroke="#50545c" strokeWidth="4.5" />
      <circle cx="32" cy="32" r="5" fill="#50545c" />
      <path d="M32 32V17M32 32l13 8M32 32l-13 8" stroke="#50545c" strokeWidth="3.5" />
    </Tile>
  ),
  notes: () => (
    <Tile from="#fff" to="#f3f2ee">
      <rect width="64" height="20" fill="#fecb2e" />
      <path d="M3 24h58" stroke="#c9c6bd" strokeWidth="1.6" strokeDasharray=".1 4" strokeLinecap="round" />
      <path d="M12 34h40M12 43h40M12 52h24" stroke="#cfccc4" strokeWidth="2" />
    </Tile>
  ),
  contact: () => (
    <Tile from="#58c7ff" to="#1470f0">
      <rect x="11" y="18" width="42" height="29" rx="4.5" fill="#fff" />
      <path d="M12.5 21l16 14.5a5.2 5.2 0 0 0 7 0l16-14.5M13 45l13-12M51 45L38 33" fill="none" stroke="#5ba6ee" strokeWidth="2" />
    </Tile>
  ),
  resume: () => (
    <Tile from="#a8dcff" to="#4d8fe0">
      <path d="M14 14l26-5 9 41-26 5z" fill="#dfe9f5" />
      <rect x="15" y="12" width="29" height="40" rx="2" fill="#fff" />
      <path d="M20 20h13M20 27h19M20 32h19M20 37h12" stroke="#9fb0c5" strokeWidth="2" />
      <circle cx="42" cy="41" r="9" fill="#cfe9ff" fillOpacity=".85" stroke="#3f4a5a" strokeWidth="3" />
      <path d="M48.5 47.5L56 55" stroke="#3f4a5a" strokeWidth="5" strokeLinecap="round" />
    </Tile>
  ),
}
export type IconName = keyof typeof ICONS
export const AppIcon = ({ name }: { name: IconName }) => {
  const Icon = ICONS[name]
  return <Icon />
}

export const Avatar = () => (
  <svg className="avatar" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="#0b0b0b" />
    <path d="M32 12C33.9 30.1 33.9 30.1 52 32 33.9 33.9 33.9 33.9 32 52 30.1 33.9 30.1 33.9 12 32 30.1 30.1 30.1 30.1 32 12Z" fill="#ececec" />
  </svg>
)
