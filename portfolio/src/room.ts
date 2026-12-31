/*
 * 첫 화면의 배경이 되는 개발 공간입니다. 책상 윗면의 가운데가 원점이고, 단위는 cm입니다.
 * 책상, 칸막이, 벽시계, 창밖 풍경, 의자, 화분, 마우스를 모두 코드로 만듭니다.
 */
import * as THREE from 'three'
import { canvasTexture, slab } from './shapes.ts'

const FLOOR = -73
const DESK = { w: 152, d: 70, h: 3 }
const BACK = -104
const SIDE = 122

/** 언제나 같은 무늬가 나오는 난수 */
const random = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const matte = (color: string, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness })
const box = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  mesh.position.set(x, y, z)
  return mesh
}
const solid = <T extends THREE.Object3D>(object: T) => {
  object.traverse((o) => {
    o.castShadow = o.receiveShadow = true
  })
  return object
}
const rod = (points: number[][], radius: number, material: THREE.Material) =>
  new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))), 24, radius, 10), material)

const buildDesk = () => {
  const desk = new THREE.Group()
  const white = matte('#e9e7e3', 0.5)
  const top = new THREE.Mesh(slab(DESK.w, DESK.d, 0.8, DESK.h, 0.25), white)
  top.rotation.x = -Math.PI / 2
  top.position.y = -DESK.h
  desk.add(top)
  const legH = -FLOOR - DESK.h
  const x = DESK.w / 2 - 3.4
  const z = DESK.d / 2 - 3.4
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) desk.add(box(4.6, legH, 4.6, white, sx * x, FLOOR + legH / 2, sz * z))
    desk.add(box(3, 4.4, z * 2, white, sx * x, -DESK.h - 2.2, 0))
  }
  for (const sz of [-1, 1]) desk.add(box(x * 2, 4.4, 3, white, 0, -DESK.h - 2.2, sz * z))
  return solid(desk)
}

const buildPartition = () => {
  const rand = random(11)
  const felt = canvasTexture(512, 512, (c) => {
    c.fillStyle = '#a79f93'
    c.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 26000; i++) {
      const tone = rand()
      c.fillStyle = tone > 0.5 ? `rgba(226,218,205,${tone * 0.28})` : `rgba(70,62,54,${0.08 + tone * 0.3})`
      c.fillRect(rand() * 512, rand() * 512, 1 + rand() * 2.4, 1 + rand() * 1.4)
    }
  })
  felt.wrapS = felt.wrapT = THREE.RepeatWrapping
  felt.repeat.set(1 / 34, 1 / 34)
  const group = new THREE.Group()
  const h = 101
  const panel = new THREE.Mesh(slab(166, h, 5, 3.4, 0.7), new THREE.MeshStandardMaterial({ map: felt, roughness: 1 }))
  panel.position.y = FLOOR + 7 + h / 2
  group.add(panel)
  const white = matte('#e9e7e3', 0.5)
  for (const x of [-60, 60]) group.add(box(4, 9, 3, white, x, FLOOR + 5, 1.6), box(4.4, 1.6, 34, white, x, FLOOR + 0.8, 1.6))
  group.position.z = -DESK.d / 2 - 6
  return solid(group)
}

