/**
 * macOS처럼 내용 위에 겹쳐 뜨는 스크롤 막대입니다.
 * 스크롤할 때와 오른쪽 가장자리에 커서를 댔을 때만 나타나고, 끌어서 옮길 수 있습니다.
 * 막대 하나를 모든 스크롤 영역이 함께 쓰므로 영역마다 따로 붙일 것이 없습니다.
 * 기본 스크롤바는 styles.css에서 숨기며, 터치 기기는 원래 이런 방식이라 그대로 둡니다.
 */
const EDGE = 14
const GAP = 4

const thumb = document.createElement('div')
thumb.className = 'scroll-thumb'
thumb.setAttribute('aria-hidden', 'true')
// 팝오버로 띄워야 Spotlight 같은 대화상자보다도 위에 그려집니다.
thumb.popover = 'manual'

let el: Element | null = null
let hideAt = 0
let raf = 0
let drag: { y: number; top: number } | null = null

const isRoot = (target: Element) => target === document.scrollingElement
const canScroll = (target: Element) =>
  target.scrollHeight - target.clientHeight > 1 && (isRoot(target) || /auto|scroll/.test(getComputedStyle(target).overflowY))

/** 보이는 영역과 막대의 길이, 위치 */
const measure = (target: Element) => {
  const box = isRoot(target) ? new DOMRect(0, 0, innerWidth, innerHeight) : target.getBoundingClientRect()
  // 제목 막대 밑으로 들어간 옆 막대는 scroll-padding-top만큼 내려서 시작합니다.
  const start = box.top + GAP + (parseFloat(getComputedStyle(target).scrollPaddingTop) || 0)
  const track = box.bottom - GAP - start
  const size = Math.max(32, (track * target.clientHeight) / target.scrollHeight)
  const range = target.scrollHeight - target.clientHeight
  return { right: box.right, start, size, range, travel: track - size, top: start + (track - size) * Math.min(1, Math.max(0, target.scrollTop / range)) }
}

const stop = () => {
  cancelAnimationFrame(raf)
  raf = 0
  el = null
  thumb.classList.remove('on')
}

// 보이는 동안에는 창을 옮기거나 크기를 바꿔도 따라갑니다.
const follow = () => {
  if (!el?.isConnected || !canScroll(el)) return stop()
  if (performance.now() > hideAt && !drag && !thumb.matches(':hover')) return stop()
  const { right, top, size } = measure(el)
  // 앞에 있는 다른 창에 가려진 자리에는 그리지 않습니다.
  const behind = !drag && !el.contains(document.elementFromPoint(right - EDGE - 4, top + size / 2))
  thumb.classList.toggle('on', !behind)
  thumb.style.height = `${size}px`
  thumb.style.transform = `translate(${right - EDGE}px, ${top}px)`
  raf = requestAnimationFrame(follow)
}

const show = (target: Element, ms = 900) => {
  if (drag || !canScroll(target)) return
  if (el !== target) {
    el = target
    // 다시 띄워서 나중에 열린 대화상자보다 위로 올립니다.
    if (thumb.matches(':popover-open')) thumb.hidePopover()
    thumb.showPopover()
  }
  hideAt = performance.now() + ms
  if (!raf) follow()
}

/** 창이 열릴 때 잠깐 보여 주어 아래에 내용이 더 있음을 알립니다. */
export const flashScrollbar = (root: Element) => {
  const target = [...root.querySelectorAll('.pane, .content')].find(canScroll)
  if (target && thumb.isConnected) show(target, 1400)
}

export const installScrollbar = () => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || !('showPopover' in thumb)) return
  document.documentElement.classList.add('overlay-scroll')
  document.body.append(thumb)

  document.addEventListener(
    'scroll',
    (e) => {
      const target = e.target === document ? document.scrollingElement : (e.target as Element)
      if (target) show(target)
    },
    { capture: true, passive: true },
  )
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || e.buttons) return
      for (let node = e.target as Element | null; node; node = node.parentElement) {
        if (node === thumb) return
        const right = isRoot(node) ? innerWidth : node.getBoundingClientRect().right
        if (right - e.clientX <= EDGE && canScroll(node)) return show(node)
      }
    },
    { passive: true },
  )

  thumb.addEventListener('pointerdown', (e) => {
    if (!el || e.button !== 0) return
    e.preventDefault()
    drag = { y: e.clientY, top: el.scrollTop }
    thumb.setPointerCapture(e.pointerId)
    thumb.classList.add('drag')
  })
  thumb.addEventListener('pointermove', (e) => {
    if (!drag || !el) return
    const { range, travel } = measure(el)
    if (travel > 0) el.scrollTop = drag.top + ((e.clientY - drag.y) / travel) * range
  })
  const end = () => {
    drag = null
    hideAt = performance.now() + 900
    thumb.classList.remove('drag')
  }
  thumb.addEventListener('pointerup', end)
  thumb.addEventListener('pointercancel', end)
  // 막대 위에서 휠을 굴려도 원래 영역이 움직이게 합니다.
  thumb.addEventListener('wheel', (e) => el?.scrollBy(0, e.deltaMode ? e.deltaY * 32 : e.deltaY), { passive: true })
}
