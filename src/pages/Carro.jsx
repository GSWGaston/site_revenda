import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CarImage from '../components/CarImage.jsx'
import CarCard from '../components/CarCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import Financiamento from '../components/Financiamento.jsx'
import TestDrive from '../components/TestDrive.jsx'
import { buscarCarro, carros } from '../data/index.js'
import { brl, km, similares } from '../lib/utils.js'

const simNao = (v) => (v ? 'Sim' : 'Não')

// key={id}: zera o estado (foto, simulação, formulário) ao ir para outro carro.
export default function CarroPage() {
  const { id } = useParams()
  return <Carro key={id} id={id} />
}

function Carro({ id }) {
  const carro = buscarCarro(id)
  const [fotoAtual, setFotoAtual] = useState(0)

  if (!carro) {
    return (
      <section className="container vazio">
        <h1>Veículo não encontrado</h1>
        <Link to="/estoque" className="btn">Ver estoque</Link>
      </section>
    )
  }

  const ficha = [
    ['Marca', carro.marca],
    ['Modelo', carro.modelo],
    ['Versão', carro.versao],
    ['Motor', carro.motor],
    ['Ano', `${carro.anoFabricacao}/${carro.ano}`],
    ['Combustível', carro.combustivel],
    ['Câmbio', carro.cambio],
    ['Cor', carro.cor],
    ['Quilometragem', km(carro.km)],
    ['Carroceria', carro.carroceria],
    ['Aceita troca', simNao(carro.aceitaTroca)],
  ]
  const { laudo, historico } = carro
  // [texto, está ok?]
  const checagens = [
    [`Vistoria cautelar: ${laudo.cautelar}`, laudo.cautelar === 'Aprovado'],
    [`Estrutura: ${laudo.estrutura}`, !historico.sinistro],
    [`${historico.donos} ${historico.donos === 1 ? 'dono' : 'donos'}`, historico.donos === 1],
    [historico.sinistro ? 'Possui registro de sinistro' : 'Sem registro de sinistro', !historico.sinistro],
    [historico.leilao ? 'Veículo de leilão' : 'Sem passagem por leilão', !historico.leilao],
    [historico.roubo ? 'Possui registro de roubo/furto' : 'Sem registro de roubo/furto', !historico.roubo],
    [historico.revisoesConcessionaria ? 'Revisões feitas na concessionária' : 'Revisões fora da concessionária', historico.revisoesConcessionaria],
    [historico.ipvaPago ? 'IPVA pago' : 'IPVA em aberto', historico.ipvaPago],
    [historico.multas ? `${historico.multas} multa(s) pendente(s)` : 'Sem multas', !historico.multas],
  ]

  return (
    <div className="container carro">
      <nav className="breadcrumb" aria-label="Você está em">
        <Link to="/">Início</Link>
        <Link to="/estoque">Estoque</Link>
        <span aria-current="page">{carro.marca} {carro.modelo}</span>
      </nav>

      <div className="carro-grid">
        <div className="carro-principal">
          <div className="galeria">
            <CarImage carro={carro} foto={carro.fotos[fotoAtual]} />
            {carro.fotos.length > 1 && (
              <div className="miniaturas">
                {carro.fotos.map((f, i) => (
                  <button key={f} className={i === fotoAtual ? 'ativa' : ''} onClick={() => setFotoAtual(i)} aria-label={`Foto ${i + 1}`}>
                    <CarImage carro={carro} foto={f} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="carro-titulo">
            <StatusBadge status={carro.status} />
            <h1>{carro.nome}</h1>
            <p className="carro-preco">{brl(carro.preco)}</p>
          </div>

          <section className="box">
            <h2>Ficha técnica</h2>
            <dl className="ficha">
              {ficha.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </section>

          <section className="box">
            <h2>Itens de série</h2>
            <ul className="lista-itens">
              {carro.itens.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </section>

          <section className="box">
            <h2>Laudo e histórico veicular</h2>
            <ul className="checagens">
              {checagens.map(([texto, ok]) => (
                <li key={texto} className={ok ? 'ok' : 'alerta'}>{texto}</li>
              ))}
            </ul>
            <p className="aviso">Laudo emitido por {laudo.empresa} em {new Date(`${laudo.data}T12:00`).toLocaleDateString('pt-BR')}.</p>
          </section>
        </div>

        <aside className="carro-lateral">
          <Financiamento preco={carro.preco} />
          <TestDrive carro={carro} />
        </aside>
      </div>

      <section className="secao">
        <h2>Veículos similares</h2>
        <div className="grid-carros">
          {similares(carro, carros).map((c) => <CarCard key={c.id} carro={c} />)}
        </div>
      </section>
    </div>
  )
}
