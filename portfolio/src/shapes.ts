/* 3D 모델들이 함께 쓰는 기본 도형과 캔버스 텍스처입니다. 단위는 cm입니다. */
import * as THREE from 'three'

export const roundRect = (w: number, h: number, r: number, cx = 0, cy = 0) => {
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
export const flat = (shape: THREE.Shape) => new THREE.ShapeGeometry(shape, 24)
export const slab = (w: number, h: number, r: number, depth: number, bevel: number) =>
  new THREE.ExtrudeGeometry(roundRect(w - bevel * 2, h - bevel * 2, r), {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 20,
  }).translate(0, 0, bevel)

export const canvasTexture = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d')!)
  const t = new THREE.CanvasTexture(el)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
