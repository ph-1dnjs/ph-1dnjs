import { type ComponentType, type CSSProperties, type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { About, Career, Contact, Notes, Projects, Skills } from './apps.tsx'
import { content } from './content.ts'
import { glass } from './glass.ts'
import { Apple, AppIcon, Avatar, Battery, Chevron, Folder, type IconName, PdfFile, SearchGlyph, Wifi } from './icons.tsx'
import { go } from './route.ts'
import { flashScrollbar } from './scrollbar.ts'
import { isTodo } from './types.ts'

type AppDef = {
  id: IconName
  /** 독과 메뉴에 쓰는 이름 */
  label: string
  /** 흉내 낸 macOS 앱 이름 */
  mac: string
  w: number
  h: number
  /** 옆 막대 너비. 0이면 옆 막대가 없는 창 */
  side: number
  View: ComponentType<{ sub: string }>
}

const APPS: AppDef[] = [
  { id: 'projects', label: '프로젝트', mac: 'Finder', w: 1040, h: 660, side: 210, View: Projects, show: content.projects.length > 0 },
  { id: 'about', label: '소개', mac: '이 Mac에 관하여', w: 420, h: 610, side: 0, View: About, show: true },
  { id: 'career', label: '경력', mac: '캘린더', w: 820, h: 640, side: 0, View: Career, show: content.jobs.length > 0 },
  { id: 'skills', label: '기술', mac: '시스템 설정', w: 780, h: 560, side: 230, View: Skills, show: content.skills.length > 0 },
  { id: 'notes', label: '일하는 방식', mac: '메모', w: 780, h: 520, side: 240, View: Notes, show: content.principles.length > 0 },
  { id: 'contact', label: '연락', mac: 'Mail', w: 620, h: 470, side: 0, View: Contact, show: true },
]
  .filter((a) => a.show)
  .map(({ show: _, ...a }) => a as AppDef)

const projectName = (id: string) => {
  const name = content.projects.find((p) => p.id === id)?.name
  return name && (isTodo(name) ? name.todo : name)
}

type Win = { app: AppDef; sub: string; x: number; y: number; max: boolean; hidden: boolean }

const parse = (route: string) => {
  const [id, ...rest] = route.split('-')
  return { app: APPS.find((a) => a.id === id), sub: rest.join('-') }
}

const BAR = 30
const DOCK = 92

const place = (app: AppDef, n: number): Win => {
  // 메뉴 막대와 독 사이에 창 전체가 들어오게 합니다.
  const area = { w: innerWidth, h: innerHeight - BAR - DOCK }
  const w = Math.min(app.w, area.w - 24)
  const h = Math.min(app.h, area.h - 16)
  const offset = (n % 5) * 28 - 28
  return {
    app,
    sub: '',
    x: Math.max(12, Math.min(area.w - w - 12, (area.w - w) / 2 + offset)),
    y: BAR + Math.max(8, Math.min(area.h - h - 8, (area.h - h) / 2 + offset)),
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
  const date = now.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' })
  const time = now.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })
  return (
    <time>
      <span>{date} </span>
      {time}
    </time>
  )
}

// 글자가 적은 표면은 맑게, 많은 표면은 조금 더 흐리게 둡니다.
const panelGlass = (el: HTMLElement | null) => (el ? glass(el, { blur: 9 }) : undefined)

