import { useEffect, useRef, useState } from 'react'
import { content } from './content.ts'
import { PixelText, Sparkle } from './pixel.tsx'
import { Wallpaper } from './Wallpaper.tsx'

const LID_MS = 1300
const ZOOM_MS = 800
const KEY_ROWS = [14, 14, 13, 12, 9]

export const MacBook = ({ onOpened }: { onOpened: () => void }) => {
  const [phase, setPhase] = useState<'closed' | 'open' | 'zoom'>('closed')
  const stage = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (phase === 'closed') return
    const timer = setTimeout(
      () => {
        if (phase === 'zoom') return onOpened()
        // 화면이 브라우저를 가득 채울 때까지 노트북 쪽으로 다가갑니다.
        const s = screen.current!.getBoundingClientRect()
        const box = stage.current!.getBoundingClientRect()
        const cx = s.left + s.width / 2
        const cy = s.top + s.height / 2
        const scale = Math.max(innerWidth / s.width, innerHeight / s.height) * 1.08
        stage.current!.style.transformOrigin = `${cx - box.left}px ${cy - box.top}px`
        stage.current!.style.transform = `translate(${innerWidth / 2 - cx}px, ${innerHeight / 2 - cy}px) scale(${scale})`
        setPhase('zoom')
      },
      phase === 'open' ? LID_MS : ZOOM_MS,
    )
    return () => clearTimeout(timer)
  }, [phase, onOpened])

  const start = () => {
    if (phase !== 'closed') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) onOpened()
    else setPhase('open')
  }

  const { name, role, intro } = content.profile
  return (
    <main className={`intro ${phase}`}>
      <div className="wall-name">
        <PixelText text="UNA" />
      </div>
      <div className="stage" ref={stage} onClick={start}>
        <div className="laptop" aria-hidden="true">
          <div className="deck">
            <div className="keys">
              {KEY_ROWS.map((n, i) => (
                <div key={i}>
                  {Array.from({ length: n }, (_, k) => (
                    <i key={k} className={i === 4 && k === 4 ? 'space' : undefined} />
                  ))}
                </div>
              ))}
            </div>
            <div className="trackpad" />
            <div className="deck-front" />
          </div>
          <div className="lid">
            <div className="lid-back">
              <Sparkle />
            </div>
            <div className="lid-front">
              <div className="screen" ref={screen}>
                <Wallpaper />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="intro-text">
        <h1>{name}의 맥북</h1>
        <p>
          {role}. {intro}
        </p>
        <div className="actions">
          <button type="button" className="btn solid" onClick={start} disabled={phase !== 'closed'}>
            맥북 열기
          </button>
          <a className="btn" href="#resume">
            이력서로 바로 보기
          </a>
        </div>
      </div>
    </main>
  )
}
