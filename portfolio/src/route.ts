import { useSyncExternalStore } from 'react'

const read = () => window.location.hash.slice(1)
const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

/** 지금 맨 앞에 있는 창. 예: '', 'about', 'projects-inuna', 'resume' */
export const useRoute = () => useSyncExternalStore(subscribe, read)
export const go = (route: string) => {
  if (read() !== route) window.location.hash = route
}