type Item = { label: string; key?: string; run: () => void; disabled?: boolean } | '-'
const Menu = ({ label, items, className }: { label: ReactNode; items: Item[]; className?: string }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const away = (e: Event) => !ref.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
    }
  }, [open])
  return (
    <div
      className="menu"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return
        e.stopPropagation()
        setOpen(false)
        ref.current?.querySelector('button')?.focus()
      }}
    >
      <button type="button" className={className} aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
      </button>
      {open && (
        <ul ref={panelGlass}>
          {items.map((item, i) =>
            item === '-' ? (
              <li key={i} className="sep" />
            ) : (
              <li key={i}>
                <button
                  type="button"
                  disabled={item.disabled}
                  onClick={() => {
                    setOpen(false)
                    item.run()
                  }}
                >
                  {item.label}
                  {item.key && <kbd>{item.key}</kbd>}
                </button>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  )
}

const TARGETS = [
  ...APPS.map((a) => ({ route: a.id as string, label: a.label, hint: a.mac, icon: <AppIcon name={a.id} /> })),
  ...content.projects.map((p) => ({ route: `projects-${p.id}`, label: projectName(p.id)!, hint: '프로젝트', icon: <Folder /> })),
  { route: 'resume', label: '이력서', hint: 'PDF 문서', icon: <PdfFile /> },
]

const Spotlight = ({ onClose }: { onClose: () => void }) => {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    const clear = glass(el, { blur: 16, bezel: 26, strength: 70 })
    return () => {
      clear()
      el.close()
    }
  }, [])
  const q = query.trim().toLowerCase()
  const found = TARGETS.filter((t) => `${t.label} ${t.hint} ${t.route}`.toLowerCase().includes(q))
  const pick = (route: string) => {
    onClose()
    go(route)
  }
  return (
    <dialog
      ref={ref}
      className="spotlight"
      aria-label="Spotlight 검색"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
        if (step && found.length) {
          e.preventDefault()
          setIndex((index + step + found.length) % found.length)
        } else if (e.key === 'Enter' && !e.nativeEvent.isComposing && found[index]) {
          e.preventDefault()
          pick(found[index].route)
        }
      }}
    >
      <label>
        <SearchGlyph size={24} />
        <input
          id="spotlight-query"
          autoFocus
          autoComplete="off"
          aria-label="검색어"
          placeholder="Spotlight 검색"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIndex(0)
          }}
        />
      </label>
      <ul>
        {found.map((t, i) => (
          <li key={t.route}>
            <button type="button" className={i === index ? 'on' : undefined} onClick={() => pick(t.route)}>
              {t.icon}
              {t.label}
              <small>{t.hint}</small>
            </button>
          </li>
        ))}
        {!found.length && <li className="none">결과가 없습니다. 프로젝트 이름이나 “경력”을 입력해 보세요.</li>}
      </ul>
    </dialog>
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
  useEffect(() => {
    if (active && ref.current) flashScrollbar(ref.current)
  }, [active, sub])

  // 옆 막대가 있는 창과 소개 창만 배경이 비칩니다.
  const clear = app.side > 0 || app.id === 'about'
  useEffect(() => (clear ? glass(ref.current!, { blur: 26, bezel: 26, strength: 80 }) : undefined), [clear])

  const down = (e: PointerEvent) => {
    if (max || (e.target as Element).closest('button, a')) return
    grab.current = { dx: e.clientX - x, dy: e.clientY - y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (!grab.current) return
    onChange({
      x: Math.min(innerWidth - 120, Math.max(120 - app.w, e.clientX - grab.current.dx)),
      y: Math.min(innerHeight - 80, Math.max(BAR, e.clientY - grab.current.dy)),
    })
  }
  const up = () => {
    grab.current = null
  }

  return (
    <section
      ref={ref}
      className={`window ${app.id}${app.side ? ' has-side' : ''}${max ? ' max' : ''}${active ? ' active' : ''}`}
      style={{ left: x, top: y, width: app.w, height: app.h, zIndex: z, '--side': `${app.side}px` } as CSSProperties}
      hidden={hidden}
      role="dialog"
      aria-label={app.label}
      tabIndex={-1}
      onPointerDown={active ? undefined : onFront}
    >
      <header onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={() => onChange({ max: !max })}>
        <div className="lights">
          <button type="button" aria-label="닫기" onClick={onClose}>
            <svg viewBox="0 0 12 12">
              <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
            </svg>
          </button>
          <button type="button" aria-label="최소화" onClick={onHide}>
            <svg viewBox="0 0 12 12">
              <path d="M2.8 6h6.4" />
            </svg>
          </button>
          <button type="button" aria-label={max ? '원래 크기로' : '최대화'} onClick={() => onChange({ max: !max })}>
            <svg viewBox="0 0 12 12">
              <path d="M3.4 6.6V8.6H5.4M8.6 5.4V3.4H6.6" />
            </svg>
          </button>
        </div>
        <div className="title">
          {app.id === 'projects' && (
            <a href="#projects" className="back" aria-label="모든 프로젝트로" aria-disabled={!sub}>
              <Chevron />
            </a>
          )}
          <strong>{(app.id === 'projects' && projectName(sub)) || app.label}</strong>
        </div>
      </header>
      <div className="content">
        <app.View sub={sub} />
      </div>
    </section>
  )
}

const Dock = ({ items }: { items: { route: string; id: IconName; label: string; running: boolean; active: boolean }[] }) => {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => glass(ref.current!, { blur: 2.5, bezel: 24, strength: 64 }), [])
  // 커서와 가까운 아이콘일수록 커집니다.
  const magnify = (x: number | null) => {
    for (const el of ref.current!.querySelectorAll('a')) {
      const box = el.getBoundingClientRect()
      const near = x === null ? 0 : Math.max(0, 1 - Math.abs(x - (box.left + box.width / 2)) / 130)
      el.style.setProperty('--grow', String(near * near * (3 - 2 * near)))
    }
  }
  return (
    <nav className="dock" aria-label="Dock" ref={ref} onPointerMove={(e) => e.pointerType === 'mouse' && magnify(e.clientX)} onPointerLeave={() => magnify(null)}>
      {items.map((a) => (
        <a key={a.id} href={`#${a.route}`} className={`${a.running ? 'running ' : ''}${a.id}`} aria-current={a.active ? 'page' : undefined}>
          <AppIcon name={a.id} />
          <span>{a.label}</span>
        </a>
      ))}
    </nav>
  )
}

