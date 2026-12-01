interface SituationSketchProps {
  city: string
  neighborhood: string
}

export function SituationSketch({ city, neighborhood }: SituationSketchProps) {
  return (
    <svg
      className="plate"
      viewBox="0 0 400 220"
      role="img"
      aria-label={`Croqui ilustrativo de ${neighborhood}, ${city}`}
    >
      <rect width="400" height="220" fill="#E7E1D6" />
      <g fill="none" stroke="#1B3A42" strokeWidth="1.5">
        <path d="M16 16 H32 M16 16 V32" />
        <path d="M384 16 H368 M384 16 V32" />
        <path d="M16 204 H32 M16 204 V188" />
        <path d="M384 204 H368 M384 204 V188" />
      </g>
      <path d="M0 78 H400 M0 150 H400 M150 0 V220 M270 0 V220" stroke="#C9C0B2" strokeWidth="14" />
      <rect x="164" y="92" width="92" height="44" fill="#1B3A42" />
      <circle cx="210" cy="114" r="5" fill="#E7C98A" />
      <text className="plate-code" x="24" y="36">
        {neighborhood}
      </text>
      <text className="plate-note" x="24" y="196">
        {city} · croqui ilustrativo
      </text>
    </svg>
  )
}
