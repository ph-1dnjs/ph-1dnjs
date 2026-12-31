import { type ComponentType, type PointerEvent, useEffect, useRef, useState } from 'react'
import { About, Career, Contact, Notes, Projects, Skills } from './apps.tsx'
import { content } from './content.ts'
import { type IconName, PixelIcon, Sparkle } from './pixel.tsx'
import { go } from './route.ts'
import { Wallpaper } from './Wallpaper.tsx'

type AppDef = { id: IconName; label: string; w: number; h: number; View: ComponentType<{ sub: string }>; show: boolean }

const APPS: AppDef[] = [
  { id: 'about', label: '소개', w: 720, h: 560, View: About, show: true },
  { id: 'projects', label: '프로젝트', w: 1020, h: 680, View: Projects, show: content.projects.length > 0 },
  { id: 'career', label: '경력', w: 780, h: 640, View: Career, show: content.jobs.length > 0 },
  { id: 'skills', label: '기술', w: 720, h: 600, View: Skills, show: content.skills.length > 0 },
  { id: 'notes', label: '일하는 방식', w: 640, h: 560, View: Notes, show: content.principles.length > 0 },
  { id: 'contact', label: '연락', w: 560, h: 420, View: Contact, show: true },
].filter((a) => a.show) as AppDef[]

type Win = { app: AppDef; sub: string; x: number; y: number; max: boolean; hidden: boolean }

const parse = (route: string) => {
  const [id, ...rest] = route.split('-')
  return { app: APPS.find((a) => a.id === id), sub: rest.join('-') }
}

const place = (app: AppDef, n: number): Win => {
  // 메뉴 막대(32px)와 독(104px) 사이에 창 전체가 들어오게 합니다.
  const area = { w: innerWidth, h: innerHeight - 32 - 104 }
  const w = Math.min(app.w, area.w - 24)
  const h = Math.min(app.h, area.h - 20)
  const offset = (n % 5) * 28 - 28
  return {
    app,
    sub: '',
    x: Math.max(12, Math.min(area.w - w - 12, (area.w - w) / 2 + offset)),
    y: 32 + Math.max(8, Math.min(area.h - h - 8, (area.h - h) / 2 + offset)),
    max: false,
    hidden: false,
  }
}

const Clock = () => {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(t)
  }, [])
  return (
    <time>
      {now.toLocaleString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short', hour: 'numeric', minute: '2-digit' })}
    </time>
  )
}

type WindowProps = {
  win: Win
  z: number
  active: boolean
  onChange: (patch: Partial<Win>) => void
  onFront: () => void
  onClose: () => void
  onHide: () => void
}

const Window = ({ win, z, active, onChange, onFront, onClose, onHide }: WindowProps) => {
  const ref = useRef<HTMLElement>(null)
  const grab = useRef<{ dx: number; dy: number } | null>(null)
  const { app, sub, x, y, max, hidden } = win

  useEffect(() => {
    if (active && !ref.current?.contains(document.activeElement)) ref.current?.focus({ preventScroll: true })
  }, [active])

  const down = (e: PointerEvent) => {
    if (max || (e.target as Element).closest('button')) return
    grab.current = { dx: e.clientX - x, dy: e.clientY - y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (!grab.current) return
    onChange({
      x: Math.min(innerWidth - 120, Math.max(120 - app.w, e.clientX - grab.current.dx)),
      y: Math.min(innerHeight - 80, Math.max(32, e.clientY - grab.current.dy)),
    })
  }
  const up = () => {
    grab.current = null
  }

  return (
    <section
      ref={ref}
      className={`window${max ? ' max' : ''}${active ? ' active' : ''}`}
      style={{ left: x, top: y, width: app.w, height: app.h, zIndex: z }}
      hidden={hidden}
      role="dialog"
      aria-label={app.label}
      tabIndex={-1}
      onPointerDown={active ? undefined : onFront}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <header onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={() => onChange({ max: !max })}>
        <div className="lights">
          <button type="button" aria-label="닫기" onClick={onClose} />
          <button type="button" aria-label="최소화" onClick={onHide} />
          <button type="button" aria-label={max ? '원래 크기로' : '최대화'} onClick={() => onChange({ max: !max })} />
        </div>
        <span>{app.label}</span>
      </header>
      <div className="content">
        <app.View sub={sub} />
      </div>
    </section>
  )
}

export const Desktop = ({ route, onShutDown }: { route: string; onShutDown: () => void }) => {
  // 배열 순서가 곧 앞뒤 순서입니다. 마지막 창이 맨 앞.
  const [wins, setWins] = useState<Win[]>([])
  const active = parse(route).app?.id

  // 주소가 바뀌면 그 창을 열거나 맨 앞으로 가져옵니다. 뒤로 가기도 이 길을 탑니다.
  useEffect(() => {
    const { app, sub } = parse(route)
    setWins((prev) => {
      if (!app) return prev.map((w) => ({ ...w, hidden: true }))
      const found = prev.find((w) => w.app === app)
      const win = { ...(found ?? place(app, prev.length)), sub: sub || found?.sub || '', hidden: false }
      return [...prev.filter((w) => w.app !== app), win]
    })
  }, [route])

  const routeOf = (w?: Win) => (w ? w.app.id + (w.sub ? `-${w.sub}` : '') : '')
  const nextAfter = (win: Win) => routeOf(wins.filter((w) => w !== win && !w.hidden).at(-1))
  const patch = (win: Win, p: Partial<Win>) => setWins((prev) => prev.map((w) => (w.app === win.app ? { ...w, ...p } : w)))

  // DOM 순서는 고정해서 창을 앞으로 가져와도 스크롤 위치가 유지되게 합니다.
  const stable = [...wins].sort((a, b) => APPS.indexOf(a.app) - APPS.indexOf(b.app))

  return (
    <main className="desktop">
      <Wallpaper />
      <h1 className="sr-only">{content.profile.name}의 포트폴리오</h1>
      <div className="menubar">
        <div className="brand">
          <Sparkle />
          <strong>{content.profile.name}</strong>
        </div>
        <button type="button" onClick={onShutDown}>
          맥북 닫기
        </button>
        <Clock />
      </div>

      {!active && (
        <div className="welcome">
          <p>{content.profile.intro}</p>
          <div className="actions">
            <a className="btn solid" href="#projects">
              프로젝트 보기
            </a>
            <a className="btn" href="#about">
              소개 읽기
            </a>
          </div>
        </div>
      )}

      {stable.map((w) => (
        <Window
          key={w.app.id}
          win={w}
          z={10 + wins.indexOf(w)}
          active={w.app.id === active}
          onChange={(p) => patch(w, p)}
          onFront={() => go(routeOf(w))}
          onClose={() => {
            setWins((prev) => prev.filter((p) => p.app !== w.app))
            go(nextAfter(w))
          }}
          onHide={() => {
            patch(w, { hidden: true })
            go(nextAfter(w))
          }}
        />
      ))}

      <nav className="dock" aria-label="앱">
        {APPS.map((a) => {
          const win = wins.find((w) => w.app === a)
          return (
            <a key={a.id} href={`#${routeOf(win) || a.id}`} className={win ? 'running' : undefined} aria-current={active === a.id ? 'page' : undefined}>
              <PixelIcon name={a.id} />
              <span>{a.label}</span>
            </a>
          )
        })}
        <a href="#resume" className="paper">
          <PixelIcon name="resume" />
          <span>이력서</span>
        </a>
      </nav>
    </main>
  )
}
