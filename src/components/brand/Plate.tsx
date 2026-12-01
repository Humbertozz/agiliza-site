import type { TypologyKind } from '../../domain/types.ts'

interface PlateProps {
  kind: TypologyKind
  code: string
  title: string
  variant?: 'fachada' | 'planta' | 'lazer'
  bedrooms?: number
}

function seedFrom(code: string): number {
  return [...code].reduce((total, char) => total + char.charCodeAt(0), 0)
}

function litWindow(seed: number, index: number): boolean {
  const value = Math.sin(seed * 12.9898 + index * 78.233) * 43758.5453
  return value - Math.floor(value) > 0.58
}

function Frame() {
  return (
    <g fill="none" stroke="#1B3A42" strokeWidth="1.5">
      <path d="M18 18 H36 M18 18 V36" />
      <path d="M382 18 H364 M382 18 V36" />
      <path d="M18 262 H36 M18 262 V244" />
      <path d="M382 262 H364 M382 262 V244" />
      <rect x="10" y="10" width="380" height="260" strokeWidth="0.6" opacity="0.45" />
    </g>
  )
}

function Facade({ kind, seed }: { kind: TypologyKind; seed: number }) {
  const floors = kind === 'casa' ? 2 : kind === 'studio' ? 12 : kind === 'cobertura' ? 8 : 5 + (seed % 3)
  const bays = kind === 'casa' ? 3 : kind === 'studio' ? 3 : kind === 'cobertura' ? 5 : 4
  const width = kind === 'studio' ? 148 : kind === 'casa' ? 214 : 236
  const floorH = kind === 'casa' ? 48 : Math.min(16, 168 / floors)
  const left = (400 - width) / 2
  const ground = 226
  const slabs = []
  const openings = []

  for (let floor = 0; floor < floors; floor += 1) {
    const setback = kind === 'cobertura' && floor === floors - 1
    const bayCount = setback ? Math.max(2, bays - 2) : bays
    const span = setback ? width * 0.62 : width
    const origin = left + (width - span) / 2
    const y = ground - (floor + 1) * floorH
    slabs.push(<rect key={`slab-${floor}`} x={origin} y={y} width={span} height={floorH + 0.6} fill="#1B3A42" />)
    const bayW = span / bayCount
    for (let bay = 0; bay < bayCount; bay += 1) {
      const x = origin + bay * bayW
      if (floor === 0 && bay === Math.floor(bayCount / 2)) {
        openings.push(
          <rect
            key={`door-${floor}-${bay}`}
            x={x + bayW * 0.32}
            y={ground - floorH * 0.78}
            width={bayW * 0.36}
            height={floorH * 0.78}
            fill="#E7E1D6"
          />,
        )
        continue
      }
      openings.push(
        <rect
          key={`win-${floor}-${bay}`}
          x={x + bayW * 0.28}
          y={y + floorH * 0.22}
          width={bayW * 0.44}
          height={floorH * 0.46}
          fill={litWindow(seed, floor * 8 + bay) ? '#E7C98A' : '#D7E6E6'}
        />,
      )
    }
  }

  const roofY = ground - floors * floorH
  return (
    <g>
      <line x1="40" y1={ground} x2="360" y2={ground} stroke="#1B3A42" strokeWidth="1.4" />
      {slabs}
      {openings}
      {kind === 'casa' ? (
        <polygon
          points={`${left - 12},${roofY} ${left + width / 2},${roofY - 36} ${left + width + 12},${roofY}`}
          fill="#1B3A42"
        />
      ) : null}
    </g>
  )
}

function FloorPlan({ bedrooms }: { bedrooms: number }) {
  const rooms = Math.min(4, Math.max(2, bedrooms))
  const splits = []
  for (let index = 1; index < rooms; index += 1) {
    const x = 78 + (index * 244) / rooms
    splits.push(<line key={x} x1={x} y1="78" x2={x} y2="214" />)
  }
  return (
    <g fill="none" stroke="#1B3A42" strokeWidth="2">
      <rect x="78" y="58" width="244" height="156" fill="#F7F4EE" />
      <line x1="78" y1="136" x2="322" y2="136" />
      {splits}
      <path d="M150 214 v-18 h16" strokeWidth="1.4" />
    </g>
  )
}

function Leisure({ seed }: { seed: number }) {
  const poolWidth = 108 + (seed % 5) * 8
  return (
    <g stroke="#1B3A42">
      <rect x="58" y="64" width="284" height="146" fill="#F7F4EE" strokeWidth="1.5" />
      <rect x="78" y="88" width={poolWidth} height="62" fill="#B7D8DA" strokeWidth="1.4" />
      <rect x="214" y="88" width="104" height="36" fill="#1B3A42" stroke="none" />
      <circle cx="250" cy="168" r="18" fill="none" strokeWidth="1.4" />
      <text x="86" y="124" fill="#1B3A42" fontSize="12" stroke="none">
        piscina
      </text>
    </g>
  )
}

export function Plate({ kind, code, title, variant = 'fachada', bedrooms }: PlateProps) {
  const seed = seedFrom(code)
  const planRooms = bedrooms ?? 2 + (seed % 3)
  const label =
    variant === 'fachada' ? 'Fachada ilustrativa' : variant === 'planta' ? 'Planta ilustrativa' : 'Lazer ilustrativo'
  return (
    <svg className="plate" viewBox="0 0 400 280" role="img" aria-label={`${label} de ${title}`}>
      <rect width="400" height="280" fill="#E7E1D6" />
      <Frame />
      {variant === 'fachada' ? <Facade kind={kind} seed={seed} /> : null}
      {variant === 'planta' ? <FloorPlan bedrooms={planRooms} /> : null}
      {variant === 'lazer' ? <Leisure seed={seed} /> : null}
      <text className="plate-code" x="28" y="36">
        {code}
      </text>
      <text className="plate-note" x="28" y="254">
        {label}
      </text>
      <g className="plate-scale" fill="none" stroke="#1B3A42">
        <line x1="300" y1="250" x2="364" y2="250" strokeWidth="1" />
        <line x1="300" y1="246" x2="300" y2="254" />
        <line x1="364" y1="246" x2="364" y2="254" />
        <text className="plate-note" x="318" y="242" fill="#1B3A42" stroke="none">
          10 m
        </text>
      </g>
    </svg>
  )
}
