/*
 * 14인치 맥북 프로 비율(31.26 × 22.12cm)로 만든 3D 모델. 단위는 cm입니다.
 * 외부 모델 파일 없이 코드로 만들어서 내려받을 것이 없습니다.
 */
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { APPLE_PATH } from './icons.tsx'

const W = 31.26
const D = 22.12
const BODY = 1.1
const LID = 0.42
const SCREEN_W = 30.2
const SCREEN_H = 19.6
const SCREEN_Y = 1.45

const roundRect = (w: number, h: number, r: number, cx = 0, cy = 0) => {
  const s = new THREE.Shape()
  const x = cx - w / 2
  const y = cy - h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y).absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x + w, y + h - r).absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  s.lineTo(x + r, y + h).absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(x, y + r).absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}
const flat = (shape: THREE.Shape) => new THREE.ShapeGeometry(shape, 24)
const slab = (w: number, h: number, r: number, depth: number, bevel: number) =>
  new THREE.ExtrudeGeometry(roundRect(w - bevel * 2, h - bevel * 2, r), {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 20,
  }).translate(0, 0, bevel)

const canvasTexture = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d')!)
  const t = new THREE.CanvasTexture(el)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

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

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
const START = { yaw: Math.PI - 0.52, pitch: 0 }

export type Scene3D = { open: (onDone: () => void) => void; dispose: () => void }

export const createMacBook = async (host: HTMLElement, wallpaperUrl: string, name: string, onTap: () => void): Promise<Scene3D> => {
  const image = new Image()
  image.src = wallpaperUrl
  await Promise.all([image.decode(), document.fonts.ready])

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  host.append(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03)
  scene.environment = env.texture
  const sun = new THREE.DirectionalLight('#fff', 1.6)
  sun.position.set(-18, 40, 26)
  scene.add(sun)

  const metal = new THREE.MeshStandardMaterial({ color: '#c6c8cb', metalness: 0.92, roughness: 0.36 })
  const model = new THREE.Group()
  const body = new THREE.Mesh(slab(W, D, 1.15, BODY, 0.14), metal)
  body.rotation.x = -Math.PI / 2
  model.add(body, buildKeyboard(BODY, env.texture))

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

  const { lid, display, displayMat } = buildLid(metal, lockScreen(image, name))
  lid.position.set(0, BODY + 0.05, -D / 2 + 0.3)
  model.add(lid)
  scene.add(model)

  const shadowMap = canvasTexture(512, 512, (c) => {
    c.filter = 'blur(26px)'
    c.fillStyle = 'rgba(0,0,0,.62)'
    c.beginPath()
    c.roundRect(96, 130, 320, 252, 20)
    c.fill()
  })
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.6, D * 2.03), new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -0.12
  model.add(shadow)

  const camera = new THREE.PerspectiveCamera(28, 1, 1, 400)
  const camFrom = new THREE.Vector3()
  const lookFrom = new THREE.Vector3(0, 6, 0)
  const lookClosed = new THREE.Vector3(0, 4.5, 0)
  let yaw = START.yaw
  let pitch = START.pitch
  let started = 0
  let done: (() => void) | null = null
  let raf = 0

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    const s = started ? (now - started) / 1000 : 0
    const turn = ease(clamp01(s / 1.7))
    const lift = ease(clamp01((s - 0.35) / 1.6))
    const glow = clamp01((s - 1.2) / 0.6)
    const zoom = ease(clamp01((s - 2.15) / 1.25))

    model.rotation.set(pitch * (1 - turn), yaw * (1 - turn), 0)
    lid.rotation.x = Math.PI / 2 - lift * (Math.PI / 2 + 0.3)
    displayMat.color.setScalar(glow)

    // 화면이 좁을수록 멀리서 봅니다.
    const dist = Math.max(78, 82 / Math.min(camera.aspect, 1.4))
    const look = lookClosed.clone().lerp(lookFrom, lift)
    camFrom.set(0, 0.52, 0.86).normalize().lerp(new THREE.Vector3(0, 0.3, 0.95).normalize(), turn).multiplyScalar(dist).add(look)
    camera.position.copy(camFrom)
    if (zoom > 0) {
      // 화면 정면으로 다가가 브라우저를 가득 채웁니다.
      display.updateWorldMatrix(true, false)
      const center = display.getWorldPosition(new THREE.Vector3())
      const normal = new THREE.Vector3(0, 0, 1).transformDirection(display.matrixWorld)
      const near = Math.min(SCREEN_H, SCREEN_W / camera.aspect) / 2 / Math.tan((camera.fov * Math.PI) / 360)
      camera.position.lerp(center.clone().addScaledVector(normal, near * 0.98), zoom)
      look.lerp(center, zoom)
    }
    camera.lookAt(look)
    renderer.render(scene, camera)
    if (zoom === 1 && done) {
      done()
      done = null
    }
  }
  raf = requestAnimationFrame(frame)

  // 끌면 돌려 볼 수 있고, 움직이지 않고 누르면 열립니다.
  let drag: { x: number; y: number; moved: boolean } | null = null
  const down = (e: PointerEvent) => {
    if (started) return
    drag = { x: e.clientX, y: e.clientY, moved: false }
    host.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (!drag || started) return
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) < 5) return
    yaw += dx * 0.008
    pitch = Math.max(-0.35, Math.min(0.5, pitch + dy * 0.005))
    drag = { x: e.clientX, y: e.clientY, moved: true }
  }
  const up = () => {
    if (drag && !drag.moved) onTap()
    drag = null
  }
  const cancel = () => {
    drag = null
  }
  host.addEventListener('pointerdown', down)
  host.addEventListener('pointermove', move)
  host.addEventListener('pointerup', up)
  host.addEventListener('pointercancel', cancel)

  return {
    open: (onDone) => {
      if (started) return
      // 여러 바퀴 돌려 놓았어도 가까운 쪽으로 돌아옵니다.
      yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw))
      started = performance.now()
      done = onDone
    },
    dispose: () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      host.removeEventListener('pointerdown', down)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerup', up)
      host.removeEventListener('pointercancel', cancel)
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose()
        o.material.map?.dispose()
        o.material.dispose()
      })
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
