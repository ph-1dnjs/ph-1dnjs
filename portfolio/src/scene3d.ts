/*
 * 14인치 맥북 프로 비율(31.26 × 22.12cm)로 만든 3D 모델. 단위는 cm입니다.
 * 외부 모델 파일 없이 코드로 만들어서 내려받을 것이 없습니다.
 * 첫 화면은 개발 공간의 책상 위에 맥북, 이력서 종이, 명패가 놓인 장면입니다. 공간은 room.ts에 있습니다.
 * 오브제를 누르면 단색 배경 위로 떠올라 돌려 볼 수 있고, 떠 있을 때 다시 누르면 열립니다.
 */
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { content } from './content.ts'
import { APPLE_PATH } from './icons.tsx'
import { buildRoom } from './room.ts'
import { canvasTexture, flat, roundRect, slab } from './shapes.ts'
import { isTodo, type Text } from './types.ts'

const W = 31.26
const D = 22.12
const BODY = 1.1
const LID = 0.42
const SCREEN_W = 30.2
const SCREEN_H = 19.6
const SCREEN_Y = 1.45

type Key = [label: string, units: number, sub?: string]
const row = (s: string): Key[] => s.split(' ').map((c) => (c.length > 1 && c.length < 3 ? [c[1], 1, c[0]] : [c, 1]))
const ROWS: Key[][] = [
  [['esc', 1.5], ...Array.from({ length: 12 }, (_, i): Key => [`F${i + 1}`, 1]), ['', 1]],
  [...row('~` !1 @2 #3 $4 %5 ^6 &7 *8 (9 )0 _- +='), ['delete', 1.5]],
  [['tab', 1.5], ...row('Q W E R T Y U I O P {[ }] |\\')],
  [['한/A', 1.75], ...row('A S D F G H J K L :; "\''), ['return', 1.75]],
  [['shift', 2.25], ...row('Z X C V B N M <, >. ?/'), ['shift', 2.25]],
  [['fn', 1], ['control', 1], ['option', 1], ['command', 1.25], ['', 5], ['command', 1.25], ['option', 1]],
]
const PITCH = 1.9
const ROW_H = 1.86
const GAP = 0.24
const KB_W = 14.5 * PITCH
const KB_H = 6 * ROW_H

const buildKeyboard = (y: number, envMap: THREE.Texture) => {
  const group = new THREE.Group()
  const well = new THREE.Mesh(flat(roundRect(KB_W + 0.2, KB_H + 0.2, 0.5)), new THREE.MeshStandardMaterial({ color: '#0a0a0b', roughness: 0.9 }))
  well.rotation.x = -Math.PI / 2
  group.add(well)

  const keyMat = new THREE.MeshStandardMaterial({ color: '#141416', roughness: 0.7, envMap, envMapIntensity: 0.35 })
  const cache = new Map<string, THREE.BufferGeometry>()
  const addKey = (left: number, top: number, w: number, h: number) => {
    const id = `${w.toFixed(2)}:${h.toFixed(2)}`
    if (!cache.has(id)) cache.set(id, slab(w, h, 0.2, 0.14, 0.035))
    const key = new THREE.Mesh(cache.get(id), keyMat)
    key.rotation.x = -Math.PI / 2
    key.position.set(-KB_W / 2 + left + w / 2 + GAP / 2, 0, -KB_H / 2 + top + h / 2 + GAP / 2)
    group.add(key)
  }

  const S = 74
  const labels = canvasTexture(KB_W * S, KB_H * S, (c) => {
    c.fillStyle = '#e9e9ec'
    c.textBaseline = 'middle'
    const text = (s: string, x: number, yy: number, size: number, align: CanvasTextAlign = 'center') => {
      c.font = `500 ${size * S}px "Pretendard Variable", "Helvetica Neue", sans-serif`
      c.textAlign = align
      c.fillText(s, x * S, yy * S)
    }
    ROWS.forEach((keys, r) => {
      let left = 0
      const top = r * ROW_H
      keys.forEach(([label, units, sub], i) => {
        const w = units * PITCH
        addKey(left, top, w - GAP, ROW_H - GAP)
        const mid = left + w / 2
        const cy = top + ROW_H / 2
        if (sub) {
          text(sub, mid, cy - 0.36, 0.46)
          text(label, mid, cy + 0.36, 0.46)
        } else if (label.length > 1 && !label.startsWith('F')) {
          const right = i > keys.length / 2 && r < 5
          text(label, right ? left + w - 0.38 : left + 0.38, top + ROW_H - 0.52, 0.34, right ? 'right' : 'left')
        } else text(label, mid, cy, r === 0 ? 0.4 : 0.62)
        left += w
      })
    })
    // 방향키는 위아래만 반으로 나뉩니다.
    const half = (ROW_H - GAP) / 2 - 0.03
    const top = 5 * ROW_H
    const x = 11.5 * PITCH
    const arrow = (n: number, t: number, s: string) => {
      addKey(x + n * PITCH, top + t, PITCH - GAP, half)
      text(s, x + (n + 0.5) * PITCH, top + t + ROW_H / 4 + 0.06, 0.36)
    }
    arrow(0, half + 0.06, '◀')
    arrow(1, 0, '▲')
    arrow(1, half + 0.06, '▼')
    arrow(2, half + 0.06, '▶')
  })
  const top = new THREE.Mesh(new THREE.PlaneGeometry(KB_W, KB_H), new THREE.MeshBasicMaterial({ map: labels, transparent: true, toneMapped: false }))
  top.rotation.x = -Math.PI / 2
  top.position.y = 0.15
  group.add(top)

  const touchId = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.56, 40), new THREE.MeshStandardMaterial({ color: '#4a4a4e', roughness: 0.4 }))
  touchId.rotation.x = -Math.PI / 2
  touchId.position.set(KB_W / 2 - PITCH / 2, 0.16, -KB_H / 2 + ROW_H / 2)
  group.add(touchId)

  group.position.set(0, y + 0.012, -D / 2 + 1.7 + KB_H / 2)
  return group
}

