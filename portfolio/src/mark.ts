/* 호버한 오브제 옆에 뜨는 강조 표시. 끝이 둥근 직선 세 개가 바깥으로 퍼집니다. */
const NS = 'http://www.w3.org/2000/svg'

/** 직선의 기울기(도) */
const ANGLES = [-34, 0, 34]

/** 가운데 아래(50%, 62%)가 오브제에 닿는 자리이고, angle은 퍼지는 방향(0이면 위)입니다. */
export const createMark = (host: HTMLElement, angle: number) => {
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('class', 'mark')
  svg.setAttribute('viewBox', '0 0 120 120')
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = ANGLES.map((a) => `<g><path d="M60 52V26" transform="rotate(${a} 60 74)"/></g>`).join('')
  svg.style.rotate = `${angle}deg`
  host.append(svg)
  return {
    place: (x: number, y: number) => {
      svg.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`
    },
    show: (on: boolean) => svg.classList.toggle('on', on),
    remove: () => svg.remove(),
  }
}
