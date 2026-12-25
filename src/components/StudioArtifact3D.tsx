import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import {
  EASE_EDITORIAL,
  ScrollTrigger,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from '../lib/gsap'

interface LayerSpec {
  label: string
  value: string
}

interface PipelineLayer {
  index: number
  code: string
  title: string
  shortBadge: string
  stageLabel: string
  headline: string
  summary: string
  specs: LayerSpec[]
  preset: {
    explode: number
    orbitAngle: number
    cameraElev: number
    cameraDist: number
    lookAtY: number
  }
}

const PIPELINE_LAYERS: readonly PipelineLayer[] = [
  {
    index: 0,
    code: '01',
    title: 'Prompt & Kịch bản',
    shortBadge: '1 câu ý tưởng',
    stageLabel: 'TẦNG 01 / 04 · PROMPT & KỊCH BẢN',
    headline: 'Khởi tạo từ 1 câu prompt tiếng Việt',
    summary:
      'AI đọc hướng dẫn SKILL.md, tự kiểm chứng mốc sự kiện, chia hồi kể chuyện và chốt khung cảnh kèm phụ đề trước khi dựng hình.',
    specs: [
      { label: 'Đầu vào', value: '1 câu prompt hoặc audio thu sẵn' },
      { label: 'Tương thích', value: 'Antigravity · Claude Code · Cursor · Codex' },
      { label: 'Đầu ra tầng 1', value: 'Kịch bản phân hồi & mốc từng câu' },
    ],
    preset: {
      explode: 0.45,
      orbitAngle: -0.48,
      cameraElev: 2.35,
      cameraDist: 8.95,
      lookAtY: -0.68,
    },
  },
  {
    index: 1,
    code: '02',
    title: 'Three.js & Motion Engine',
    shortBadge: 'Ngoại tuyến 30/60fps',
    stageLabel: 'TẦNG 02 / 04 · THREE.JS & MOTION ENGINE',
    headline: 'Dựng cảnh 3D/2.5D & chữ động ngay trên máy',
    summary:
      'Đóng gói sẵn engine Three.js, Rough.js và spring/blur 60fps cùng bộ font Be Vietnam Pro ngoại tuyến — không cần Blender hay CapCut.',
    specs: [
      { label: 'Đồ họa', value: 'Three.js 3D · 2.5D Diorama · Bento 60fps' },
      { label: 'Kiểu chữ', value: 'Be Vietnam Pro tích hợp sẵn trong ZIP' },
      { label: 'Kiểm duyệt', value: 'Proof Gate 12 khung hình trước render' },
    ],
    preset: {
      explode: 0.78,
      orbitAngle: -0.08,
      cameraElev: 2.15,
      cameraDist: 8.75,
      lookAtY: -0.22,
    },
  },
  {
    index: 2,
    code: '03',
    title: 'Giọng đọc & -14 LUFS',
    shortBadge: 'Tiếng Việt · CC0',
    stageLabel: 'TẦNG 03 / 04 · GIỌNG ĐỌC & -14 LUFS',
    headline: 'Audio-First tiếng Việt, tự ducking chuẩn phát sóng',
    summary:
      'Tạo giọng đọc tiếng Việt căn mốc từng từ, phối nhạc nền & Foley SFX bản quyền CC0, tự hạ nhạc khi có lời và chuẩn hóa -14.0 LUFS.',
    specs: [
      { label: 'Giọng đọc', value: 'Edge-TTS tiếng Việt hoặc thu âm rời' },
      { label: 'Nhạc & SFX', value: '100% CC0 đóng gói sẵn trong Skill' },
      { label: 'Âm lượng', value: 'EBU R128 · -14.0 LUFS · chống vỡ tiếng' },
    ],
    preset: {
      explode: 0.94,
      orbitAngle: 0.28,
      cameraElev: 2.2,
      cameraDist: 8.75,
      lookAtY: 0.28,
    },
  },
  {
    index: 3,
    code: '04',
    title: 'Video 9:16 Master',
    shortBadge: '1080×1920 QA',
    stageLabel: 'TẦNG 04 / 04 · VIDEO 9:16 MASTER',
    headline: 'Xuất bản MP4 1080×1920 qua cổng kiểm định QA',
    summary:
      'Đóng gói trọn bộ video Master chuẩn màu BT.709 (30fps hoặc 60fps), ảnh bìa Cover, phụ đề SRT và tự kiểm tra hình tiếng trước khi đăng.',
    specs: [
      { label: 'Định dạng', value: 'MP4 1080×1920 (9:16) · BT.709 · CFR' },
      { label: 'Tệp bàn giao', value: 'Video Master · Cover · SRT · Metadata' },
      { label: 'Kiểm định', value: 'Script QA tự động soát khung hình & âm thanh' },
    ],
    preset: {
      explode: 1.0,
      orbitAngle: 0.56,
      cameraElev: 2.45,
      cameraDist: 9.25,
      lookAtY: 0.72,
    },
  },
] as const

interface RigValues {
  explode: number
  orbitAngle: number
  cameraElev: number
  cameraDist: number
  lookAtY: number
  focusIndex: number
}

interface EqualizerBarHandle {
  bar: THREE.Mesh
  cap: THREE.Mesh
  baseHeight: number
  phase: number
  speed: number
}

interface LayerVisualHandle {
  group: THREE.Group
  assembledY: number
  explodedY: number
  baseRotY: number
  explodedRotY: number
  accentMaterials: THREE.MeshStandardMaterial[]
  lineMaterials: THREE.LineBasicMaterial[]
}

function createRoundedSlabShape(width: number, depth: number, radius: number): THREE.Shape {
  const hw = width / 2
  const hd = depth / 2
  const r = Math.min(radius, hw * 0.4, hd * 0.4)
  const shape = new THREE.Shape()
  shape.moveTo(-hw + r, -hd)
  shape.lineTo(hw - r, -hd)
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r)
  shape.lineTo(hw, hd - r)
  shape.quadraticCurveTo(hw, hd, hw - r, hd)
  shape.lineTo(-hw + r, hd)
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r)
  shape.lineTo(-hw, -hd + r)
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd)
  return shape
}

function buildWarmStudioEnvironment(renderer: THREE.WebGLRenderer): {
  pmremGenerator: THREE.PMREMGenerator
  renderTarget: THREE.WebGLRenderTarget
} {
  const pmremGenerator = new THREE.PMREMGenerator(renderer)
  pmremGenerator.compileEquirectangularShader()

  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x0d0d0c)

  const tempGeos: THREE.BufferGeometry[] = []
  const tempMats: THREE.Material[] = []

  const addSoftbox = (
    w: number,
    h: number,
    color: number,
    position: [number, number, number],
    lookAt: [number, number, number],
  ) => {
    const geo = new THREE.PlaneGeometry(w, h)
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(position[0], position[1], position[2])
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2])
    envScene.add(mesh)
    tempGeos.push(geo)
    tempMats.push(mat)
  }

  // Warm cream & brushed-gold studio softboxes (zero neon purple/cyan)
  addSoftbox(10, 7, 0xf6ebd6, [6.5, 6.8, 5.5], [0, 0, 0])
  addSoftbox(8, 9, 0xe4b262, [-7.2, 3.2, -3.5], [0, 0, 0])
  addSoftbox(9, 4, 0xc79244, [4.8, 1.2, -7.4], [0, 0, 0])
  addSoftbox(12, 12, 0x4b4842, [0, 9.5, 0], [0, 0, 0])
  addSoftbox(6, 5, 0x35312b, [-3.0, -5.5, 5.0], [0, 0, 0])

  const renderTarget = pmremGenerator.fromScene(envScene, 0.04)

  tempGeos.forEach((g) => g.dispose())
  tempMats.forEach((m) => m.dispose())

  return { pmremGenerator, renderTarget }
}