export const Desktop = ({ route, onShutDown }: { route: string; onShutDown: () => void }) => {
  // 배열 순서가 곧 앞뒤 순서입니다. 마지막 창이 맨 앞.
  const [wins, setWins] = useState<Win[]>([])
  const [search, setSearch] = useState(false)
  const [notice, setNotice] = useState(route === '')
  const current = parse(route).app
  const active = current?.id

  // 주소가 바뀌면 그 창을 열거나 맨 앞으로 가져옵니다. 뒤로 가기도 이 길을 탑니다.
  useEffect(() => {
    const { app, sub } = parse(route)
    if (app) setNotice(false)
    setWins((prev) => {
      if (!app) return prev.map((w) => ({ ...w, hidden: true }))
      const found = prev.find((w) => w.app === app)
      return [...prev.filter((w) => w.app !== app), { ...(found ?? place(app, prev.length)), sub, hidden: false }]
    })
  }, [route])

  const routeOf = (w?: Win) => (w ? w.app.id + (w.sub ? `-${w.sub}` : '') : '')
  const nextAfter = (win: Win) => routeOf(wins.filter((w) => w !== win && !w.hidden).at(-1))
  const patch = (win: Win, p: Partial<Win>) => setWins((prev) => prev.map((w) => (w.app === win.app ? { ...w, ...p } : w)))
  const close = (win: Win) => {
    setWins((prev) => prev.filter((p) => p.app !== win.app))
    go(nextAfter(win))
  }
  const hide = (win: Win) => {
    patch(win, { hidden: true })
    go(nextAfter(win))
  }
  const front = wins.find((w) => w.app.id === active)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch(!search)
      } else if (e.key === 'Escape' && !e.isComposing && !search && front) close(front)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // DOM 순서는 고정해서 창을 앞으로 가져와도 스크롤 위치가 유지되게 합니다.
  const stable = [...wins].sort((a, b) => APPS.indexOf(a.app) - APPS.indexOf(b.app))

  return (
    <main className="desktop">
      <h1 className="sr-only">{content.profile.name}의 포트폴리오</h1>
      <div className="menubar">
        <Menu
          className="apple"
          label={
            <>
              <Apple />
              <span className="sr-only">Apple 메뉴</span>
            </>
          }
          items={[
            { label: '이 Mac에 관하여', run: () => go('about') },
            '-',
            { label: '시스템 설정…', run: () => go('skills'), disabled: !content.skills.length },
            { label: '이력서 열기', run: () => go('resume') },
            '-',
            { label: '맥북 닫기', run: onShutDown },
          ]}
        />
        <strong className="app-name">{current && current.id !== 'about' ? current.mac : 'Finder'}</strong>
        <Menu label="이동" items={APPS.map((a) => ({ label: a.label, run: () => go(a.id) }))} />
        <Menu
          label="윈도우"
          items={[
            { label: '최소화', disabled: !front, run: () => front && hide(front) },
            { label: front?.max ? '원래 크기로' : '확대/축소', disabled: !front, run: () => front && patch(front, { max: !front.max }) },
            { label: '닫기', key: 'esc', disabled: !front, run: () => front && close(front) },
            '-',
            {
              label: '모두 닫기',
              disabled: !wins.length,
              run: () => {
                setWins([])
                go('')
              },
            },
          ]}
        />
        <div className="status">
          <Battery />
          <Wifi />
          <button type="button" aria-label="Spotlight 검색 (Ctrl 또는 ⌘ + K)" onClick={() => setSearch(true)}>
            <SearchGlyph />
          </button>
          <Clock />
        </div>
      </div>

      <nav className="icons" aria-label="데스크탑">
        {content.projects.map((p) => (
          <a key={p.id} href={`#projects-${p.id}`}>
            <Folder />
            <span>{projectName(p.id)}</span>
          </a>
        ))}
        <a href="#resume">
          <PdfFile />
          <span>이력서.pdf</span>
        </a>
      </nav>

      {notice && (
        <div className="notice" ref={panelGlass}>
          <a href="#about">
            <Avatar />
            <span>
              <strong>{content.profile.name}</strong>
              반갑습니다. 저를 소개하는 창부터 열어 보세요.
            </span>
          </a>
          <button type="button" aria-label="알림 닫기" onClick={() => setNotice(false)}>
            ×
          </button>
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
          onClose={() => close(w)}
          onHide={() => hide(w)}
        />
      ))}

      <Dock
        items={[
          ...APPS.map((a) => {
            const win = wins.find((w) => w.app === a)
            return { route: routeOf(win) || a.id, id: a.id, label: a.label, running: !!win, active: active === a.id }
          }),
          { route: 'resume', id: 'resume', label: '이력서', running: false, active: false },
        ]}
      />
      {search && <Spotlight onClose={() => setSearch(false)} />}
    </main>
  )
}
