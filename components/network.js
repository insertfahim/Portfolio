import * as THREE from 'three'

// One node per million parameters: 108 in the ensemble, 3.5 in the distilled model.
const LAYERS = [8, 20, 26, 26, 20, 8]
const KEPT = [
  [-2.1, 0.5, 0.3],
  [-0.7, -0.6, 0.6],
  [0.7, 0.6, -0.5],
  [2.1, -0.4, 0.2]
].map(p => new THREE.Vector3(...p))
const RADIUS = 0.2
const DURATION = 1.8
const ease = t => t * t * (3 - 2 * t)
const clamp = t => Math.min(1, Math.max(0, t))

function buildNodes() {
  const nodes = []
  LAYERS.forEach((count, layer) => {
    for (let i = 0; i < count; i++) {
      const r = 0.52 * Math.sqrt(i + 0.5)
      const a = i * 2.39996 + layer
      nodes.push({ layer, home: new THREE.Vector3((layer - 2.5) * 1.9, Math.cos(a) * r, Math.sin(a) * r) })
    }
  })
  const starts = LAYERS.map((_, l) => LAYERS.slice(0, l).reduce((a, b) => a + b, 0))
  const kept = [starts[0], starts[2], starts[3], starts[5]]
  return nodes.map((n, i) => {
    const own = kept.indexOf(i)
    const near = KEPT.reduce((best, p, k) => (p.distanceTo(n.home) < KEPT[best].distanceTo(n.home) ? k : best), 0)
    return { ...n, kept: own, goal: KEPT[own >= 0 ? own : near], delay: Math.abs(n.home.x) / 5 }
  })
}

function buildEdges(nodes) {
  return nodes.flatMap((n, i) =>
    nodes
      .map((m, j) => ({ j, layer: m.layer, d: m.home.distanceTo(n.home) }))
      .filter(m => m.layer === n.layer + 1)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .map(m => [i, m.j])
  )
}

const lineGeometry = count => {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 6), 3))
  return g
}