const buildClock = () => {
  const face = canvasTexture(512, 512, (c) => {
    c.fillStyle = '#fbfaf7'
    c.fillRect(0, 0, 512, 512)
    c.translate(256, 256)
    c.fillStyle = '#3a3a3c'
    c.font = '500 40px "Pretendard Variable", sans-serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    for (let i = 0; i < 60; i++) {
      c.save()
      c.rotate((i / 60) * Math.PI * 2)
      c.fillRect(-(i % 5 ? 1 : 2.5), -232, i % 5 ? 2 : 5, i % 5 ? 10 : 20)
      c.restore()
    }
    for (let n = 1; n <= 12; n++) c.fillText(String(n), Math.sin((n / 6) * Math.PI) * 184, -Math.cos((n / 6) * Math.PI) * 184)
    const now = new Date()
    const hand = (turn: number, length: number, width: number, color: string) => {
      c.save()
      c.rotate(turn * Math.PI * 2)
      c.fillStyle = color
      c.beginPath()
      c.roundRect(-width / 2, -length, width, length + 26, width / 2)
      c.fill()
      c.restore()
    }
    hand((now.getHours() + now.getMinutes() / 60) / 12, 112, 11, '#1d1d1f')
    hand(now.getMinutes() / 60, 172, 7, '#1d1d1f')
    c.beginPath()
    c.arc(0, 0, 10, 0, 7)
    c.fill()
  })
  const group = new THREE.Group()
  const rim = new THREE.Mesh(new THREE.TorusGeometry(15, 0.9, 16, 64), new THREE.MeshStandardMaterial({ color: '#8d8f92', metalness: 0.8, roughness: 0.35 }))
  const dial = new THREE.Mesh(new THREE.CircleGeometry(15, 64), new THREE.MeshStandardMaterial({ map: face, roughness: 0.6 }))
  rim.castShadow = true
  group.name = 'clock'
  group.add(rim, dial)
  group.position.set(-52, 46, BACK + 1.4)
  return group
}

/** 벽, 바닥, 창과 창밖 도시 */
const buildShell = () => {
  const group = new THREE.Group()
  const rand = random(5)
  const concrete = canvasTexture(1024, 1024, (c) => {
    c.fillStyle = '#989590'
    c.fillRect(0, 0, 1024, 1024)
    for (let i = 0; i < 420; i++) {
      const x = rand() * 1024
      const y = rand() * 1024
      const r = 30 + rand() * 150
      const spot = c.createRadialGradient(x, y, 0, x, y, r)
      spot.addColorStop(0, rand() > 0.5 ? 'rgba(214,211,205,.13)' : 'rgba(88,86,84,.1)')
      spot.addColorStop(1, 'rgba(128,128,128,0)')
      c.fillStyle = spot
      c.fillRect(x - r, y - r, r * 2, r * 2)
    }
  })
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), new THREE.MeshStandardMaterial({ map: concrete, roughness: 0.42, metalness: 0.05 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.set(SIDE - 350, FLOOR, 0)
  floor.receiveShadow = true

  const paint = matte('#e3dcd1', 0.95)
  const trim = matte('#f4f2ee', 0.6)
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(700, 320), paint)
  wall.position.set(SIDE - 350, FLOOR + 160, BACK)
  wall.receiveShadow = true
  group.add(floor, wall, box(700, 8, 1.4, trim, SIDE - 350, FLOOR + 4, BACK + 0.7))

  // 오른쪽은 허리 높이부터 창입니다.
  const sill = FLOOR + 52
  const front = 150
  const from = BACK + 20
  const length = front - from
  const mid = (front + from) / 2
  group.add(
    box(6, 320, 20, paint, SIDE + 3, FLOOR + 160, BACK + 10),
    box(6, 52, length, paint, SIDE + 3, FLOOR + 26, mid),
    box(16, 2.6, length, trim, SIDE - 1, sill + 1.3, mid),
  )
  for (let z = from; z <= front; z += 58) group.add(box(5, 260, 4, trim, SIDE + 1, sill + 130, z + 2))
  group.add(box(4, 3.4, length, trim, SIDE + 1, sill + 118, mid))

  const city = canvasTexture(1536, 1024, (c) => {
    const sky = c.createLinearGradient(0, 0, 0, 1024)
    sky.addColorStop(0, '#dfe9f2')
    sky.addColorStop(1, '#f7f4ee')
    c.fillStyle = sky
    c.fillRect(0, 0, 1536, 1024)
    for (let layer = 0; layer < 3; layer++)
      for (let x = -40; x < 1536; ) {
        const w = 70 + rand() * 120
        const top = 170 + layer * 170 + rand() * 300
        const tone = 214 - layer * 20 + rand() * 16
        c.fillStyle = `rgb(${tone - 10},${tone - 3},${tone + 5})`
        c.fillRect(x, top, w, 1024 - top)
        c.fillStyle = `rgba(120,140,160,${0.16 + layer * 0.09})`
        for (let y = top + 14; y < 1024; y += 20) for (let k = x + 9; k < x + w - 12; k += 17) c.fillRect(k, y, 10, 11)
        x += w + rand() * 36
      }
    // 멀리 있는 풍경이라 초점이 흐립니다. 흐림은 느리므로 다 그린 뒤 한 번만 겁니다.
    c.filter = 'blur(3px)'
    c.drawImage(c.canvas, 0, 0)
  })
  const view = new THREE.Mesh(new THREE.PlaneGeometry(900, 600), new THREE.MeshBasicMaterial({ map: city, toneMapped: false }))
  view.rotation.y = -Math.PI / 2
  view.position.set(SIDE + 330, -70, -190)
  group.add(view)
  return group
}

