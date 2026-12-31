/**
 * 리퀴드 글라스의 굴절입니다. 유리 가장자리의 둥근 경사면에서 뒤 배경이 휘어 보이게 합니다.
 *
 * 경사면의 방향과 세기를 색(R: 가로, G: 세로)으로 담은 변위 지도를 만들어 backdrop-filter에 겁니다.
 * 지도는 네 모서리와 네 변 조각으로 나누어, 크기가 바뀌면 다시 그리지 않고 위치만 옮깁니다.
 * backdrop-filter에 SVG 필터를 쓸 수 있는 Chromium 계열(Chrome, Edge 등)에서만 켜지고,
 * 다른 브라우저는 styles.css의 흐림, 색조, 테두리만으로 유리를 그립니다.
 */
const NS = 'http://www.w3.org/2000/svg'
type Brands = { userAgentData?: { brands: { brand: string }[] } }
const supported =
  !!(navigator as Brands).userAgentData?.brands.some((b) => b.brand === 'Chromium') && !matchMedia('(prefers-reduced-transparency: reduce)').matches

const node = (name: string, attrs: Record<string, string | number>, parent: Element) => {
  const el = document.createElementNS(NS, name)
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value))
  parent.append(el)
  return el
}

/** 경사면에서 배경을 안쪽으로 끌어오는 정도. 볼록한 유리라 테두리에 가까울수록 급격히 커집니다. */
const bend = (depth: number) => 1 - Math.sqrt(1 - (1 - Math.min(1, Math.max(0, depth))) ** 2)

const draw = (w: number, h: number, at: (x: number, y: number) => [number, number]) => {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')!
  const image = c.createImageData(w, h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) image.data.set([...at(x + 0.5, y + 0.5).map((v) => 128 + v * 127), 128, 255], (y * w + x) * 4)
  c.putImageData(image, 0, 0)
  return canvas.toDataURL()
}

type Tiles = { size: number; corners: string[]; edges: string[] }
const cache = new Map<string, Tiles>()
const tiles = (radius: number, bezel: number): Tiles => {
  const key = `${radius}/${bezel}`
  const saved = cache.get(key)
  if (saved) return saved
  const size = Math.max(radius, bezel)
  const corner = (sx: number, sy: number) =>
    draw(size, size, (px, py) => {
      const x = sx > 0 ? px : size - px
      const y = sy > 0 ? py : size - py
      const dx = radius - x
      const dy = radius - y
      if (dx > 0 && dy > 0) {
        const r = Math.hypot(dx, dy) || 1
        const m = bend((radius - r) / bezel)
        return [(dx / r) * m * sx, (dy / r) * m * sy]
      }
      return x < y ? [bend(x / bezel) * sx, 0] : [0, bend(y / bezel) * sy]
    })
  const made = {
    size,
    corners: [corner(1, 1), corner(-1, 1), corner(1, -1), corner(-1, -1)],
    edges: [
      draw(1, size, (_, y) => [0, bend(y / bezel)]),
      draw(1, size, (_, y) => [0, -bend((size - y) / bezel)]),
      draw(size, 1, (x) => [bend(x / bezel), 0]),
      draw(size, 1, (x) => [-bend((size - x) / bezel), 0]),
    ],
  }
  cache.set(key, made)
  return made
}

let defs: Element | null = null
let count = 0

/**
 * 요소에 굴절 필터를 만들어 `--refract`에 넣습니다. 돌려받은 함수로 정리합니다.
 * @param blur 배경을 흐리는 정도(px). 글자가 많은 표면일수록 크게 둡니다.
 */
export const glass = (el: HTMLElement, { blur, bezel = 22, strength = 56 }: { blur: number; bezel?: number; strength?: number }) => {
  if (!supported) return () => {}
  if (!defs) {
    defs = document.createElementNS(NS, 'svg')
    defs.setAttribute('aria-hidden', 'true')
    defs.setAttribute('style', 'position:fixed;width:0;height:0')
    document.body.append(defs)
  }
  const id = `glass-${++count}`
  const filter = node('filter', { id, x: 0, y: 0, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }, defs)
  node('feFlood', { 'flood-color': 'rgb(128,128,128)', result: 'flat' }, filter)
  const images = Array.from({ length: 8 }, (_, i) => node('feImage', { preserveAspectRatio: 'none', result: `t${i}` }, filter))
  const merge = node('feMerge', { result: 'map' }, filter)
  for (const source of ['flat', ...images.map((_, i) => `t${i}`)]) node('feMergeNode', { in: source }, merge)
  node('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: strength, xChannelSelector: 'R', yChannelSelector: 'G' }, filter)

  let shape = ''
  const layout = () => {
    const w = el.offsetWidth
    const h = el.offsetHeight
    if (!w || !h) return
    const half = Math.floor(Math.min(w, h) / 2)
    const radius = Math.min(half, Math.round(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0))
    const map = tiles(radius, Math.min(bezel, half))
    const s = map.size
    const urls = [...map.edges, ...map.corners]
    if (shape !== urls[4]) {
      shape = urls[4]
      images.forEach((image, i) => image.setAttribute('href', urls[i]))
    }
    const boxes = [
      [0, 0, w, s],
      [0, h - s, w, s],
      [0, s - 1, s, h - 2 * s + 2],
      [w - s, s - 1, s, h - 2 * s + 2],
      [0, 0, s, s],
      [w - s, 0, s, s],
      [0, h - s, s, s],
      [w - s, h - s, s, s],
    ]
    for (const [i, box] of boxes.entries()) ['x', 'y', 'width', 'height'].forEach((name, k) => images[i].setAttribute(name, String(Math.max(0, box[k]))))
    filter.setAttribute('width', String(w))
    filter.setAttribute('height', String(h))
    el.style.setProperty('--refract', `blur(${blur}px) url(#${id}) saturate(1.5)`)
  }
  const observer = new ResizeObserver(layout)
  observer.observe(el, { box: 'border-box' })
  layout()
  return () => {
    observer.disconnect()
    filter.remove()
    el.style.removeProperty('--refract')
  }
}