const lockScreen = (image: HTMLImageElement, name: string) =>
  canvasTexture(1812, 1176, (c) => {
    c.drawImage(image, 0, 0, 1812, 1176)
    c.fillStyle = '#fff'
    c.textAlign = 'center'
    const now = new Date()
    const font = '"Pretendard Variable", "Apple SD Gothic Neo", sans-serif'
    c.font = `600 40px ${font}`
    c.fillText(now.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' }), 906, 150)
    c.font = `700 190px ${font}`
    c.fillText(now.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit', hour12: false }), 906, 330)
    c.fillStyle = '#0b0b0b'
    c.beginPath()
    c.arc(906, 950, 54, 0, 7)
    c.fill()
    c.fillStyle = '#ececec'
    c.save()
    c.translate(906 - 54, 950 - 54)
    c.scale(108 / 64, 108 / 64)
    c.fill(new Path2D('M32 12C33.9 30.1 33.9 30.1 52 32 33.9 33.9 33.9 33.9 32 52 30.1 33.9 30.1 33.9 12 32 30.1 30.1 30.1 30.1 32 12Z'))
    c.restore()
    c.fillStyle = '#fff'
    c.font = `600 34px ${font}`
    c.fillText(name, 906, 1060)
  })

const buildLid = (metal: THREE.Material, screen: THREE.Texture) => {
  const lid = new THREE.Group()
  const h = D - 0.35
  const shell = new THREE.Mesh(slab(W, h, 1.15, LID, 0.1), metal)
  shell.position.set(0, h / 2, -LID)
  lid.add(shell)

  const glass = new THREE.Mesh(
    flat(roundRect(W - 0.24, h - 0.24, 1.05, 0, h / 2)),
    // 반사를 받으면 하얗게 떠서 빛의 영향을 받지 않는 검정을 씁니다.
    new THREE.MeshBasicMaterial({ color: '#070708', toneMapped: false }),
  )
  glass.position.z = 0.012
  lid.add(glass)

  const geo = flat(roundRect(SCREEN_W, SCREEN_H, 0.55))
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / SCREEN_W + 0.5, pos.getY(i) / SCREEN_H + 0.5)
  const displayMat = new THREE.MeshBasicMaterial({ map: screen, color: '#000', toneMapped: false })
  const display = new THREE.Mesh(geo, displayMat)
  display.position.set(0, SCREEN_Y + SCREEN_H / 2, 0.03)
  lid.add(display)

  const notch = new THREE.Mesh(flat(roundRect(3.7, 1.24, 0.26)), new THREE.MeshBasicMaterial({ color: '#050506', toneMapped: false }))
  notch.position.set(0, SCREEN_Y + SCREEN_H - 0.02, 0.045)
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), new THREE.MeshBasicMaterial({ color: '#17203a' }))
  lens.position.set(0, SCREEN_Y + SCREEN_H - 0.28, 0.055)
  lid.add(notch, lens)

  const paths = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${APPLE_PATH}"/></svg>`).paths
  const logo = new THREE.Mesh(
    new THREE.ShapeGeometry(paths.flatMap((p) => SVGLoader.createShapes(p)), 24).translate(-12, -12, 0),
    new THREE.MeshStandardMaterial({ color: '#3b3d40', metalness: 1, roughness: 0.12, side: THREE.DoubleSide }),
  )
  // SVG는 y가 아래로 자라므로 뒤집고, 뒷면을 향하도록 돌립니다.
  logo.scale.set(-0.2, -0.2, 1)
  logo.position.set(0, h / 2, -LID - 0.012)
  lid.add(logo)
  return { lid, display, displayMat }
}

/** A4 한 장. 첫 장에는 실제 이력서 내용을 인쇄합니다. */
const PAPER_W = 21
const PAPER_H = 29.7
const printPage = (page: number) =>
  canvasTexture(1050, 1485, (c) => {
    const font = '"Pretendard Variable", "Apple SD Gothic Neo", sans-serif'
    const left = 100
    const right = 950
    let y = 150
    c.fillStyle = '#fff'
    c.fillRect(0, 0, 1050, 1485)
    const line = (s: string, size: number, weight: number, color = '#1d1d1f') => {
      c.font = `${weight} ${size}px ${font}`
      c.fillStyle = color
      let shown = s
      while (c.measureText(shown).width > right - left) shown = `${shown.slice(0, -2)}…`
      c.fillText(shown, left, y)
      y += size * 1.65
    }
    // 아직 채우지 않은 자리는 회색 막대로 둡니다.
    const bar = (w: number) => {
      c.fillStyle = '#d9d9de'
      c.fillRect(left, y - 18, (right - left) * w, 14)
      y += 38
    }
    const text = (v: Text, size: number, weight: number, w: number) => (isTodo(v) || !v ? bar(w) : line(v, size, weight))
    const heading = (s: string) => {
      y += 34
      line(s, 38, 700)
      c.fillStyle = '#1d1d1f'
      c.fillRect(left, y - 46, right - left, 3)
      y += 8
    }
    c.strokeStyle = '#b9b5ae'
    c.lineWidth = 5
    c.strokeRect(0, 0, 1050, 1485)
    const { profile, jobs, projects, skills } = content
    if (page === 0) {
      line(profile.name, 84, 800)
      line(profile.role, 34, 500, '#5f5f64')
      y += 10
      for (const [i, s] of profile.summary.entries()) text(s, 24, 400, 0.9 - i * 0.15)
      heading('경력')
      for (const j of jobs.slice(0, 2)) {
        text(j.company, 30, 700, 0.3)
        for (const [i, s] of j.achievements.slice(0, 3).entries()) text(s, 24, 400, 0.85 - i * 0.1)
        y += 14
      }
      heading('프로젝트')
      for (const p of projects.slice(0, 4)) {
        text(p.name, 28, 700, 0.35)
        text(p.tagline, 24, 400, 0.8)
      }
    } else {
      heading(['프로젝트', '기술', '학력'][page - 1])
      if (page === 2) for (const s of skills.flatMap((g) => g.items)) text(s.name, 26, 600, 0.3)
      for (let i = 0; y < 1360; i++) bar(0.95 - ((i * 37) % 50) / 100)
    }
  })