export function createNetwork(canvas, { model, still }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  const world = new THREE.Group()
  scene.add(world, new THREE.HemisphereLight(0xffffff, 0x8090b0, 2.2))
  const sun = new THREE.DirectionalLight(0xffffff, 2.2)
  sun.position.set(3, 5, 6)
  scene.add(sun)

  const nodes = buildNodes()
  const edges = buildEdges(nodes)
  const at = nodes.map(n => n.home.clone())
  const sphere = new THREE.SphereGeometry(RADIUS, 24, 16)
  const matte = () => new THREE.MeshStandardMaterial({ roughness: 0.55 })
  const balls = new THREE.InstancedMesh(sphere, matte(), nodes.length)
  balls.frustumCulled = false
  const ghosts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshBasicMaterial({ depthWrite: false }), nodes.length)
  ghosts.renderOrder = -1
  // The fourth kept node is only half lit, for the .5 in 3.5 million.
  const half = new THREE.Mesh(new THREE.SphereGeometry(RADIUS * 1.012, 24, 16, 0, Math.PI), matte())
  half.rotation.y = -Math.PI / 2
  const wires = new THREE.LineSegments(lineGeometry(edges.length), new THREE.LineBasicMaterial({ transparent: true }))
  const link = new THREE.LineSegments(lineGeometry(3), new THREE.LineBasicMaterial({ transparent: true }))
  wires.frustumCulled = link.frustumCulled = false
  world.add(balls, ghosts, half, wires, link)

  const colors = {}
  const m4 = new THREE.Matrix4()
  const size = new THREE.Vector3()
  const flat = new THREE.Quaternion()
  const tint = new THREE.Color()
  nodes.forEach((n, i) => ghosts.setMatrixAt(i, m4.makeTranslation(n.home)))

  let target = model === 'small' ? 1 : 0
  let progress = still ? target : 0
  let hold = still ? 0 : 1.1
  let dirty = true
  let frame = 0
  let last = 0
  let onScreen = true
  let distance = 13
  let spin = 0
  let drag = null
  world.rotation.set(0.22, -0.5, 0)

  function readTheme() {
    const css = getComputedStyle(document.documentElement)
    for (const name of ['dot', 'lit', 'net', 'soft']) colors[name] = new THREE.Color(css.getPropertyValue(`--${name}`).trim())
    ghosts.material.color.copy(colors.dot)
    half.material.color.copy(colors.dot)
    wires.material.color.copy(colors.soft)
    link.material.color.copy(colors.lit)
    dirty = true
  }

  function layout() {
    nodes.forEach((n, i) => {
      const t = ease(clamp(progress * 1.5 - (1 - n.delay) * 0.5))
      at[i].lerpVectors(n.home, n.goal, t)
      const s = n.kept >= 0 ? 1 + t * 0.9 : 1 - ease(clamp(t * 1.25 - 0.25))
      balls.setMatrixAt(i, m4.compose(at[i], flat, size.setScalar(Math.max(s, 0.0001))))
      balls.setColorAt(i, tint.lerpColors(colors.net, colors.lit, t))
      if (n.kept === 3) {
        half.position.copy(at[i])
        half.scale.setScalar(s)
        half.visible = t > 0.6
      }
    })
    balls.instanceMatrix.needsUpdate = true
    balls.instanceColor.needsUpdate = true
    const p = wires.geometry.attributes.position
    edges.forEach(([a, b], e) => {
      p.setXYZ(e * 2, at[a].x, at[a].y, at[a].z)
      p.setXYZ(e * 2 + 1, at[b].x, at[b].y, at[b].z)
    })
    p.needsUpdate = true
    wires.material.opacity = 0.34 * (1 - progress)
    wires.visible = progress < 0.99
    const q = link.geometry.attributes.position
    const chain = nodes.map((n, i) => [n.kept, i]).filter(([k]) => k >= 0).sort((a, b) => a[0] - b[0])
    for (let k = 0; k < 3; k++) {
      const a = at[chain[k][1]]
      const b = at[chain[k + 1][1]]
      q.setXYZ(k * 2, a.x, a.y, a.z)
      q.setXYZ(k * 2 + 1, b.x, b.y, b.z)
    }
    q.needsUpdate = true
    link.material.opacity = progress * 0.8
    camera.position.z = distance * (1 - 0.36 * ease(progress))
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    distance = Math.max(12.5, 20.5 / camera.aspect)
    camera.updateProjectionMatrix()
    dirty = true
  }

  function tick(now) {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(0.05, (now - last) / 1000 || 0)
    last = now
    if (hold > 0) hold -= dt
    else if (progress !== target) {
      const step = still ? 1 : dt / DURATION
      progress = target > progress ? Math.min(target, progress + step) : Math.max(target, progress - step)
      dirty = true
    }
    if (dirty) layout()
    if (!drag) {
      world.rotation.y += spin + (still ? 0 : dt * 0.16)
      spin *= 0.94
    }
    if (dirty || drag || !still || Math.abs(spin) > 1e-4) renderer.render(scene, camera)
    dirty = false
  }
  const play = () => {
    cancelAnimationFrame(frame)
    if (onScreen && !document.hidden) frame = requestAnimationFrame(tick)
  }

  const down = e => {
    drag = { x: e.clientX, y: e.clientY }
    canvas.setPointerCapture(e.pointerId)
  }
  const move = e => {
    if (!drag) return
    spin = (e.clientX - drag.x) * 0.008
    world.rotation.y += spin
    world.rotation.x = Math.min(1, Math.max(-1, world.rotation.x + (e.clientY - drag.y) * 0.006))
    drag = { x: e.clientX, y: e.clientY }
  }
  const up = () => { drag = null }
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  document.addEventListener('visibilitychange', play)
  const sizes = new ResizeObserver(resize)
  sizes.observe(canvas.parentElement)
  const seen = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; play() })
  seen.observe(canvas)
  const themes = new MutationObserver(readTheme)
  themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  readTheme()
  resize()
  layout()
  play()

  return {
    setModel(next) { target = next === 'small' ? 1 : 0; hold = 0 },
    dispose() {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', play)
      sizes.disconnect(); seen.disconnect(); themes.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      for (const o of [balls, ghosts, half, wires, link]) { o.geometry.dispose(); o.material.dispose() }
      renderer.dispose()
    }
  }
}
