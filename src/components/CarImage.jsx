// Mostra a primeira foto do carro; sem foto, desenha uma silhueta na cor do veículo.
export default function CarImage({ carro, foto = carro.fotos[0], className = '' }) {
  if (foto) return <img src={foto} alt={carro.nome} className={`car-img ${className}`} loading="lazy" />
  return (
    <svg viewBox="0 -15 320 200" className={`car-img ${className}`} role="img" aria-label={carro.nome}>
      <defs>
        <radialGradient id="fundo-carro" cx="50%" cy="60%" r="70%">
          <stop offset="0" stopColor="#3a3d44" />
          <stop offset="1" stopColor="#1c1e22" />
        </radialGradient>
      </defs>
      <rect y="-15" width="320" height="200" fill="url(#fundo-carro)" />
      <ellipse cx="164" cy="142" rx="150" ry="8" fill="#0006" />
      <path d="M20 112 Q20 94 40 90 L92 82 Q122 52 152 48 L212 48 Q242 50 264 80 L292 86 Q306 90 306 106 L306 114 Q306 120 299 120 L20 120 Z" fill={carro.corHex} stroke="#ffffff40" />
      <path d="M110 82 Q130 58 154 56 L182 56 L182 82 Z M190 56 L210 56 Q232 58 250 82 L190 82 Z" fill="#9fb3c8" opacity=".85" />
      {[82, 246].map((x) => (
        <g key={x}>
          <circle cx={x} cy="120" r="22" fill="#111" stroke="#ffffff30" />
          <circle cx={x} cy="120" r="10" fill="#aaa" />
        </g>
      ))}
    </svg>
  )
}
