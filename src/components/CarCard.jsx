import { Link } from 'react-router-dom'
import CarImage from './CarImage.jsx'
import StatusBadge from './StatusBadge.jsx'
import { brl, km } from '../lib/utils.js'

export default function CarCard({ carro }) {
  return (
    <Link to={`/carro/${carro.id}`} className={`card ${carro.status === 'vendido' ? 'card-vendido' : ''}`}>
      <div className="card-img">
        <CarImage carro={carro} />
        <StatusBadge status={carro.status} />
      </div>
      <div className="card-body">
        <h3>{carro.marca} {carro.modelo}</h3>
        <p className="card-versao">{carro.versao}</p>
        <p className="card-meta">{carro.anoFabricacao}/{carro.ano} · {km(carro.km)} · {carro.cambio}</p>
        <p className="card-preco">{brl(carro.preco)}</p>
      </div>
    </Link>
  )
}
