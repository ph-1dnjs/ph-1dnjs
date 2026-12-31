import { useCallback, useEffect, useRef, useState } from 'react'
import { content } from './content.ts'
import type { Scene3D } from './macbook3d.ts'
import wallpaper from './wallpaper.jpg'

export const MacBook = ({ onOpened }: { onOpened: () => void }) => {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<Scene3D | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'opening' | 'failed'>('loading')
  const { name, role, intro } = content.profile

  const start = useCallback(() => {
    // 3D를 쓸 수 없거나 움직임을 줄인 환경에서는 바로 데스크톱으로 갑니다.
    if (!scene.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return onOpened()
    setState('opening')
    scene.current.open(onOpened)
  }, [onOpened])

  useEffect(() => {
    let alive = true
    import('./macbook3d.ts')
      .then((m) => (alive ? m.createMacBook(host.current!, wallpaper, name, start) : null))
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
  }, [name, start])

  return (
    <main className={`intro ${state}`}>
      <div className="intro-text">
        <h1>{name}의 맥북</h1>
        <p>
          {role}. {intro}
        </p>
        <div className="actions">
          <button type="button" className="btn solid" onClick={start} disabled={state === 'opening'}>
            맥북 열기
          </button>
          <a className="btn" href="#resume">
            이력서로 바로 보기
          </a>
        </div>
      </div>
      <div className="model" ref={host} />
      {state === 'failed' && <p className="fallback">이 브라우저에서는 3D 모형을 표시할 수 없습니다. 맥북 열기를 누르면 바로 시작합니다.</p>}
    </main>
  )
}