const SHEETS = [
  { page: 3, x: 1.7, z: -1.2, turn: 0.2 },
  { page: 2, x: -1.5, z: 0.6, turn: -0.13 },
  { page: 1, x: 1.1, z: 0.9, turn: 0.07 },
  { page: 0, x: -0.2, z: 0, turn: -0.035 },
]
const buildPapers = () => {
  const group = new THREE.Group()
  for (const [i, s] of SHEETS.entries()) {
    const geo = new THREE.PlaneGeometry(PAPER_W, PAPER_H, 21, 30)
    const pos = geo.attributes.position
    for (let k = 0; k < pos.count; k++) {
      // 오른쪽 아래 모서리가 살짝 들린 종이
      const corner = Math.max(0, (pos.getX(k) / PAPER_W - pos.getY(k) / PAPER_H - 0.62) / 0.38)
      pos.setZ(k, corner ** 2 * (0.35 + i * 0.22))
    }
    geo.computeVertexNormals()
    const sheet = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: printPage(s.page), color: ['#a39e96', '#b0aba3', '#bdb9b1', '#d2cfc9'][i], roughness: 0.95, shadowSide: THREE.DoubleSide }))
    // 뒤집으면 보이는 빈 뒷면
    sheet.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#c9c6c0', roughness: 0.95, side: THREE.BackSide })))
    sheet.rotation.set(-Math.PI / 2, 0, s.turn)
    sheet.position.set(s.x, 0.05 + i * 0.07, s.z)
    sheet.castShadow = sheet.receiveShadow = true
    group.add(sheet)
  }
  return group
}

/** 책상 명패. 비스듬히 세운 얇은 무광 블랙 알루미늄 판입니다. */
const buildNameplate = (label: string) => {
  const group = new THREE.Group()
  const w = 24
  const h = 5.4
  const black = new THREE.MeshStandardMaterial({ color: '#141415', metalness: 0.3, roughness: 0.6 })
  const panel = new THREE.Group()
  const board = new THREE.Mesh(slab(w, h, 0.35, 0.4, 0.06), black)
  board.position.y = h / 2
  board.castShadow = true

  // 첫 단어(직함)는 가늘고 흐리게, 이름은 또렷하게 새깁니다.
  const [title, ...rest] = label.split(' ')
  const words = rest.length ? [title, rest.join(' ')] : ['', title]
  const face = canvasTexture(1600, Math.round((1600 * h) / w), (c) => {
    const { width: cw, height: ch } = c.canvas
    const gap = 34
    const set = (weight: number, size: number) => {
      c.font = `${weight} ${size}px "Pretendard Variable", "Apple SD Gothic Neo", sans-serif`
    }
    const measure = (size: number) => {
      set(400, size)
      const a = words[0] ? c.measureText(words[0]).width + gap : 0
      set(600, size)
      return [a, c.measureText(words[1]).width]
    }
    let size = 168
    while (measure(size)[0] + measure(size)[1] > cw - 200 && size > 40) size -= 4
    const [a, b] = measure(size)
    const x = (cw - a - b) / 2
    c.textBaseline = 'middle'
    set(400, size)
    c.fillStyle = '#c6c6cb'
    c.fillText(words[0], x, ch / 2 + 6)
    set(600, size)
    c.fillStyle = '#fff'
    c.fillText(words[1], x + a, ch / 2 + 6)
  })
  const text = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: face, transparent: true, toneMapped: false }))
  text.position.set(0, h / 2, 0.42)
  panel.add(board, text)
  panel.rotation.x = -0.5
  const foot = new THREE.Mesh(new THREE.BoxGeometry(w - 3, 0.4, 4), black)
  foot.position.set(0, 0.2, -2)
  group.add(panel, foot)
  return group
}

/**
 * 떠 있는 오브제 앞을 감싸는 고리 모양 힌트. 왼쪽은 DRAG(회전), 오른쪽은 CLICK(열기)입니다.
 * 글자는 고리의 곡면에 새겨져 가장자리로 갈수록 뒤로 휘어 들어갑니다.
 */
