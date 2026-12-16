import { loja } from '../data/loja.js'
import { statusLoja, nomeDia } from '../lib/utils.js'

export default function LojaInfo() {
  const status = statusLoja(loja.horarios)
  const hoje = new Date().getDay()
  // Embed do Google Maps sem chave de API.
  const mapa = `https://maps.google.com/maps?q=${encodeURIComponent(loja.mapaBusca)}&z=16&output=embed`
  return (
    <div className="loja-info">
      <iframe className="mapa" title="Mapa da loja" src={mapa} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <div className="loja-dados">
        <p className={`loja-status ${status.aberto ? 'aberto' : 'fechado'}`}>
          <span className="ponto" /> {status.texto}
        </p>
        <p>{loja.endereco}</p>
        <a className="btn btn-sec" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loja.mapaBusca)}`} target="_blank" rel="noreferrer">
          Como chegar
        </a>
        <h3>Horário de funcionamento</h3>
        <table className="horarios">
          <tbody>
            {[1, 2, 3, 4, 5, 6, 0].map((d) => (
              <tr key={d} className={d === hoje ? 'hoje' : ''}>
                <td>{nomeDia(d)}</td>
                <td>{loja.horarios[d] ? `${loja.horarios[d].abre} – ${loja.horarios[d].fecha}` : 'Fechado'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
