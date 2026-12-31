import { useCallback, useEffect, useRef, useState } from 'react'
import { content } from './content.ts'
import { go } from './route.ts'
import type { Scene3D, Target } from './scene3d.ts'
import wallpaper from './wallpaper.jpg'

/** 첫 화면: 테이블 위의 맥북(데스크탑으로)과 종이(이력서로) */
export const Intro = ({ onOpened }: { onOpened: () => void }) => {
  const host = useRef<HTMLDivElement>(null)
  const mac = useRef<HTMLButtonElement>(null)
  const paper = useRef<HTMLButtonElement>(null)
  const scene = useRef<Scene3D | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'opening' | 'failed'>('loading')
  const { name } = content.profile

  const pick = useCallback(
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
      .then((m) =>
        alive ? m.createScene({ host: host.current!, wallpaper, name, labels: { mac: mac.current!, paper: paper.current! }, onPick: pick }) : null,
      )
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
  }, [name, pick])

  const control = (target: Target) => ({
    type: 'button' as const,
    className: 'tag',
    onClick: () => pick(target),
    onFocus: () => scene.current?.focus(target),
    onBlur: () => scene.current?.focus(null),
  })
  return (
    <main className={`intro ${state}`}>
      <h1 className="sr-only">{name}의 포트폴리오</h1>
      <div className="model" ref={host} />
      {/* 이름표이면서, 키보드와 화면 낭독기를 위한 실제 버튼입니다. */}
      <button ref={mac} {...control('mac')}>
        맥북 열기
      </button>
      <button ref={paper} {...control('paper')}>
        이력서 보기
      </button>
    </main>
  )
}