/** 투명한 셸 의자 */
const buildChair = () => {
  const group = new THREE.Group()
  // 앉는 자리 앞에서 등받이 위까지 이어지는 옆모습 (z, y)
  const profile = new THREE.CatmullRomCurve3([[-22, -3.5], [-19, 0], [-6, -1.2], [9, -2.4], [17, 1], [21, 12], [24, 27], [27, 41]].map(([z, y]) => new THREE.Vector3(0, y, z)))
  const at = (u: number, v: number) => {
    const p = profile.getPoint(v)
    const back = THREE.MathUtils.smoothstep(v, 0.45, 0.75)
    const round = (1 - Math.abs(v * 2 - 1) ** 7) ** 0.45
    const half = THREE.MathUtils.lerp(23, 20, back) * round
    return new THREE.Vector3(u * half, p.y + u ** 2 * 5 * (1 - back), p.z - u ** 2 * 7 * back)
  }
  const nu = 20
  const nv = 48
  const geo = new THREE.PlaneGeometry(1, 1, nu, nv)
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) geo.attributes.position.setXYZ(j * (nu + 1) + i, ...at((i / nu) * 2 - 1, j / nv).toArray())
  geo.computeVertexNormals()
  const shell = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#cfd8de', transparent: true, opacity: 0.3, roughness: 0.08, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false }))
  const edge = [...Array.from({ length: 49 }, (_, i) => at(-1, i / 48)), ...Array.from({ length: 49 }, (_, i) => at(1, 1 - i / 48))]
  const rim = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge, true), 200, 0.35, 8, true),
    new THREE.MeshStandardMaterial({ color: '#b9c4cb', transparent: true, opacity: 0.6, roughness: 0.1 }),
  )
  group.add(shell, rim)
  const steel = new THREE.MeshStandardMaterial({ color: '#c3c6c9', metalness: 0.9, roughness: 0.25 })
  const ground = FLOOR + 31
  const legs = new THREE.Group()
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      legs.add(rod([[x * 9, -3, z * 9], [x * 21, ground, z * 20]], 0.55, steel))
      legs.add(rod([[x * 9, -3, z * 9], [-x * 14, ground * 0.45, z * 14.5]], 0.32, steel))
      legs.add(rod([[x * 9, -3, z * 9], [x * 14.5, ground * 0.45, -z * 14]], 0.32, steel))
    }
  legs.add(rod([[-9, -3, -9], [9, -3, -9]], 0.5, steel), rod([[-9, -3, 9], [9, -3, 9]], 0.5, steel))
  group.add(solid(legs))
  group.position.set(47, -31, 66)
  group.rotation.y = -0.5
  return group
}

