import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react'
import { content } from './content.ts'
import { BackArrow } from './icons.tsx'
import { go } from './route.ts'
import type { Scene3D, Target } from './scene3d.ts'
import wallpaper from './wallpaper.jpg'

const NAMES: Record<Target, { hold: string; open: string }> = {
  mac: { hold: '맥북 들어 올리기', open: '맥북 열기' },
  paper: { hold: '이력서 들어 올리기', open: '이력서 열기' },
}
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-22, 0], ArrowRight: [22, 0], ArrowUp: [0, -22], ArrowDown: [0, 22] }

/** 첫 화면: 테이블 위의 맥북(데스크탑으로), 종이(이력서로), 명패 */
export const Intro = ({ onOpened }: { onOpened: () => void }) => {
  const host = useRef<HTMLDivElement>(null)
  const controls = useRef<HTMLDivElement>(null)
  const scene = useRef<Scene3D | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'opening' | 'failed'>('loading')
  const [held, setHeld] = useState<Target | null>(null)
  const { name, nameplate = `개발자 ${name}` } = content.profile

  const open = useCallback(
    (target: Target) => {
      const done = target === 'mac' ? onOpened : () => go('resume')
      // 3D를 쓸 수 없거나 움직임을 줄인 환경에서는 바로 이동합니다.
      if (!scene.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return done()
      setState('opening')
      scene.current.open(target, done)
    },
    [onOpened],
  )

  useEffect(() => {
    let alive = true
    import('./scene3d.ts')
      .then((m) => (alive ? m.createScene({ host: host.current!, wallpaper, name, nameplate, onHold: setHeld, onOpen: open }) : null))
      .then((s) => {
        if (!s) return
        if (!alive) return s.dispose()
        scene.current = s
        setState('ready')
      })
      .catch(() => alive && setState('failed'))
    return () => {
      alive = false
      scene.current?.dispose()
      scene.current = null
    }
  }, [name, nameplate, open])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') scene.current?.release()
    const arrow = ARROWS[e.key]
    if (!arrow || !held) return
    e.preventDefault()
    scene.current?.rotate(...arrow)
  }
  const putDown = () => {
    // 누른 버튼이 사라지므로 초점을 들고 있던 오브제의 버튼으로 돌려놓습니다.
    controls.current?.querySelectorAll('button')[held === 'mac' ? 0 : 1].focus()
    scene.current?.release()
  }
  // 화면에는 보이지 않지만 키보드와 화면 낭독기로도 같은 조작을 할 수 있게 하는 버튼입니다.
  const control = (target: Target) => (
    <button
      type="button"
      onClick={() => (scene.current ? scene.current.press(target) : open(target))}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && scene.current?.focus(target)}
      onBlur={() => scene.current?.focus(null)}
    >
      {held === target || state === 'failed' ? NAMES[target].open : NAMES[target].hold}
    </button>
  )
  return (
    <main className={`intro ${state}`} onKeyDown={onKeyDown}>
      <h1 className="sr-only">{nameplate}의 포트폴리오</h1>
      <div className="model" ref={host} />
      <div className={state === 'failed' ? 'fallback' : 'sr-only'} ref={controls}>
        {control('mac')}
        {control('paper')}
      </div>
      {held && state === 'ready' && (
        <button type="button" className="put-down" aria-label="책상으로 돌아가기" onClick={putDown}>
          <BackArrow />
        </button>
      )}
    </main>
  )
}
