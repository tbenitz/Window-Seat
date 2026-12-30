import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import bin from '../assets/detail/bin.glb'
import pot from '../assets/detail/pot.glb'
import grass from '../assets/detail/grass.glb'
import fir from '../assets/detail/fir.glb'
import fern from '../assets/detail/fern.glb'
import rock from '../assets/detail/rock.glb'
import traveler from '../assets/detail/traveler.glb'
import wood from '../assets/detail/wood.jpg'
import grain from '../assets/detail/grain.jpg'
import fabric from '../assets/detail/fabric.jpg'
import hide from '../assets/detail/hide.jpg'
import road from '../assets/detail/road.jpg'
import ground from '../assets/detail/grass.jpg'
import cliff from '../assets/detail/cliff.jpg'

const textureLoader = new T.TextureLoader(),
  loader = new GLTFLoader()
export const maps = {},
  models = {}
const materials = Object.entries({ wood, grain, fabric, hide, road, ground, cliff }).map(
  async ([id, url]) => {
    let t
    const loaded = new Promise((resolve, reject) => {
      t = maps[id] = textureLoader.load(url, resolve, undefined, reject)
    })
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 2
    if (id === 'road') t.colorSpace = T.SRGBColorSpace
    if (id === 'hide' || id === 'fabric') t.repeat.set(3, 3)
    await loaded
  },
)
const props = Object.entries({ bin, pot, grass, fir, fern, rock, traveler }).map(async ([id, url]) => {
  const { scene } = await loader.loadAsync(url)
  const bounds = new T.Box3().setFromObject(scene),
    size = bounds.getSize(new T.Vector3())
  scene.position.sub(bounds.getCenter(new T.Vector3()))
  scene.position.y += size.y * 0.5
  const g = (models[id] = new T.Group())
  g.add(scene)
  g.scale.setScalar(1 / (id === 'bin' ? Math.max(size.x, size.z) : size.y))
  g.updateMatrixWorld(true)
})
export const ready = Promise.all([...props, ...materials])

// Bake each primitive once. Reuse its instance buffer over the whole route.
export function roadside(root, bend) {
  const groups = [],
    o = new T.Object3D()
  function batch(id, count, height, x) {
    const meshes = []
    models[id].traverse((n) => {
      if (!n.isMesh) return
      const geometry = n.geometry.clone().applyMatrix4(n.matrixWorld)
      const mat = n.material
      if (['fir', 'fern', 'grass'].includes(id)) {
        mat.side = T.DoubleSide
        if (mat.transparent || mat.alphaTest) {
          mat.transparent = false
          mat.alphaTest = 0.37
          mat.depthWrite = true
        }
      }
      const m = new T.InstancedMesh(geometry, mat, count)
      m.frustumCulled = false
      m.instanceMatrix.setUsage(T.DynamicDrawUsage)
      meshes.push(m)
      root.add(m)
    })
    groups.push({ id, count, height, x, meshes })
  }
  batch('grass', 144, 0.44, 8.55)
  batch('fern', 18, 0.76, 9.13)
  batch('rock', 14, 1.05, 9.67)
  batch('fir', 18, 11, 11.6)
  batch('traveler', 6, 1.77, 9.05)
  return (s, city) => {
    const dry = [6, 16].includes(s.region),
      pine = [0, 1, 3, 7, 17, 19].includes(s.region)
    for (const { id, count, height, x, meshes } of groups) {
      const person = id === 'traveler'
      const show =
        s.kind !== 'plane' &&
        s.tunnel < 0.12 &&
        (person ? city && s.kind !== 'train' : !city && (id === 'rock' || (!dry && (id !== 'fir' || pine))))
      let k = 0
      if (show)
        for (let j = 0; j < count; j++) {
          const u = (j * 0.618034 + x) % 1,
            side = j % 2 ? 1 : -1
          if (u > (person ? s.passengers : id === 'rock' ? 1 : s.forest)) continue
          const z = ((s.distance + ((j + u * 0.8) * 144) / count + x * 9) % 144) - 72
          const fade = T.MathUtils.smoothstep(71 - Math.abs(z), 0, 17)
          if (!fade || (s.quality === 0 && Math.abs(z) > 38)) continue
          const h = height * (person ? 0.94 + 0.1 * u : 0.62 + 0.77 * u)
          o.position.set(
            bend(s.distance, z) + side * (x + u * 0.48),
            (person ? 0.06 : -0.19) - h * (1 - fade),
            z,
          )
          o.rotation.y = person ? -side * 1.42 + u * 0.4 : j * 2.4
          o.scale.setScalar(h)
          o.updateMatrix()
          for (const m of meshes) m.setMatrixAt(k, o.matrix)
          k++
        }
      for (const m of meshes) {
        m.count = k
        m.visible = k > 0
        if (k) m.instanceMatrix.needsUpdate = true
      }
    }
  }
}
