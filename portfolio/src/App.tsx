import { useCallback, useEffect, useRef, useState } from 'react'
import { Desktop } from './Desktop.tsx'
import { Intro } from './Intro.tsx'
import { Resume } from './Resume.tsx'
import { go, useRoute } from './route.ts'

export const App = () => {
  const route = useRoute()
  // 특정 창 주소로 바로 들어온 사람에게는 여는 장면을 건너뜁니다.
  const [opened, setOpened] = useState(false)
  const isResume = route === 'resume' || route === 'resume-en'
  if (!opened && route !== '' && !isResume) setOpened(true)
  const open = useCallback(() => setOpened(true), [])

  // 이력서에서 돌아갈 맥북 화면
  const last = useRef('')
  useEffect(() => {
    if (!isResume) last.current = route
  }, [route, isResume])

  if (isResume)
    return <Resume lang={route === 'resume-en' ? 'en' : 'ko'} fromMac={opened} onLeave={() => go(opened ? last.current : '')} />
  if (opened)
    return (
      <Desktop
        route={route}
        onShutDown={() => {
          setOpened(false)
          go('')
        }}
      />
    )
  return <Intro onOpened={open} />
}
