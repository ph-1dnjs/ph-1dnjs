/* 호버한 오브제 옆에 뜨는 손그림 강조 표시. 끝이 가는 붓 자국 세 개가 바깥으로 퍼집니다. */
const NS = 'http://www.w3.org/2000/svg'

/** [기울기(도), 시작 거리, 길이, 굵기] */
const STROKES = [
  [-36, 17, 43, 4.3],
  [-2, 19, 48, 4.7],
  [31, 17, 41, 4.1],
]
/** 조금씩 다르게 그린 그림 세 장을 번갈아 보여 주면 손으로 그린 선처럼 꿈틀거립니다. */
const FRAMES = 3

const stroke = ([angle, from, length, width]: number[], rand: () => number) => {
  const a = (angle * Math.PI) / 180
  const bow = (rand() - 0.5) * 3 + (angle < 0 ? 2 : -2)
  const steps = 8
  const side = (sign: number) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps
      // 가운데보다 조금 바깥이 가장 굵습니다.
      const half = width * Math.sin(Math.PI * t ** 0.85) ** 0.75 + 0.6
      const across = sign * half + bow * Math.sin(Math.PI * t) + (rand() - 0.5) * 1.1
      const along = from + length * t
      return [60 + Math.sin(a) * along + Math.cos(a) * across, 74 - Math.cos(a) * along + Math.sin(a) * across]
    })
  const points = [...side(-1), ...side(1).reverse()]
  const mid = (p: number[], q: number[]) => `${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`
  return `M${mid(points.at(-1)!, points[0])}${points.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, points[(i + 1) % points.length])}`).join('')}Z`
}

/** 화면 좌표에 붙일 수 있는 표시를 만듭니다. 가운데 아래(50%, 62%)가 오브제에 닿는 자리입니다. */
export const createSketch = (host: HTMLElement) => {
  let seed = 23
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('class', 'sketch')
  svg.setAttribute('viewBox', '0 0 120 120')
  svg.setAttribute('aria-hidden', 'true')
  for (const shape of STROKES) {
    const mark = document.createElementNS(NS, 'g')
    for (let f = 0; f < FRAMES; f++) {
      const path = document.createElementNS(NS, 'path')
      path.setAttribute('d', stroke(shape, rand))
      mark.append(path)
    }
    svg.append(mark)
  }
  host.append(svg)
  return {
    place: (x: number, y: number) => {
      svg.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`
    },
    show: (on: boolean) => svg.classList.toggle('on', on),
    remove: () => svg.remove(),
  }
}