const HINT_RADIUS = 20.5
const buildHint = () => {
  const arc = 2.3
  // 글자보다 넉넉하게 잡아, 조금 빗나가도 힌트를 누른 것으로 봅니다.
  const band = 7
  const width = 3200
  const height = Math.round((width * band) / (HINT_RADIUS * arc))
  const map = canvasTexture(width, height, (c) => {
    c.font = '500 118px "Pretendard Variable", "Helvetica Neue", sans-serif'
    c.textBaseline = 'middle'
    c.fillStyle = '#fff'
    const gap = 46
    const word = (text: string, center: number) => {
      const letters = [...text].map((char) => ({ char, w: c.measureText(char).width }))
      const total = letters.reduce((sum, l) => sum + l.w + gap, -gap)
      let x = center - total / 2
      for (const { char, w } of letters) {
        c.fillText(char, x, height / 2 + 6)
        x += w + gap
      }
      return total / 2
    }
    const offset = 560
    const left = width / 2 - offset - word('DRAG', width / 2 - offset)
    const right = width / 2 + offset + word('CLICK', width / 2 + offset)
    // 글자 바깥으로 고리가 가늘게 이어지다가 사라집니다.
    const line = (from: number, to: number) => {
      const fade = c.createLinearGradient(from, 0, to, 0)
      fade.addColorStop(0, '#ffffff8c')
      fade.addColorStop(1, '#ffffff00')
      c.fillStyle = fade
      c.fillRect(Math.min(from, to), height / 2 - 1.5, Math.abs(to - from), 3)
    }
    line(left - 80, 0)
    line(right + 80, width)
    line(width / 2, width / 2 - 110)
    line(width / 2, width / 2 + 110)
  })
  const hint = new THREE.Mesh(
    new THREE.CylinderGeometry(HINT_RADIUS, HINT_RADIUS, band, 96, 1, true, -arc / 2, arc),
    new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
  )
  hint.visible = false
  return hint
}

/** 제품 촬영용 조명. 어두운 방에 넓은 소프트박스 하나와 가는 띠 조명 둘을 둡니다. */
const buildStudio = () => {
  const studio = new THREE.Scene()
  studio.background = new THREE.Color('#050506')
  const light = (w: number, h: number, power: number, x: number, y: number, z: number) => {
    const color = new THREE.Color('#fff').multiplyScalar(power)
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }))
    panel.position.set(x, y, z)
    panel.lookAt(0, 0, 0)
    studio.add(panel)
  }
  light(9, 5, 5, -3, 9, -5)
  light(1.1, 12, 13, -10, 2, 1)
  light(1.1, 12, 9, 10, 3, -3)
  light(12, 1, 3, 0, -8, 5)
  return studio
}

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
/** 오브제를 돌려 볼 때의 배경색 */
const BACKDROP = '#0e0e10'
const SUNLIGHT = '#fff3e2'
/** 들어 올린 오브제를 볼 때의 화각 */
const STAGE_FOV = 28
const START_YAW = Math.PI - 0.16
/** 호버한 오브제의 윤곽선 색 */
const OUTLINE = '#0a84ff'

export type Target = 'mac' | 'paper'
export type Scene3D = {
  /** 키보드로 고른 오브제를 강조합니다. */
  focus: (target: Target | null) => void
  /** 누르기. 놓여 있으면 떠오르고, 떠 있으면 onOpen을 부릅니다. */
  press: (target: Target) => void
  /** 떠 있는 오브제를 돌립니다(픽셀 단위). */
  rotate: (dx: number, dy: number) => void
  /** 테이블에 내려놓습니다. */
  release: () => void
  open: (target: Target, onDone: () => void) => void
  dispose: () => void
}
type Options = {
  host: HTMLElement
  wallpaper: string
  name: string
  nameplate: string
  onHold: (target: Target | null) => void
  onOpen: (target: Target) => void
}