function disposeObject3D(root: THREE.Object3D) {
  const disposedGeometries = new Set<THREE.BufferGeometry>()
  const disposedMaterials = new Set<THREE.Material>()

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (mesh.geometry && !disposedGeometries.has(mesh.geometry)) {
      disposedGeometries.add(mesh.geometry)
      mesh.geometry.dispose()
    }
    const rawMaterial = (mesh as { material?: THREE.Material | THREE.Material[] }).material
    if (Array.isArray(rawMaterial)) {
      rawMaterial.forEach((mat) => {
        if (mat && !disposedMaterials.has(mat)) {
          disposedMaterials.add(mat)
          mat.dispose()
        }
      })
    } else if (rawMaterial && !disposedMaterials.has(rawMaterial)) {
      disposedMaterials.add(rawMaterial)
      rawMaterial.dispose()
    }
  })
}

function FallbackExplodedDiagram({
  activeLayer,
  onSelectLayer,
}: {
  activeLayer: number
  onSelectLayer: (index: number) => void
}) {
  const offsets = [72, 24, -24, -76]
  return (
    <div className="flex h-full w-full items-center justify-center px-6 py-8">
      <svg
        viewBox="0 0 420 380"
        className="h-full max-h-[360px] w-full max-w-[420px]"
        role="img"
        aria-label="Sơ đồ 4 tầng kiến trúc AI Skill ThangHocIT"
      >
        {/* Architectural rings */}
        <ellipse
          cx="210"
          cy="318"
          rx="138"
          ry="34"
          fill="none"
          stroke="rgba(234,224,204,0.16)"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="318"
          rx="96"
          ry="22"
          fill="none"
          stroke="rgba(212,163,89,0.28)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Vertical guide filaments */}
        <line x1="120" y1="88" x2="120" y2="304" stroke="rgba(212,163,89,0.2)" strokeDasharray="3 4" />
        <line x1="300" y1="88" x2="300" y2="304" stroke="rgba(212,163,89,0.2)" strokeDasharray="3 4" />

        {PIPELINE_LAYERS.map((layer) => {
          const isActive = activeLayer === layer.index
          const cy = 200 + offsets[layer.index]
          return (
            <g
              key={layer.code}
              onClick={() => onSelectLayer(layer.index)}
              className="cursor-pointer transition-transform duration-300"
              style={{
                transform: isActive ? 'translateY(-4px)' : 'translateY(0px)',
              }}
            >
              {layer.index === 3 ? (
                <>
                  {/* Vertical 9:16 monolith */}
                  <rect
                    x="176"
                    y={cy - 68}
                    width="68"
                    height="120"
                    rx="4"
                    fill={isActive ? 'rgba(212,163,89,0.16)' : 'rgba(27,27,26,0.92)'}
                    stroke={isActive ? '#D4A359' : 'rgba(234,224,204,0.35)'}
                    strokeWidth={isActive ? '1.8' : '1.1'}
                  />
                  <rect
                    x="184"
                    y={cy - 58}
                    width="52"
                    height="100"
                    fill="none"
                    stroke="rgba(234,224,204,0.28)"
                    strokeWidth="0.8"
                  />
                  <line
                    x1="192"
                    y1={cy + 26}
                    x2="228"
                    y2={cy + 26}
                    stroke="#D4A359"
                    strokeWidth="2.5"
                  />
                </>
              ) : (
                <>
                  <polygon
                    points={`210,${cy - 28} 308,${cy} 210,${cy + 28} 112,${cy}`}
                    fill={isActive ? 'rgba(212,163,89,0.16)' : '#1b1b1a'}
                    stroke={isActive ? '#D4A359' : 'rgba(234,224,204,0.26)'}
                    strokeWidth={isActive ? '1.8' : '1.1'}
                  />
                  {layer.index === 0 && (
                    <>
                      <line x1="176" y1={cy - 4} x2="244" y2={cy - 4} stroke="#EAE0CC" strokeWidth="2.2" />
                      <line x1="184" y1={cy + 6} x2="232" y2={cy + 6} stroke="rgba(234,224,204,0.55)" strokeWidth="1.8" />
                    </>
                  )}
                  {layer.index === 1 && (
                    <polygon
                      points={`210,${cy - 18} 234,${cy} 210,${cy + 18} 186,${cy}`}
                      fill="none"
                      stroke="#D4A359"
                      strokeWidth="1.4"
                    />
                  )}
                  {layer.index === 2 && (
                    <g stroke="#D4A359" strokeWidth="3" strokeLinecap="square">
                      <line x1="178" y1={cy + 8} x2="178" y2={cy - 6} />
                      <line x1="194" y1={cy + 8} x2="194" y2={cy - 16} />
                      <line x1="210" y1={cy + 8} x2="210" y2={cy - 22} />
                      <line x1="226" y1={cy + 8} x2="226" y2={cy - 14} />
                      <line x1="242" y1={cy + 8} x2="242" y2={cy - 5} />
                    </g>
                  )}
                </>
              )}
              <text
                x="324"
                y={cy + 4}
                fill={isActive ? '#D4A359' : '#9a948a'}
                fontSize="11"
                fontFamily="var(--font-sans)"
                fontWeight={isActive ? 600 : 400}
              >
                {layer.code}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function StudioArtifact3D() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const pinStageRef = useRef<HTMLDivElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)

  const [activeLayer, setActiveLayer] = useState<number>(0)
  const [webglFailed, setWebglFailed] = useState<boolean>(false)
  const [isDesktopPinned, setIsDesktopPinned] = useState<boolean>(false)

  // Shared mutable rigs bridged cleanly between GSAP choreography and Three.js loop
  const scrollStateRef = useRef<RigValues>({
    explode: 0.34,
    orbitAngle: -0.48,
    cameraElev: 2.35,
    cameraDist: 9.15,
    lookAtY: -0.55,
    focusIndex: 0,
  })

  const inspectStateRef = useRef<RigValues>({
    explode: PIPELINE_LAYERS[0].preset.explode,
    orbitAngle: PIPELINE_LAYERS[0].preset.orbitAngle,
    cameraElev: PIPELINE_LAYERS[0].preset.cameraElev,
    cameraDist: PIPELINE_LAYERS[0].preset.cameraDist,
    lookAtY: PIPELINE_LAYERS[0].preset.lookAtY,
    focusIndex: 0,
  })

  const pointerRigRef = useRef({ x: 0, y: 0 })
  const manualModeRef = useRef<boolean>(true)
  const desktopScrollActiveRef = useRef<boolean>(false)
  const manualAnchorProgressRef = useRef<number>(0)
  const lastScrollProgressRef = useRef<number>(0)
  const activeLayerRef = useRef<number>(0)
  const renderOnceRef = useRef<(() => void) | null>(null)

  // Sync ref with state
  activeLayerRef.current = activeLayer

  // 1) Three.js scene lifecycle, ResizeObserver, IntersectionObserver pause, clean disposal
  useEffect(() => {
    const canvas = canvasRef.current
    const viewport = viewportRef.current
    if (!canvas || !viewport) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglFailed(true)
      return
    }

    const reducedMotion = prefersReducedMotion()

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    renderer.outputColorSpace = THREE.SRGBColorSpace

    const scene = new THREE.Scene()
    const { pmremGenerator, renderTarget: envRenderTarget } = buildWarmStudioEnvironment(renderer)
    scene.environment = envRenderTarget.texture

    const camera = new THREE.PerspectiveCamera(36, 1.33, 0.1, 60)
    camera.position.set(0, 2.25, 8.65)

    // Warm dark studio lighting (cream + brushed gold only)
    const hemiLight = new THREE.HemisphereLight(0xeae0cc, 0x161513, 0.85)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xeae0cc, 2.2)
    keyLight.position.set(5.6, 8.4, 6.2)
    scene.add(keyLight)

    const goldRimLight = new THREE.DirectionalLight(0xd4a359, 2.7)
    goldRimLight.position.set(-6.4, 4.4, -4.8)
    scene.add(goldRimLight)

    const underFillLight = new THREE.PointLight(0xd4a359, 1.45, 14)
    underFillLight.position.set(2.4, -2.1, 3.8)
    scene.add(underFillLight)

    const focusSpotLight = new THREE.PointLight(0xeae0cc, 1.8, 7.5)
    focusSpotLight.position.set(1.8, -0.6, 2.8)
    scene.add(focusSpotLight)

    // Root artifact rig (receives gentle pointer parallax + ambient breathing)
    const artifactRoot = new THREE.Group()
    scene.add(artifactRoot)

    // Shared dark studio architectural materials
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x1b1b1a,
      metalness: 0.36,
      roughness: 0.48,
    })
    const darkInsetMat = new THREE.MeshStandardMaterial({
      color: 0x111110,
      metalness: 0.45,
      roughness: 0.38,
    })
    const makeGoldAccentMat = () =>
      new THREE.MeshStandardMaterial({
        color: 0xd4a359,
        metalness: 0.86,
        roughness: 0.25,
        emissive: 0x6b4b18,
        emissiveIntensity: 0.22,
      })
    const makeCreamAccentMat = () =>
      new THREE.MeshStandardMaterial({
        color: 0xeae0cc,
        metalness: 0.14,
        roughness: 0.3,
        emissive: 0xeae0cc,
        emissiveIntensity: 0.18,
      })

    // ---- ARCHITECTURAL STUDIO PEDESTAL & GRID RINGS ----
    const baseGroup = new THREE.Group()
    baseGroup.position.y = -2.44
    artifactRoot.add(baseGroup)

    const plinthDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(2.45, 2.55, 0.045, 64),
      new THREE.MeshStandardMaterial({
        color: 0x121211,
        metalness: 0.35,
        roughness: 0.65,
      }),
    )
    baseGroup.add(plinthDisc)

    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0xd4a359,
      metalness: 0.85,
      roughness: 0.3,
      transparent: true,
      opacity: 0.55,
    })
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.14, 0.011, 12, 96), outerRingMat)
    outerRing.rotation.x = Math.PI / 2
    outerRing.position.y = 0.03
    baseGroup.add(outerRing)

    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0xeae0cc,
      metalness: 0.25,
      roughness: 0.4,
      transparent: true,
      opacity: 0.28,
    })
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.007, 10, 84), innerRingMat)
    innerRing.rotation.x = Math.PI / 2
    innerRing.position.y = 0.032
    baseGroup.add(innerRing)

    // 36 precision lens-aperture tick marks + architectural crosshairs
    const tickPositions: number[] = []
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2
      const r0 = i % 9 === 0 ? 2.2 : 2.26
      const r1 = i % 9 === 0 ? 2.48 : 2.38
      tickPositions.push(Math.cos(a) * r0, 0.034, Math.sin(a) * r0)
      tickPositions.push(Math.cos(a) * r1, 0.034, Math.sin(a) * r1)
    }
    const tickGeo = new THREE.BufferGeometry()
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3))
    const tickLines = new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({ color: 0xeae0cc, transparent: true, opacity: 0.24 }),
    )
    baseGroup.add(tickLines)

    const crosshairGeo = new THREE.BufferGeometry()
    crosshairGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [-2.75, 0.032, 0, 2.75, 0.032, 0, 0, 0.032, -2.75, 0, 0.032, 2.75],
        3,
      ),
    )
    const crosshairLines = new THREE.LineSegments(
      crosshairGeo,
      new THREE.LineBasicMaterial({ color: 0xeae0cc, transparent: true, opacity: 0.14 }),
    )
    baseGroup.add(crosshairLines)

    // Vertical blueprint alignment filaments connecting the 4 corners during explosion
    const filamentPositions: number[] = []
    const cornerOffset = 1.06
    const corners: [number, number][] = [
      [-cornerOffset, -cornerOffset],
      [cornerOffset, -cornerOffset],
      [cornerOffset, cornerOffset],
      [-cornerOffset, cornerOffset],
    ]
    corners.forEach(([cx, cz]) => {
      filamentPositions.push(cx, -2.34, cz, cx, 2.1, cz)
    })
    const filamentGeo = new THREE.BufferGeometry()
    filamentGeo.setAttribute('position', new THREE.Float32BufferAttribute(filamentPositions, 3))
    const filamentMat = new THREE.LineBasicMaterial({
      color: 0xd4a359,
      transparent: true,
      opacity: 0.2,
    })
    const alignmentFilaments = new THREE.LineSegments(filamentGeo, filamentMat)
    artifactRoot.add(alignmentFilaments)

    const layerHandles: LayerVisualHandle[] = []

    // =========================================================================
    // LAYER 1: 01 · Prompt & Kịch bản (Chamfered Obsidian Slab + Etched Bars)
    // =========================================================================
    const layer1Group = new THREE.Group()
    const layer1GoldMat = makeGoldAccentMat()
    const layer1CreamMat = makeCreamAccentMat()
    const layer1LineMat = new THREE.LineBasicMaterial({
      color: 0xd4a359,
      transparent: true,
      opacity: 0.72,
    })

    const slabShape = createRoundedSlabShape(2.26, 2.26, 0.14)
    const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.048,
      bevelSize: 0.052,
      bevelSegments: 2,
    })
    slabGeo.rotateX(-Math.PI / 2)
    slabGeo.center()

    const slabMesh = new THREE.Mesh(slabGeo, obsidianMat)
    layer1Group.add(slabMesh)

    const slabEdges = new THREE.LineSegments(new THREE.EdgesGeometry(slabGeo, 24), layer1LineMat)
    slabEdges.scale.setScalar(1.003)
    layer1Group.add(slabEdges)

    // Gold perimeter chamfer trim around the slab waist
    const trimFrameShape = createRoundedSlabShape(2.38, 2.38, 0.15)
    const trimHole = createRoundedSlabShape(2.28, 2.28, 0.12)
    trimFrameShape.holes.push(trimHole)
    const trimGeo = new THREE.ExtrudeGeometry(trimFrameShape, {
      depth: 0.036,
      bevelEnabled: false,
    })
    trimGeo.rotateX(-Math.PI / 2)
    trimGeo.center()
    const trimMesh = new THREE.Mesh(trimGeo, layer1GoldMat)
    trimMesh.position.y = 0.02
    layer1Group.add(trimMesh)

    // Recessed script inlay deck
    const deckInset = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.03, 1.56), darkInsetMat)
    deckInset.position.y = 0.115
    layer1Group.add(deckInset)

    // Etched cream prompt-line bar indicators (4 asymmetric script bars + breathing gold cursor)
    const barConfigs = [
      { width: 1.24, z: -0.44, xOffset: -0.14 },
      { width: 0.94, z: -0.15, xOffset: -0.29 },
      { width: 1.38, z: 0.14, xOffset: -0.07 },
      { width: 0.72, z: 0.43, xOffset: -0.4 },
    ]
    barConfigs.forEach((cfg) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(cfg.width, 0.028, 0.11), layer1CreamMat)
      bar.position.set(cfg.xOffset, 0.142, cfg.z)
      layer1Group.add(bar)
    })

    const promptCursor = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.11), layer1GoldMat)
    promptCursor.position.set(0.08, 0.148, 0.43)
    layer1Group.add(promptCursor)

    // 4 machined gold alignment pins at slab corners
    const pinGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.09, 16)
    corners.forEach(([cx, cz]) => {
      const pin = new THREE.Mesh(pinGeo, layer1GoldMat)
      pin.position.set(cx * 0.94, 0.14, cz * 0.94)
      layer1Group.add(pin)
    })

    artifactRoot.add(layer1Group)
    layerHandles.push({
      group: layer1Group,
      assembledY: -1.62,
      explodedY: -2.02,
      baseRotY: 0.12,
      explodedRotY: 0.24,
      accentMaterials: [layer1GoldMat, layer1CreamMat],
      lineMaterials: [layer1LineMat],
    })

    // =========================================================================
    // LAYER 2: 02 · Three.js & Motion Engine (Wireframe Core + Orbiting Ring)
    // =========================================================================
    const layer2Group = new THREE.Group()
    const layer2GoldMat = makeGoldAccentMat()
    const layer2CreamMat = makeCreamAccentMat()
    const layer2GoldWireMat = new THREE.LineBasicMaterial({
      color: 0xd4a359,
      transparent: true,
      opacity: 0.92,
    })
    const layer2CreamWireMat = new THREE.LineBasicMaterial({
      color: 0xeae0cc,
      transparent: true,
      opacity: 0.56,
    })

    // Open architectural square aperture chassis
    const railLongGeo = new THREE.BoxGeometry(2.14, 0.09, 0.14)
    const railShortGeo = new THREE.BoxGeometry(0.14, 0.09, 1.86)
    const railN = new THREE.Mesh(railLongGeo, obsidianMat)
    railN.position.set(0, 0, -1.0)
    const railS = new THREE.Mesh(railLongGeo, obsidianMat)
    railS.position.set(0, 0, 1.0)
    const railW = new THREE.Mesh(railShortGeo, obsidianMat)
    railW.position.set(-1.0, 0, 0)
    const railE = new THREE.Mesh(railShortGeo, obsidianMat)
    railE.position.set(1.0, 0, 0)
    layer2Group.add(railN, railS, railW, railE)

    const chassisTempBox = new THREE.BoxGeometry(2.16, 0.095, 2.16)
    const chassisBorderGeo = new THREE.EdgesGeometry(chassisTempBox)
    chassisTempBox.dispose()
    const chassisEdges = new THREE.LineSegments(chassisBorderGeo, layer2CreamWireMat)
    layer2Group.add(chassisEdges)

    // Precision geometric engine core
    const engineCoreGroup = new THREE.Group()
    const coreSolidGeo = new THREE.IcosahedronGeometry(0.34, 0)
    const coreSolid = new THREE.Mesh(coreSolidGeo, darkInsetMat)
    engineCoreGroup.add(coreSolid)

    const coreGoldWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreSolidGeo),
      layer2GoldWireMat,
    )
    coreGoldWire.scale.setScalar(1.03)
    engineCoreGroup.add(coreGoldWire)

    const outerCoreGeo = new THREE.OctahedronGeometry(0.48, 0)
    const outerCoreWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(outerCoreGeo),
      layer2CreamWireMat,
    )
    outerCoreGeo.dispose()
    engineCoreGroup.add(outerCoreWire)
    layer2Group.add(engineCoreGroup)

    // Tilted brushed-gold orbiting ring + 4 orbital satellite nodes
    const orbitRingGroup = new THREE.Group()
    orbitRingGroup.rotation.z = 0.3
    orbitRingGroup.rotation.x = 0.2
    const goldOrbitTorus = new THREE.Mesh(
      new THREE.TorusGeometry(0.78, 0.026, 16, 84),
      layer2GoldMat,
    )
    goldOrbitTorus.rotation.x = Math.PI / 2
    orbitRingGroup.add(goldOrbitTorus)

    const nodeGeo = new THREE.OctahedronGeometry(0.052, 0)
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? layer2CreamMat : layer2GoldMat)
      node.position.set(Math.cos(a) * 0.78, 0, Math.sin(a) * 0.78)
      orbitRingGroup.add(node)
    }
    layer2Group.add(orbitRingGroup)

    // Secondary counter-orbit cream hairline gimbal
    const gimbalRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.008, 10, 72),
      layer2CreamMat,
    )
    gimbalRing.rotation.x = Math.PI / 2
    layer2Group.add(gimbalRing)

    artifactRoot.add(layer2Group)
    layerHandles.push({
      group: layer2Group,
      assembledY: -0.84,
      explodedY: -0.92,
      baseRotY: -0.08,
      explodedRotY: -0.22,
      accentMaterials: [layer2GoldMat, layer2CreamMat],
      lineMaterials: [layer2GoldWireMat, layer2CreamWireMat],
    })

    // =========================================================================
    // LAYER 3: 03 · Giọng đọc & -14 LUFS (Animated Metallic-Gold Equalizer)
    // =========================================================================
    const layer3Group = new THREE.Group()
    const layer3GoldMat = makeGoldAccentMat()
    const layer3CreamMat = makeCreamAccentMat()
    const layer3LineMat = new THREE.LineBasicMaterial({
      color: 0xd4a359,
      transparent: true,
      opacity: 0.65,
    })

    const eqBaseShape = createRoundedSlabShape(2.14, 1.54, 0.12)
    const eqBaseGeo = new THREE.ExtrudeGeometry(eqBaseShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.028,
      bevelSegments: 2,
    })
    eqBaseGeo.rotateX(-Math.PI / 2)
    eqBaseGeo.center()
    const eqBaseMesh = new THREE.Mesh(eqBaseGeo, obsidianMat)
    layer3Group.add(eqBaseMesh)

    const eqBaseEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(eqBaseGeo, 25),
      layer3LineMat,
    )
    eqBaseEdges.scale.setScalar(1.003)
    layer3Group.add(eqBaseEdges)

    // Twin horizontal -14 LUFS ceiling threshold rails
    const thresholdRailGeo = new THREE.CylinderGeometry(0.009, 0.009, 1.88, 10)
    thresholdRailGeo.rotateZ(Math.PI / 2)
    const frontRail = new THREE.Mesh(thresholdRailGeo, layer3CreamMat)
    frontRail.position.set(0, 0.44, 0.44)
    const backRail = new THREE.Mesh(thresholdRailGeo, layer3CreamMat)
    backRail.position.set(0, 0.44, -0.44)
    layer3Group.add(frontRail, backRail)

    // Support posts for threshold rails
    const railPostGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.42, 10)
    const railPostCoords: [number, number][] = [
      [-0.92, 0.44],
      [0.92, 0.44],
      [-0.92, -0.44],
      [0.92, -0.44],
    ]
    railPostCoords.forEach(([px, pz]) => {
      const post = new THREE.Mesh(railPostGeo, layer3GoldMat)
      post.position.set(px, 0.24, pz)
      layer3Group.add(post)
    })

    // 11 metallic-gold vertical equalizer bars + cream peak caps
    const eqBars: EqualizerBarHandle[] = []
    const eqUnitBarGeo = new THREE.BoxGeometry(0.095, 1.0, 0.22)
    // Shift origin to bottom so scaling Y grows cleanly upward from the plate
    eqUnitBarGeo.translate(0, 0.5, 0)
    const eqCapGeo = new THREE.BoxGeometry(0.098, 0.024, 0.226)

    const envelopeHeights = [0.16, 0.25, 0.35, 0.45, 0.52, 0.57, 0.51, 0.42, 0.32, 0.24, 0.16]
    const barCount = envelopeHeights.length
    const barSpacing = 0.155
    for (let i = 0; i < barCount; i++) {
      const xPos = (i - (barCount - 1) / 2) * barSpacing
      const baseHeight = envelopeHeights[i]
      const bar = new THREE.Mesh(eqUnitBarGeo, layer3GoldMat)
      bar.position.set(xPos, 0.065, 0)
      bar.scale.y = baseHeight
      layer3Group.add(bar)

      const cap = new THREE.Mesh(eqCapGeo, layer3CreamMat)
      cap.position.set(xPos, 0.065 + baseHeight + 0.036, 0)
      layer3Group.add(cap)

      eqBars.push({
        bar,
        cap,
        baseHeight,
        phase: i * 0.65,
        speed: 1.7 + (i % 3) * 0.42,
      })
    }

    artifactRoot.add(layer3Group)
    layerHandles.push({
      group: layer3Group,
      assembledY: -0.14,
      explodedY: 0.18,
      baseRotY: 0.06,
      explodedRotY: 0.16,
      accentMaterials: [layer3GoldMat, layer3CreamMat],
      lineMaterials: [layer3LineMat],
    })

    // =========================================================================
    // LAYER 4: 04 · Video 9:16 Master (Vertical 9:16 Crystal Display Monolith)
    // =========================================================================
    const layer4Group = new THREE.Group()
    const layer4GoldMat = makeGoldAccentMat()
    const layer4CreamMat = makeCreamAccentMat()
    const layer4LineMat = new THREE.LineBasicMaterial({
      color: 0xeae0cc,
      transparent: true,
      opacity: 0.46,
    })

    // Low architectural mounting plinth under the vertical monolith
    const mountPlinth = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 0.44), obsidianMat)
    mountPlinth.position.y = -0.8
    layer4Group.add(mountPlinth)

    const mountGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 0.48), layer4GoldMat)
    mountGoldTrim.position.y = -0.84
    layer4Group.add(mountGoldTrim)

    // Exact 9:16 vertical crystal glass monolith (0.855 x 1.52 = 9:16)
    const monolithW = 0.855
    const monolithH = 1.52
    const monolithD = 0.09
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d1c1a,
      metalness: 0.12,
      roughness: 0.09,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.72,
      sheenRoughness: 0.28,
      sheenColor: new THREE.Color(0xeae0cc),
      reflectivity: 0.95,
      transparent: true,
      opacity: 0.84,
      envMapIntensity: 1.65,
    })
    const crystalSlab = new THREE.Mesh(
      new THREE.BoxGeometry(monolithW, monolithH, monolithD),
      crystalMat,
    )
    crystalSlab.position.y = 0.02
    layer4Group.add(crystalSlab)

    // Precision brushed-gold 9:16 outer bezel frame (4 mitered perimeter bars)
    const bezelThick = 0.034
    const bezelDepth = monolithD + 0.02
    const bezelTop = new THREE.Mesh(
      new THREE.BoxGeometry(monolithW + bezelThick * 2, bezelThick, bezelDepth),
      layer4GoldMat,
    )
    bezelTop.position.y = 0.02 + monolithH / 2 + bezelThick / 2

    const bezelBottom = new THREE.Mesh(
      new THREE.BoxGeometry(monolithW + bezelThick * 2, bezelThick, bezelDepth),
      layer4GoldMat,
    )
    bezelBottom.position.y = 0.02 - monolithH / 2 - bezelThick / 2

    const bezelLeft = new THREE.Mesh(
      new THREE.BoxGeometry(bezelThick, monolithH, bezelDepth),
      layer4GoldMat,
    )
    bezelLeft.position.set(-(monolithW / 2 + bezelThick / 2), 0.02, 0)

    const bezelRight = new THREE.Mesh(
      new THREE.BoxGeometry(bezelThick, monolithH, bezelDepth),
      layer4GoldMat,
    )
    bezelRight.position.set(monolithW / 2 + bezelThick / 2, 0.02, 0)

    layer4Group.add(bezelTop, bezelBottom, bezelLeft, bezelRight)

    // Internal floating 9:16 editorial composition guides inside the crystal
    const safeZoneTempPlane = new THREE.PlaneGeometry(0.68, 1.24)
    const safeZoneGeo = new THREE.EdgesGeometry(safeZoneTempPlane)
    safeZoneTempPlane.dispose()
    const safeZoneLines = new THREE.LineSegments(safeZoneGeo, layer4LineMat)
    safeZoneLines.position.set(0, 0.02, monolithD * 0.26)
    layer4Group.add(safeZoneLines)

    // Floating editorial title bar & subtitle bar inside crystal depth
    const innerTitleBar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.048, 0.012), layer4CreamMat)
    innerTitleBar.position.set(-0.04, 0.48, 0.02)
    const innerSubBar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.012), layer4GoldMat)
    innerSubBar.position.set(-0.1, 0.39, 0.02)
    // Center miniature frame showcase card inside crystal
    const innerFrameCard = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.46, 0.012),
      new THREE.MeshStandardMaterial({
        color: 0x262421,
        metalness: 0.3,
        roughness: 0.35,
      }),
    )
    innerFrameCard.position.set(0, 0.02, 0.01)
    const innerFrameTempBox = new THREE.BoxGeometry(0.57, 0.47, 0.014)
    const innerFrameOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(innerFrameTempBox),
      layer4LineMat,
    )
    innerFrameTempBox.dispose()
    innerFrameOutline.position.copy(innerFrameCard.position)

    // Subtitle karaoke bar + bottom master timeline scrubber
    const innerCaptionBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.058, 0.014),
      layer4GoldMat,
    )
    innerCaptionBar.position.set(0, -0.4, 0.022)

    const innerTimelineBg = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.014, 0.01),
      darkInsetMat,
    )
    innerTimelineBg.position.set(0, -0.56, 0.02)
    const innerTimelineFill = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.018, 0.014),
      layer4CreamMat,
    )
    innerTimelineFill.position.set(0, -0.56, 0.026)

    layer4Group.add(
      innerTitleBar,
      innerSubBar,
      innerFrameCard,
      innerFrameOutline,
      innerCaptionBar,
      innerTimelineBg,
      innerTimelineFill,
    )

    artifactRoot.add(layer4Group)
    layerHandles.push({
      group: layer4Group,
      assembledY: 1.48,
      explodedY: 1.94,
      baseRotY: -0.14,
      explodedRotY: -0.06,
      accentMaterials: [layer4GoldMat, layer4CreamMat],
      lineMaterials: [layer4LineMat],
    })

    // ---- SIZING & RESIZE OBSERVER ----
    let isCompactViewport = window.innerWidth < 1024
    const handleResize = () => {
      const rect = viewport.getBoundingClientRect()
      const w = Math.max(1, Math.floor(rect.width))
      const h = Math.max(1, Math.floor(rect.height))
      isCompactViewport = window.innerWidth < 1024
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    handleResize()

    const resizeObserver = new ResizeObserver(() => {
      handleResize()
      renderFrame(0)
    })
    resizeObserver.observe(viewport)

    // WebGL context lost fallback
    const onContextLost = (event: Event) => {
      event.preventDefault()
      setWebglFailed(true)
    }
    canvas.addEventListener('webglcontextlost', onContextLost, false)

    // ---- RENDER LOOP WITH OFFSCREEN PAUSE ----
    const liveRig: RigValues = { ...inspectStateRef.current }
    let elapsed = 0
    let lastTs = performance.now()
    let rafId = 0
    let isVisible = true
    let isDisposed = false

    const renderFrame = (dt: number) => {
      if (isDisposed) return
      elapsed += dt

      const targetRig =
        desktopScrollActiveRef.current && !manualModeRef.current
          ? scrollStateRef.current
          : inspectStateRef.current

      // Smooth frame-rate independent damping between modes
      const lerpAlpha = dt > 0 && !reducedMotion ? 1 - Math.exp(-dt * 8.5) : 1
      liveRig.explode += (targetRig.explode - liveRig.explode) * lerpAlpha
      liveRig.orbitAngle += (targetRig.orbitAngle - liveRig.orbitAngle) * lerpAlpha
      liveRig.cameraElev += (targetRig.cameraElev - liveRig.cameraElev) * lerpAlpha
      liveRig.cameraDist += (targetRig.cameraDist - liveRig.cameraDist) * lerpAlpha
      liveRig.lookAtY += (targetRig.lookAtY - liveRig.lookAtY) * lerpAlpha
      liveRig.focusIndex += (targetRig.focusIndex - liveRig.focusIndex) * lerpAlpha

      const explode = liveRig.explode
      const pointerX = pointerRigRef.current.x
      const pointerY = pointerRigRef.current.y

      // Position & highlight each of the 4 layers
      layerHandles.forEach((handle, idx) => {
        const distFromFocus = Math.abs(liveRig.focusIndex - idx)
        const emphasis = Math.max(0, 1 - distFromFocus * 1.15)
        const floatY = reducedMotion ? 0 : Math.sin(elapsed * 1.2 + idx * 1.15) * 0.025

        handle.group.position.y =
          THREE.MathUtils.lerp(handle.assembledY, handle.explodedY, explode) + floatY

        const rotBase = THREE.MathUtils.lerp(handle.baseRotY, handle.explodedRotY, explode)
        handle.group.rotation.y = rotBase + emphasis * 0.14

        const targetScale = 1 + emphasis * 0.048
        handle.group.scale.setScalar(targetScale)

        // Warm studio emissive emphasis on active layer
        handle.accentMaterials.forEach((mat) => {
          mat.emissiveIntensity = 0.1 + emphasis * 0.45
        })
        handle.lineMaterials.forEach((mat) => {
          mat.opacity = 0.28 + emphasis * 0.62
        })
      })

      // Subtle living motion inside Layer 1, 2, 3, 4
      if (!reducedMotion) {
        // Layer 1 cursor breathe
        promptCursor.scale.y = 0.85 + Math.sin(elapsed * 3.2) * 0.22

        // Layer 2 geometric engine + gold orbit rotation
        engineCoreGroup.rotation.y = elapsed * 0.55
        engineCoreGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.24
        orbitRingGroup.rotation.y = -elapsed * 0.48
        gimbalRing.rotation.z = Math.sin(elapsed * 0.32) * 0.14

        // Layer 3 acoustic metallic-gold equalizer bars
        for (let i = 0; i < eqBars.length; i++) {
          const item = eqBars[i]
          const wave =
            0.76 +
            0.2 * Math.sin(elapsed * item.speed + item.phase) +
            0.1 * Math.cos(elapsed * (item.speed * 1.63) - item.phase)
          const h = Math.max(0.11, item.baseHeight * wave)
          item.bar.scale.y = h
          item.cap.position.y = 0.065 + h + 0.036
        }

        // Layer 4 timeline scrubber pulse inside crystal monolith
        const scrub = 0.35 + ((elapsed * 0.14) % 0.65)
        innerTimelineFill.scale.x = scrub
        innerTimelineFill.position.x = -0.31 * (1 - scrub)
      }

      // Vertical alignment guide filaments reveal gracefully as stack explodes
      filamentMat.opacity = 0.06 + explode * 0.28

      // Gentle pointer parallax on the architectural rig
      artifactRoot.rotation.y = pointerX * 0.26
      artifactRoot.rotation.x = pointerY * 0.12

      // Track active layer vertically with warm studio point light
      const activeHandle = layerHandles[Math.min(3, Math.max(0, Math.round(liveRig.focusIndex)))]
      focusSpotLight.position.y = activeHandle ? activeHandle.group.position.y + 0.35 : 0

      // Camera orbit + responsive framing keeping all 4 layers clear of top/bottom HUD overlays
      const stackCenterY = 0.12
      const effectiveLookAtY = isCompactViewport
        ? THREE.MathUtils.lerp(stackCenterY, liveRig.lookAtY, 0.22)
        : THREE.MathUtils.lerp(stackCenterY, liveRig.lookAtY, 0.52)

      const baseDist = isCompactViewport ? liveRig.cameraDist * 1.3 : liveRig.cameraDist * 1.16
      const aspectComp = camera.aspect < 1.0 ? 1.0 / Math.max(0.76, camera.aspect) : 1
      const dist = baseDist * aspectComp
      const angle = liveRig.orbitAngle + pointerX * 0.12
      camera.position.set(
        Math.sin(angle) * dist,
        liveRig.cameraElev - pointerY * 0.35,
        Math.cos(angle) * dist,
      )
      camera.lookAt(0, effectiveLookAtY, 0)

      renderer.render(scene, camera)
    }

    renderOnceRef.current = () => renderFrame(0)

    const tick = (now: number) => {
      if (isDisposed || !isVisible || document.hidden) {
        rafId = 0
        return
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000))
      lastTs = now
      renderFrame(dt)
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (isDisposed || reducedMotion || rafId || !isVisible || document.hidden) return
      lastTs = performance.now()
      rafId = window.requestAnimationFrame(tick)
    }

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    // Always render initial crisp frame immediately (even under reduced motion)
    renderFrame(0)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        isVisible = Boolean(entry?.isIntersecting)
        if (isVisible) {
          renderFrame(0)
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px' },
    )
    intersectionObserver.observe(viewport)

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else if (isVisible) {
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    startLoop()

    return () => {
      isDisposed = true
      renderOnceRef.current = null
      stopLoop()
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      disposeObject3D(scene)
      envRenderTarget.dispose()
      pmremGenerator.dispose()
      renderer.dispose()
    }
  }, [])

  // 2) GSAP ScrollTrigger + MatchMedia + Pointer quickTo + Context-safe click inspection
  const { contextSafe } = useGSAP(
    () => {
      const section = sectionRef.current
      const pinStage = pinStageRef.current
      const viewport = viewportRef.current
      if (!section || !pinStage) return

      const mm = gsap.matchMedia()

      // Desktop pinned 4-stage ScrollTrigger explosion choreography (respects reduced motion)
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        desktopScrollActiveRef.current = true
        manualModeRef.current = false
        setIsDesktopPinned(true)

        const scrollState = scrollStateRef.current
        scrollState.explode = 0.28
        scrollState.orbitAngle = -0.52
        scrollState.cameraElev = 2.38
        scrollState.cameraDist = 9.35
        scrollState.lookAtY = -0.55
        scrollState.focusIndex = 0

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = 'scaleX(0.25)'
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: pinStage,
            start: 'top top',
            end: '+=220%',
            scrub: 1.1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              lastScrollProgressRef.current = self.progress

              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress).toFixed(4)})`
              }

              // If user manually inspected a layer via click, resume scroll sync once they scroll meaningfully
              if (manualModeRef.current) {
                if (Math.abs(self.progress - manualAnchorProgressRef.current) > 0.035) {
                  manualModeRef.current = false
                } else {
                  return
                }
              }

              const nextIndex = Math.min(3, Math.floor(self.progress * 3.999))
              if (nextIndex !== activeLayerRef.current) {
                activeLayerRef.current = nextIndex
                setActiveLayer(nextIndex)
              }
            },
          },
        })

        // Continuous choreographed camera orbit + vertical explosion across all 4 stages
        tl.to(scrollState, {
          explode: 0.74,
          orbitAngle: -0.1,
          cameraElev: 2.18,
          cameraDist: 8.85,
          lookAtY: -0.2,
          focusIndex: 1,
          ease: 'none',
          duration: 1,
        })
          .to(scrollState, {
            explode: 0.92,
            orbitAngle: 0.28,
            cameraElev: 2.24,
            cameraDist: 8.85,
            lookAtY: 0.28,
            focusIndex: 2,
            ease: 'none',
            duration: 1,
          })
          .to(scrollState, {
            explode: 1.0,
            orbitAngle: 0.56,
            cameraElev: 2.45,
            cameraDist: 9.25,
            lookAtY: 0.72,
            focusIndex: 3,
            ease: 'none',
            duration: 1,
          })

        // Re-sort & refresh triggers after lazy-mounted section registers its pin spacer
        const refreshRaf = window.requestAnimationFrame(() => {
          ScrollTrigger.sort()
          ScrollTrigger.refresh()
        })

        return () => {
          window.cancelAnimationFrame(refreshRaf)
          desktopScrollActiveRef.current = false
          manualModeRef.current = true
          setIsDesktopPinned(false)
        }
      })

      // Mobile or reduced-motion: clean stacked layout with no ScrollTrigger pin
      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        desktopScrollActiveRef.current = false
        manualModeRef.current = true
        setIsDesktopPinned(false)
        const refreshRaf = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh()
        })
        return () => {
          window.cancelAnimationFrame(refreshRaf)
        }
      })

      // Subtle desktop pointer parallax on the 3D rig using gsap.quickTo()
      mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        if (!viewport) return
        const xTo = gsap.quickTo(pointerRigRef.current, 'x', {
          duration: 0.55,
          ease: EASE_EDITORIAL,
        })
        const yTo = gsap.quickTo(pointerRigRef.current, 'y', {
          duration: 0.55,
          ease: EASE_EDITORIAL,
        })

        const onPointerMove = (event: PointerEvent) => {
          const rect = viewport.getBoundingClientRect()
          if (rect.width === 0 || rect.height === 0) return
          const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
          const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
          xTo(Math.max(-1, Math.min(1, nx)))
          yTo(Math.max(-1, Math.min(1, ny)))
        }

        const onPointerLeave = () => {
          xTo(0)
          yTo(0)
        }

        viewport.addEventListener('pointermove', onPointerMove, { passive: true })
        viewport.addEventListener('pointerleave', onPointerLeave, { passive: true })

        return () => {
          viewport.removeEventListener('pointermove', onPointerMove)
          viewport.removeEventListener('pointerleave', onPointerLeave)
          xTo.tween.kill()
          yTo.tween.kill()
          pointerRigRef.current.x = 0
          pointerRigRef.current.y = 0
        }
      })
    },
    { scope: sectionRef },
  )

  const handleSelectLayer = useCallback(
    (index: number) => {
      const layer = PIPELINE_LAYERS[index]
      if (!layer) return

      activeLayerRef.current = index
      setActiveLayer(index)
      manualModeRef.current = true
      manualAnchorProgressRef.current = lastScrollProgressRef.current

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${((index + 1) / PIPELINE_LAYERS.length).toFixed(4)})`
      }

      const animateInspect = contextSafe(() => {
        if (prefersReducedMotion()) {
          Object.assign(inspectStateRef.current, {
            ...layer.preset,
            focusIndex: index,
          })
          renderOnceRef.current?.()
          return
        }

        gsap.to(inspectStateRef.current, {
          explode: layer.preset.explode,
          orbitAngle: layer.preset.orbitAngle,
          cameraElev: layer.preset.cameraElev,
          cameraDist: layer.preset.cameraDist,
          lookAtY: layer.preset.lookAtY,
          focusIndex: index,
          duration: 0.78,
          ease: EASE_EDITORIAL,
          overwrite: 'auto',
        })
      })

      animateInspect()
    },
    [contextSafe],
  )

  const currentLayer = PIPELINE_LAYERS[activeLayer] ?? PIPELINE_LAYERS[0]

  return (
    <section
      ref={sectionRef}
      id="pipeline-3d"
      aria-labelledby="pipeline-3d-heading"
      className="relative border-t border-[var(--line-subtle)] bg-[var(--bg-canvas)]"
    >
      <div
        ref={pinStageRef}
        className="relative flex w-full flex-col justify-center lg:min-h-[700px] lg:h-[100svh]"
      >
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-5 py-14 sm:px-8 sm:py-16 lg:gap-7 lg:px-12 lg:pt-20 lg:pb-10">
          {/* Top Editorial Header */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line-subtle)] pb-5">
            <div className="max-w-[680px]">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Kiến trúc AI Skill · 4 tầng đóng gói
              </p>
              <h2
                id="pipeline-3d-heading"
                className="mt-2 text-scale-heading font-semibold text-[var(--ink-primary)]"
              >
                Từ 1 câu prompt đến video 9:16 chuẩn phát hành
              </h2>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <div className="flex items-baseline gap-2.5 text-scale-sm tabular-nums">
                <span className="font-semibold text-[var(--accent-gold)]">
                  {currentLayer.code}
                </span>
                <span className="text-[var(--ink-muted)]">/ 04</span>
                <span className="text-[var(--ink-body)]">· {currentLayer.title}</span>
              </div>
              <div
                aria-hidden="true"
                className="h-[2px] w-40 overflow-hidden bg-[rgba(234,224,204,0.12)]"
              >
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#D4A359] to-[#EAE0CC] transition-transform duration-200 ease-out"
                  style={
                    isDesktopPinned
                      ? undefined
                      : { transform: `scaleX(${(activeLayer + 1) / PIPELINE_LAYERS.length})` }
                  }
                />
              </div>
            </div>
          </div>

          {/* Main Split: 3D Architectural Viewport + 4 Interactive Layer Controls */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-9">
            {/* Left: Three.js 3D Stage */}
            <div
              ref={viewportRef}
              className="relative h-[380px] w-full overflow-hidden border border-[var(--line-subtle)] bg-[#10100f] sm:h-[440px] lg:col-span-7 lg:h-[min(64vh,560px)] lg:min-h-[440px]"
            >
              {/* Warm studio radial backdrop glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_48%,rgba(212,163,89,0.11)_0%,rgba(234,224,204,0.03)_38%,rgba(16,16,15,0)_74%)]"
              />

              {/* Subtle architectural corner registration marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[rgba(234,224,204,0.28)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[rgba(234,224,204,0.28)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[rgba(234,224,204,0.28)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[rgba(234,224,204,0.28)]"
              />

              {/* Top HUD telemetry label */}
              <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-3">
                <span className="bg-[rgba(20,20,20,0.78)] px-2.5 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-[var(--ink-primary)] backdrop-blur-sm">
                  {currentLayer.stageLabel}
                </span>
                <span className="hidden bg-[rgba(20,20,20,0.72)] px-2.5 py-1 text-[0.6875rem] tabular-nums uppercase tracking-[0.1em] text-[var(--accent-gold)] sm:inline-block">
                  100% LOCAL · OFFLINE
                </span>
              </div>

              {/* Real Three.js WebGL Canvas or graceful SVG architectural fallback */}
              {webglFailed ? (
                <FallbackExplodedDiagram
                  activeLayer={activeLayer}
                  onSelectLayer={handleSelectLayer}
                />
              ) : (
                <canvas
                  ref={canvasRef}
                  className="relative z-[1] block h-full w-full"
                  aria-label="Mô hình 3D tách lớp 4 tầng quy trình AI Skill ThangHocIT"
                />
              )}

              {/* Bottom subtle interaction caption */}
              <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-10 flex items-center justify-between gap-3 text-[0.75rem] text-[var(--ink-muted)]">
                <span>
                  {isDesktopPinned
                    ? 'Cuộn để tách lớp 3D · Nhấp từng tầng để soi chi tiết'
                    : 'Chọn từng tầng để soi chi tiết kiến trúc'}
                </span>
                <span className="hidden tabular-nums text-[var(--ink-body)] sm:inline">
                  9:16 · BT.709 · -14 LUFS
                </span>
              </div>
            </div>

            {/* Right: 4 Interactive Step Buttons + Fixed-Height Editorial Spec Panel */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {/* Interactive 4-Layer Stack Controls */}
              <div
                role="group"
                aria-label="Chọn tầng kiến trúc AI Skill để quan sát"
                className="flex flex-col border-t border-[var(--line-subtle)]"
              >
                {PIPELINE_LAYERS.map((layer) => {
                  const isActive = activeLayer === layer.index
                  return (
                    <button
                      key={layer.code}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectLayer(layer.index)}
                      className={`group relative flex w-full items-center justify-between gap-3 border-b border-[var(--line-subtle)] px-3.5 py-3.5 text-left transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                          : 'bg-transparent text-[var(--ink-muted)] hover:bg-[rgba(27,27,26,0.55)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-150 ${
                          isActive
                            ? 'bg-[var(--accent-gold)] opacity-100'
                            : 'bg-[var(--ink-primary)] opacity-0 group-hover:opacity-35'
                        }`}
                      />
                      <span className="flex min-w-0 items-baseline gap-3">
                        <span
                          className={`text-[0.8125rem] font-semibold tabular-nums ${
                            isActive ? 'text-[var(--accent-gold)]' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {layer.code}
                        </span>
                        <span className="truncate text-[0.9375rem] font-medium">
                          {layer.title}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 text-[0.75rem] tabular-nums ${
                          isActive ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {layer.shortBadge}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Active Layer Concise Technical Detail Card */}
              <div
                aria-live="polite"
                className="flex flex-1 flex-col justify-between gap-4 border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div>
                  <p className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                    Tầng {currentLayer.code} · {currentLayer.title}
                  </p>
                  <h3 className="mt-1.5 text-[1.125rem] font-semibold leading-snug text-[var(--ink-primary)]">
                    {currentLayer.headline}
                  </h3>
                  <p className="mt-2.5 text-scale-sm text-[var(--ink-body)]">
                    {currentLayer.summary}
                  </p>
                </div>

                <dl className="space-y-2 border-t border-[var(--line-subtle)] pt-3.5 text-[0.8125rem]">
                  {currentLayer.specs.map((spec) => (
                    <div key={spec.label} className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-[var(--ink-muted)]">{spec.label}</dt>
                      <dd className="text-right font-medium text-[var(--ink-primary)]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudioArtifact3D
