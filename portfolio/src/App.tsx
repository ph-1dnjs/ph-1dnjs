import { useCallback, useState } from 'react'
import { Desktop } from './Desktop.tsx'
import { MacBook } from './MacBook.tsx'
import { Resume } from './Resume.tsx'
import { go, useRoute } from './route.ts'

export const App = () => {
  const route = useRoute()
  // 특정 창 주소로 바로 들어온 사람에게는 여는 장면을 건너뜁니다.
  const [opened, setOpened] = useState(route !== '')
  const open = useCallback(() => setOpened(true), [])

  if (route === 'resume') return <Resume onDesktop={open} />
  if (opened || route !== '')
    return (
      <Desktop
        route={route}
        onShutDown={() => {
          setOpened(false)
          go('')
        }}
      />
    )
  return <MacBook onOpened={open} />
}