const buildPlant = () => {
  const group = new THREE.Group()
  const pot = new THREE.Mesh(
    new THREE.LatheGeometry([[0, 0], [4.6, 0], [6.6, 1.6], [7.6, 5], [7.2, 9], [5.7, 11.6], [5.1, 11.6], [5, 10.4], [0, 10.4]].map(([x, y]) => new THREE.Vector2(x, y)), 48),
    new THREE.MeshStandardMaterial({ color: '#f1efeb', roughness: 0.4, side: THREE.DoubleSide }),
  )
  const leaf = canvasTexture(512, 512, (c) => {
    c.translate(256, 0)
    // 하트 모양에서 잎맥 사이를 파낸 몬스테라 잎. 잎자루는 아래쪽입니다.
    c.beginPath()
    c.moveTo(0, 14)
    c.bezierCurveTo(130, 70, 235, 210, 218, 345)
    c.bezierCurveTo(205, 470, 70, 520, 0, 430)
    c.bezierCurveTo(-70, 520, -205, 470, -218, 345)
    c.bezierCurveTo(-235, 210, -130, 70, 0, 14)
    const green = c.createLinearGradient(-200, 0, 200, 500)
    green.addColorStop(0, '#4d8a48')
    green.addColorStop(1, '#2a6235')
    c.fillStyle = green
    c.fill()
    c.strokeStyle = '#8fbf7d'
    c.lineWidth = 5
    c.beginPath()
    c.moveTo(0, 30)
    c.lineTo(0, 430)
    c.stroke()
    c.globalCompositeOperation = 'destination-out'
    for (const side of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const y = 130 + i * 76
        c.beginPath()
        c.moveTo(side * 58, y + 34)
        c.quadraticCurveTo(side * 150, y + 6, side * 260, y - 26)
        c.lineTo(side * 260, y + 6)
        c.quadraticCurveTo(side * 150, y + 34, side * 58, y + 34)
        c.fill()
      }
  })
  const leafMat = new THREE.MeshStandardMaterial({ map: leaf, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55 })
  const stemMat = matte('#4c7f43', 0.6)
  for (const [angle, reach, height, size] of [[0.4, 9, 27, 15], [1.7, 11, 21, 13], [2.8, 10, 29, 15], [3.9, 12, 20, 13], [5.1, 9, 24, 14], [5.9, 4, 34, 14]]) {
    const x = Math.cos(angle) * reach
    const z = Math.sin(angle) * reach
    group.add(rod([[0, 9, 0], [x * 0.35, height * 0.65, z * 0.35], [x, height, z]], 0.28, stemMat))
    const geo = new THREE.PlaneGeometry(size, size, 10, 10).translate(0, size * 0.36, 0)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setZ(i, -((pos.getX(i) / size) ** 2) * 4 - (Math.max(0, pos.getY(i)) / size) ** 2 * 5)
    geo.computeVertexNormals()
    const blade = new THREE.Mesh(geo, leafMat)
    blade.position.set(x, height, z)
    blade.rotation.set(-0.95, Math.PI / 2 - angle, 0, 'YXZ')
    // 바깥쪽으로 눕습니다.
    blade.rotation.y += Math.PI
    group.add(blade)
  }
  group.name = 'plant'
  group.add(pot)
  group.position.set(59, 0, -17)
  return solid(group)
}

const buildMouse = () => {
  const group = new THREE.Group()
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 11.5, 0.35, 72), [matte('#a98a68'), matte('#f0ebe2', 0.9), matte('#a98a68')])
  pad.position.y = 0.18
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), matte('#a9bfcf', 0.35))
  shell.scale.set(3.1, 2.5, 5.2)
  shell.position.y = 0.36
  const wheel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 1.4), matte('#6f8494', 0.5))
  wheel.position.set(0, 2.55, -2.3)
  wheel.rotation.x = -0.42
  group.add(pad, shell, wheel)
  group.position.set(37, 0, 9)
  group.rotation.y = 0.12
  return solid(group)
}

/** 책상 다리와 의자 밑이 떠 보이지 않게 바닥에 까는 부드러운 그늘 */
const buildShade = () => {
  const soft = canvasTexture(256, 256, (c) => {
    c.filter = 'blur(26px)'
    c.fillStyle = '#000'
    c.fill(new Path2D('M56 56H200V200H56Z'))
  })
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(290, 190), new THREE.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0.32, depthWrite: false }))
  shade.rotation.x = -Math.PI / 2
  shade.position.set(0, FLOOR + 0.2, -8)
  return shade
}

export const buildRoom = () => new THREE.Group().add(buildShell(), buildShade(), buildPartition(), buildClock(), buildDesk(), buildChair(), buildPlant(), buildMouse())

