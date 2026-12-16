import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Filters from '../components/Filters.jsx'
import CarCard from '../components/CarCard.jsx'
import { carros } from '../data/index.js'
import { filtrarCarros, filtrosDaUrl, filtrosParaUrl } from '../lib/utils.js'

const ORDENS = {
  relevancia: { nome: 'Mais relevantes', fn: () => 0 },
  menorPreco: { nome: 'Menor preço', fn: (a, b) => a.preco - b.preco },
  maiorPreco: { nome: 'Maior preço', fn: (a, b) => b.preco - a.preco },
  menorKm: { nome: 'Menor quilometragem', fn: (a, b) => a.km - b.km },
  maisNovo: { nome: 'Mais novo', fn: (a, b) => b.ano - a.ano },
}
// Vendidos sempre no fim da lista.
const vendidoNoFim = (a, b) => (a.status === 'vendido') - (b.status === 'vendido')

export default function Estoque() {
  const [params, setParams] = useSearchParams()
  const [ordem, setOrdem] = useState('relevancia')
  const [painelAberto, setPainelAberto] = useState(false)
  const filtros = filtrosDaUrl(params)
  const lista = filtrarCarros(carros, filtros).sort((a, b) => vendidoNoFim(a, b) || ORDENS[ordem].fn(a, b))
  const ativos = [...params.keys()].length

  return (
    <section className="container estoque">
      <h1>Estoque</h1>
      <div className="estoque-topo">
        <button className="btn btn-sec filtros-toggle" onClick={() => setPainelAberto(!painelAberto)} aria-expanded={painelAberto}>
          Filtros{ativos > 0 && ` (${ativos})`}
        </button>
        <p>{lista.length} {lista.length === 1 ? 'veículo encontrado' : 'veículos encontrados'}</p>
        <label className="ordem">
          Ordenar por
          <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
            {Object.entries(ORDENS).map(([k, o]) => <option key={k} value={k}>{o.nome}</option>)}
          </select>
        </label>
      </div>
      <div className="estoque-grid">
        <aside className={painelAberto ? 'painel aberto' : 'painel'}>
          <Filters layout="lateral" valores={filtros} onChange={(f) => setParams(filtrosParaUrl(f), { replace: true })} />
          <button className="btn painel-fechar" onClick={() => setPainelAberto(false)}>Ver {lista.length} resultados</button>
        </aside>
        <div className="grid-carros">
          {lista.map((c) => <CarCard key={c.id} carro={c} />)}
          {lista.length === 0 && <p className="vazio">Nenhum veículo encontrado com esses filtros.</p>}
        </div>
      </div>
    </section>
  )
}