export const createScene = async ({ host, wallpaper, name, nameplate, onHold, onOpen }: Options): Promise<Scene3D> => {
  const image = new Image()
  image.src = wallpaper
  await Promise.all([image.decode(), document.fonts.ready])

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  host.append(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03)
  scene.environment = env.texture
  const studioScene = buildStudio()
  const studio = pmrem.fromScene(studioScene, 0.02)
  // 조명은 둘입니다. 하나는 창으로 드는 햇빛, 하나는 들어 올린 오브제를 비추는 스튜디오 조명입니다.
  const light = (color: string, x: number, y: number, z: number, reach: number) => {
    const l = new THREE.DirectionalLight(color, 0)
    l.position.set(x, y, z)
    l.castShadow = true
    l.shadow.mapSize.set(2048, 2048)
    l.shadow.radius = 5
    l.shadow.bias = -0.0006
    l.shadow.normalBias = 0.08
    Object.assign(l.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 5, far: 420 })
    scene.add(l)
    return l
  }
  const day = light(SUNLIGHT, 118, 150, 34, 125)
  const sun = light('#fff', -34, 60, -22, 55)
  scene.add(buildRoom())

  const metal = new THREE.MeshStandardMaterial({ color: '#c6c8cb', metalness: 0.92, roughness: 0.36 })
  const model = new THREE.Group()
  const body = new THREE.Mesh(slab(W, D, 1.15, BODY, 0.14), metal)
  body.rotation.x = -Math.PI / 2
  const keyboard = buildKeyboard(BODY, env.texture)
  model.add(body, keyboard)

  const pad = new THREE.Mesh(flat(roundRect(13.1, 8, 0.45)), new THREE.MeshStandardMaterial({ color: '#8f9194', metalness: 0.7, roughness: 0.5 }))
  const padTop = new THREE.Mesh(flat(roundRect(13, 7.9, 0.42)), new THREE.MeshStandardMaterial({ color: '#c2c4c7', metalness: 0.85, roughness: 0.42 }))
  pad.rotation.x = padTop.rotation.x = -Math.PI / 2
  pad.position.set(0, BODY + 0.01, D / 2 - 4.35)
  padTop.position.set(0, BODY + 0.022, D / 2 - 4.35)
  model.add(pad, padTop)

  const holes = canvasTexture(64, 1000, (c) => {
    c.fillStyle = '#2b2c2e'
    for (let y = 8; y < 1000; y += 11)
      for (let x = 7; x < 64; x += 11) {
        c.beginPath()
        c.arc(x, y, 2.5, 0, 7)
        c.fill()
      }
  })
  for (const side of [-1, 1]) {
    const grille = new THREE.Mesh(new THREE.PlaneGeometry(0.72, KB_H), new THREE.MeshStandardMaterial({ map: holes, transparent: true, roughness: 1 }))
    grille.rotation.x = -Math.PI / 2
    grille.position.set(side * (KB_W / 2 + 0.92), BODY + 0.012, -D / 2 + 1.7 + KB_H / 2)
    model.add(grille)
  }

  const dark = new THREE.MeshStandardMaterial({ color: '#17181a', roughness: 0.8 })
  const slot = (x: number, z: number, len: number, front = false) => {
    const m = new THREE.Mesh(flat(roundRect(len, front ? 0.2 : 0.3, front ? 0.09 : 0.14)), dark)
    m.position.set(x, front ? BODY - 0.2 : BODY / 2, z)
    if (!front) m.rotation.y = Math.sign(x) * (Math.PI / 2)
    model.add(m)
  }
  slot(0, D / 2 + 0.01, 4.6, true)
  for (const [z, len] of [[-8.6, 1.7], [-6.2, 0.9], [-4.4, 0.9], [-2.6, 0.45]]) slot(-W / 2 - 0.01, z, len)
  for (const [z, len] of [[-8.4, 1.5], [-6, 0.9], [-3.6, 2.4]]) slot(W / 2 + 0.01, z, len)

  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, W - 6.5, 24), dark)
  hinge.rotation.z = Math.PI / 2
  hinge.position.set(0, BODY - 0.08, -D / 2 + 0.36)
  model.add(hinge)

  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.16, 32), dark)
      foot.position.set(x * (W / 2 - 2.6), -0.02, z * (D / 2 - 2.4))
      model.add(foot)
    }

  const { lid, display, displayMat } = buildLid(metal, lockScreen(image, name))
  lid.position.set(0, BODY + 0.05, -D / 2 + 0.3)
  model.add(lid)
  model.traverse((o) => {
    if (o === body || o.parent === lid) o.castShadow = true
  })
  body.receiveShadow = true
  scene.add(model)

  const papers = buildPapers()
  const plate = buildNameplate(nameplate)
  const hint = buildHint()
  scene.add(papers, plate, hint)

  // 들어 올린 오브제만 단색 배경 위에 따로 그리기 위한 레이어입니다. 조명은 모두에게 비칩니다.
  const LAYER = { mac: 1, paper: 2 }
  model.traverse((o) => o.layers.enable(LAYER.mac))
  papers.traverse((o) => o.layers.enable(LAYER.paper))
  const HINT_LAYER = 3
  hint.layers.set(HINT_LAYER)
  sun.layers.set(LAYER.mac)
  sun.layers.enable(LAYER.paper)
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.MeshBasicMaterial({ color: BACKDROP, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }),
  )
  const backdropScene = new THREE.Scene().add(backdrop)
  const backdropCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1)
  renderer.autoClear = false

  // 호버 윤곽선: 오브제를 흰 실루엣으로 따로 그린 뒤, 그 바깥 가장자리에만 색을 입힙니다.
  const mask = new THREE.WebGLRenderTarget(1, 1, { samples: 4 })
  const white = new THREE.MeshBasicMaterial({ color: '#fff', side: THREE.DoubleSide, toneMapped: false })
  const outline = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: { mask: { value: mask.texture }, size: { value: new THREE.Vector2() }, ratio: { value: 1 }, amount: { value: 0 }, tint: { value: new THREE.Color(OUTLINE).convertLinearToSRGB() } },
      vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `
        varying vec2 at;
        uniform sampler2D mask;
        uniform vec2 size;
        uniform float ratio, amount;
        uniform vec3 tint;
        float ring(float r) {
          float sum = 0.;
          for (int i = 0; i < 20; i++) {
            float a = float(i) * .314159;
            sum = max(sum, texture2D(mask, at + vec2(cos(a), sin(a)) * r * ratio / size).r);
          }
          return sum;
        }
        void main() {
          float outside = 1. - texture2D(mask, at).r;
          float line = max(ring(1.2), ring(2.4));
          float glow = 0.;
          for (int k = 1; k <= 6; k++) glow += ring(2.4 + float(k) * 2.) / 6.;
          gl_FragColor = vec4(tint, outside * max(line, glow * .24) * amount);
        }`,
    }),
  )
  const outlineScene = new THREE.Scene().add(outline)
  renderer.shadowMap.autoUpdate = false

  // 떠오른 오브제가 커서에서 벗어나 깜빡이지 않도록, 놓여 있을 때는 움직이지 않는 상자로 커서를 판정합니다.
  const hitBox = (target: Target, w: number, h: number, d: number) => {
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d))
    box.visible = false
    box.userData.target = target
    scene.add(box)
    return box
  }
  const hits = { mac: hitBox('mac', W, 3, D), paper: hitBox('paper', PAPER_W + 4, 1.2, PAPER_H + 2) }

  const camera = new THREE.PerspectiveCamera(STAGE_FOV, 1, 4, 900)
  /** 방을 바라보는 시점 */
  const room = { from: new THREE.Vector3(), look: new THREE.Vector3(), fov: 36 }
  /** 커서를 따라 시점이 조금 움직여 공간의 깊이가 느껴지게 합니다. */
  const pointer = new THREE.Vector2()
  const sway = new THREE.Vector2()
  const VIEW = new THREE.Vector3(0, 0.8, 0.6)
  const REST = {
    mac: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), START_YAW),
    paper: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.1),
  }
  const IDENTITY = new THREE.Quaternion()
  const objects = { mac: model, paper: papers }
  const home = { mac: new THREE.Vector3(), paper: new THREE.Vector3() }
  const air = { mac: new THREE.Vector3(), paper: new THREE.Vector3() }
  const hintAt = { mac: new THREE.Vector3(), paper: new THREE.Vector3() }
  /** 첫 화면 카메라에서 본 위쪽 */
  const UP = new THREE.Vector3(0, 0.6, -0.8)
  const lift = { mac: 0, paper: 0 }
  const float = { mac: 0, paper: 0 }
  /** 놓인 자세에서 얼마나 돌아갔는지 */
  const spin = { mac: new THREE.Quaternion(), paper: new THREE.Quaternion() }
  // 들어 올렸을 때의 자세. 맥북은 옆면이 보이게 눕히고, 종이는 글이 읽히게 세웁니다.
  const POSE = {
    mac: new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.4, 0, -0.1)),
    paper: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.42, 0, -0.04)),
  }
  const show = new THREE.Quaternion()
  const turntable = new THREE.Quaternion()
  const Y = new THREE.Vector3(0, 1, 0)
  const X = new THREE.Vector3(1, 0, 0)
  /** 힌트 고리의 앞쪽이 화면 아래로 내려오는 각도 */
  const HINT_TILT = 0.76
  let heldFor = 0
  const velocity = new THREE.Vector2()
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  let touched = false
  let hovered: Target | null = null
  let focused: Target | null = null
  let held: Target | null = null
  let picked: Target | null = null
  let started = 0
  let last = 0
  let done: (() => void) | null = null
  let raf = 0
  let startDist = 0
  /** 마지막으로 그림자를 계산했을 때의 자세. resize에서 비웁니다. */
  let shadowPose = -1
  /** 0이면 방 전체, 1이면 단색 배경에 오브제 하나 */
  let solo = 0
  let soloTarget: Target = 'mac'

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    shadowPose = -1
    const ratio = renderer.getPixelRatio()
    mask.setSize(w * ratio, h * ratio)
    outline.material.uniforms.size.value.set(w * ratio, h * ratio)
    outline.material.uniforms.ratio.value = ratio
    const tall = camera.aspect < 1
    home.mac.set(tall ? 15 : 3, 0, tall ? -2 : 4)
    home.paper.set(tall ? -18 : -39, 0, tall ? 6 : 6)
    plate.position.set(tall ? 0 : -2, 0, -21)
    // 왼쪽 앞에서 비스듬히 내려다봅니다. 창이 좁아지면 책상이 들어오도록 물러납니다.
    const far = tall ? Math.max(170, 112 / camera.aspect) : Math.max(222, 368 / camera.aspect)
    room.look.set(tall ? 0 : 8, tall ? -8 : -14, 0)
    room.from.set(tall ? -0.24 : -0.52, tall ? 0.7 : 0.56, 1).setLength(far)
    room.fov = tall ? 40 : 36
    startDist = tall ? Math.max(135, 80 / camera.aspect) : Math.max(96, 148 / camera.aspect)
    air.mac.copy(VIEW).setLength(startDist * (tall ? 0.01 : 0.13))
    // 세로로 긴 종이는 힌트와 겹치지 않게 조금 멀리, 위로 띄웁니다.
    air.paper.copy(VIEW).setLength(tall ? 6 : 5).addScaledVector(UP, tall ? 2 : 3.2)
    hintAt.mac.copy(air.mac).addScaledVector(UP, tall ? -1 : 1)
    hintAt.paper.copy(tall ? air.paper : air.mac).addScaledVector(UP, tall ? -8 : 0.3)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()

  // 화면 기준으로 돌려서, 어느 방향으로 끌어도 손을 따라옵니다.
  const turnBy = (dx: number, dy: number) => {
    if (!held) return
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion)
    const top = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion)
    spin[held]
      .premultiply(new THREE.Quaternion().setFromAxisAngle(top, dx * 0.009))
      .premultiply(new THREE.Quaternion().setFromAxisAngle(right, dy * 0.009))
      .normalize()
  }

  const tmp = new THREE.Vector3()
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000))
    last = now
    const active = picked ?? held ?? hovered ?? focused
    for (const key of ['mac', 'paper'] as const) {
      lift[key] = THREE.MathUtils.damp(lift[key], active === key ? 1 : 0, 9, dt)
      if (!picked) float[key] = THREE.MathUtils.damp(float[key], held === key ? 1 : 0, 3.6, dt)
      if (!picked && held !== key) spin[key].slerp(IDENTITY, 1 - Math.exp(-6 * dt))
    }
    if (held) heldFor += dt
    if (held && !picked && !drag?.moved) {
      if (!touched) {
        // 손을 대기 전에는 전시대처럼 천천히 보여 줍니다. 종이는 뒤집히지 않게 좌우로만 흔듭니다.
        const angle = calm ? 0 : held === 'mac' ? 0.55 + heldFor * 0.26 : Math.sin(heldFor * 0.55) * 0.18
        show.copy(POSE[held]).multiply(turntable.setFromAxisAngle(Y, angle))
        spin[held].slerp(show, 1 - Math.exp(-2.4 * dt))
      }
      // 끌다가 놓으면 관성으로 부드럽게 멈춥니다.
      turnBy(velocity.x * dt, velocity.y * dt)
      velocity.multiplyScalar(Math.exp(-2.6 * dt))
    }

    soloTarget = picked ?? held ?? soloTarget
    solo = THREE.MathUtils.damp(solo, picked || held ? 1 : 0, 3.8, dt)

    const s = started ? (now - started) / 1000 : 0
    const mac = picked === 'mac' ? s : 0
    const turn = ease(clamp01(mac / 1.7))
    const lid01 = ease(clamp01((mac - 0.35) / 1.6))
    const glow = clamp01((mac - 1.2) / 0.6)
    const zoom = ease(clamp01((mac - 2.15) / 1.25))
    const read = picked === 'paper' ? ease(clamp01(s / 0.9)) : 0
    const settle = { mac: turn, paper: read }

    for (const key of ['mac', 'paper'] as const) {
      const object = objects[key]
      const up = float[key] * (1 - settle[key])
      const bob = calm ? 0 : Math.sin(now / 1250) * 0.55 * up
      object.position.copy(home[key]).lerp(air[key], up)
      object.position.y += lift[key] * (1 - up) * (1 - settle[key]) * (key === 'mac' ? 1.2 : 0.8) + bob
      object.quaternion.copy(spin[key]).multiply(REST[key])
      object.quaternion.slerp(IDENTITY, settle[key])
      object.scale.setScalar(1 + lift[key] * 0.04 * (1 - settle[key]))
      const box = hits[key]
      if (held === key) {
        box.position.copy(object.position)
        box.quaternion.copy(object.quaternion)
      } else {
        box.position.copy(home[key]).setY(0.6)
        box.quaternion.copy(REST[key])
      }
    }
    lid.rotation.x = Math.PI / 2 - lid01 * (Math.PI / 2 + 0.3)
    displayMat.color.setScalar(glow)
    // 닫혀 있을 때는 보이지 않는 안쪽을 그리지 않습니다.
    keyboard.visible = pad.visible = padTop.visible = lid01 > 0
    for (const [i, sheet] of papers.children.entries()) {
      // 종이는 부채처럼 조금 펼쳐집니다.
      const o = SHEETS[i]
      sheet.position.set(o.x * (1 + lift.paper * 0.45), 0.05 + i * (0.07 + lift.paper * 0.4), o.z)
      sheet.rotation.z = o.turn * (1 + lift.paper * 0.4)
    }

    const look = new THREE.Vector3().lerp(tmp.copy(home.mac).setY(6), turn)
    const openDist = Math.max(78, 82 / Math.min(camera.aspect, 1.4))
    camera.position
      .copy(VIEW)
      .lerp(tmp.set(0, 0.3, 0.95), turn)
      .normalize()
      .multiplyScalar(THREE.MathUtils.lerp(startDist, openDist, turn))
      .add(look)
    const fill = (h: number, w: number) => Math.min(h, w / camera.aspect) / 2 / Math.tan((STAGE_FOV * Math.PI) / 360)
    if (zoom > 0) {
      // 화면 정면으로 다가가 브라우저를 가득 채웁니다.
      display.updateWorldMatrix(true, false)
      const center = display.getWorldPosition(new THREE.Vector3())
      const normal = new THREE.Vector3(0, 0, 1).transformDirection(display.matrixWorld)
      camera.position.lerp(center.clone().addScaledVector(normal, fill(SCREEN_H, SCREEN_W) * 0.98), zoom)
      look.lerp(center, zoom)
    }
    if (read > 0) {
      const page = tmp.copy(home.paper).setY(2)
      look.lerp(page, read)
      camera.position.lerp(page.clone().add(new THREE.Vector3(0, fill(PAPER_H, PAPER_W) * 1.25, 4)), read)
    }
    if (solo < 0.999) {
      // 방의 시점에서 무대의 시점으로 다가갑니다.
      sway.x = THREE.MathUtils.damp(sway.x, calm ? 0 : pointer.x, 2.5, dt)
      sway.y = THREE.MathUtils.damp(sway.y, calm ? 0 : pointer.y, 2.5, dt)
      const from = room.from.clone().applyAxisAngle(Y, -sway.x * 0.07)
      from.y *= 1 + sway.y * 0.07
      camera.position.lerpVectors(from.add(room.look), camera.position.clone(), solo)
      look.lerpVectors(room.look, look.clone(), solo)
    }
    camera.fov = THREE.MathUtils.lerp(room.fov, STAGE_FOV, solo)
    camera.updateProjectionMatrix()
    camera.lookAt(look)

    // 힌트는 오브제가 자리를 잡은 뒤 나타나고, 끄는 동안에는 물러나며, 열리면 사라집니다.
    const hintTo = picked || !held || heldFor < 0.9 ? 0 : drag?.moved ? 0.22 : 0.92
    hint.material.opacity = THREE.MathUtils.damp(hint.material.opacity, hintTo, hintTo ? 4 : 12, dt)
    hint.visible = hint.material.opacity > 0.01
    if (!picked && hint.visible) {
      hint.position.copy(hintAt[soloTarget])
      hint.quaternion
        .copy(camera.quaternion)
        .multiply(turntable.setFromAxisAngle(X, HINT_TILT))
        .multiply(turntable.setFromAxisAngle(Y, calm ? 0 : Math.sin(now / 1700) * 0.07))
    }

    renderer.clear()
    if (solo < 0.995) {
      // 방의 그림자는 오브제가 움직일 때만 다시 계산합니다.
      const pose = lift.mac + lift.paper * 2 + solo * 4
      if (Math.abs(pose - shadowPose) > 0.0005) {
        renderer.shadowMap.needsUpdate = true
        shadowPose = pose
      }
      day.intensity = 2.7
      scene.environment = env.texture
      scene.environmentIntensity = 0.5
      scene.environmentRotation.set(0, 0, 0)
      camera.layers.set(0)
      renderer.render(scene, camera)
      for (const key of ['mac', 'paper'] as const) {
        const amount = lift[key] * (1 - THREE.MathUtils.smoothstep(solo, 0, 0.3))
        if (amount < 0.01) continue
        camera.layers.set(LAYER[key])
        scene.overrideMaterial = white
        renderer.setRenderTarget(mask)
        renderer.clear()
        renderer.render(scene, camera)
        renderer.setRenderTarget(null)
        scene.overrideMaterial = null
        outline.material.uniforms.amount.value = amount
        renderer.render(outlineScene, backdropCamera)
      }
    }
    if (solo > 0.005) {
      backdrop.material.opacity = solo < 0.995 ? solo : 1
      renderer.render(backdropScene, backdropCamera)
      renderer.clearDepth()
      // 방의 조명이 꺼진 다음 스튜디오 조명이 들어옵니다. 빛은 표면을 훑고 지나가 제자리에 멈춥니다.
      const off = 1 - THREE.MathUtils.smoothstep(solo, 0, 0.42)
      const on = THREE.MathUtils.smoothstep(solo, 0.42, 1)
      const paper = soloTarget === 'paper'
      scene.environment = off > 0 ? env.texture : studio.texture
      scene.environmentIntensity = off > 0 ? off * 0.6 : on * (paper ? 0.9 : 1.15)
      sun.intensity = off * 1.8 + on * (paper ? 2.5 : 0.35)
      scene.environmentRotation.set(0, calm ? -1.2 : -1.2 - 1.1 * (1 - ease(clamp01(heldFor / 3.4))), 0)
      renderer.shadowMap.needsUpdate = true
      camera.layers.set(LAYER[soloTarget])
      camera.layers.enable(HINT_LAYER)
      renderer.render(scene, camera)
    }
    if ((zoom === 1 || read === 1) && done) {
      done()
      done = null
    }
  }

  const ray = new THREE.Raycaster()
  ray.layers.enable(HINT_LAYER)
  /** 힌트 글자 위라면 어느 낱말인지 */
  let word: 'drag' | 'click' | null = null
  const targetAt = (e: PointerEvent): Target | null => {
    const box = host.getBoundingClientRect()
    ray.setFromCamera(new THREE.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2), camera)
    // 힌트는 오브제보다 앞에 있으므로 먼저 판정합니다. CLICK을 누르면 오브제를 누른 것과 같습니다.
    const u = held && hint.visible ? ray.intersectObject(hint)[0]?.uv?.x : undefined
    word = u === undefined || Math.abs(u - 0.5) > 0.32 ? null : u < 0.5 ? 'drag' : 'click'
    if (word) return held
    return ray.intersectObjects(held ? [hits[held]] : [hits.mac, hits.paper])[0]?.object.userData.target ?? null
  }
  const hold = (target: Target | null) => {
    if (held === target) return
    held = target
    touched = false
    heldFor = 0
    velocity.set(0, 0)
    onHold(target)
  }
  const press = (target: Target) => {
    if (picked) return
    if (held === target) onOpen(target)
    else hold(target)
  }

  let drag: { x: number; y: number; t: number; moved: boolean } | null = null
  const cursor = () => {
    host.style.cursor = picked ? '' : drag?.moved ? 'grabbing' : held ? (word === 'click' ? 'pointer' : 'grab') : hovered ? 'pointer' : ''
  }
  const down = (e: PointerEvent) => {
    if (picked || !e.isPrimary || e.button !== 0) return
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, moved: false }
    velocity.set(0, 0)
    host.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (picked || !e.isPrimary) return
    if (e.pointerType === 'mouse') pointer.set((e.offsetX / host.clientWidth) * 2 - 1, 1 - (e.offsetY / host.clientHeight) * 2)
    if (drag) {
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      if (!drag.moved && Math.hypot(dx, dy) < 6) return
      if (held) {
        touched = true
        turnBy(dx, dy)
        const seconds = Math.max(0.008, (e.timeStamp - drag.t) / 1000)
        velocity.lerp(new THREE.Vector2(dx / seconds, dy / seconds).clampLength(0, 1400), 0.4)
      }
      drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, moved: true }
    } else hovered = targetAt(e)
    cursor()
  }
  const up = (e: PointerEvent) => {
    if (!drag || !e.isPrimary) return
    // 멈췄다가 놓으면 관성을 주지 않습니다.
    if (e.timeStamp - drag.t > 80) velocity.set(0, 0)
    const tapped = !drag.moved
    drag = null
    if (tapped && !picked) {
      const target = targetAt(e)
      // DRAG는 끄는 자리이므로 눌러도 열거나 내려놓지 않습니다.
      if (word === 'drag') touched = true
      else if (target) press(target)
      else hold(null)
    }
    hovered = e.pointerType === 'mouse' && !picked ? targetAt(e) : null
    cursor()
  }
  const cancel = () => {
    drag = null
    hovered = null
    cursor()
  }
  host.addEventListener('pointerdown', down)
  host.addEventListener('pointermove', move)
  host.addEventListener('pointerup', up)
  host.addEventListener('pointercancel', cancel)
  host.addEventListener('pointerleave', cancel)
  raf = requestAnimationFrame(frame)

  return {
    focus: (target) => {
      focused = target
    },
    press,
    rotate: (dx, dy) => {
      touched = true
      velocity.set(0, 0)
      turnBy(dx, dy)
    },
    release: () => hold(null),
    open: (target, onDone) => {
      if (picked) return
      hovered = null
      velocity.set(0, 0)
      picked = target
      started = performance.now()
      done = onDone
      cursor()
    },
    dispose: () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      host.removeEventListener('pointerdown', down)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerup', up)
      host.removeEventListener('pointercancel', cancel)
      host.removeEventListener('pointerleave', cancel)
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose()
        for (const material of [o.material].flat()) {
          material.map?.dispose()
          material.dispose()
        }
      })
      backdrop.geometry.dispose()
      backdrop.material.dispose()
      mask.dispose()
      white.dispose()
      outline.geometry.dispose()
      outline.material.dispose()
      day.shadow.map?.dispose()
      sun.shadow.map?.dispose()
      env.dispose()
      studio.dispose()
      studioScene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose()
        o.material.dispose()
      })
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
