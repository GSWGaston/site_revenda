import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Filters from '../components/Filters.jsx'
import Carousel from '../components/Carousel.jsx'
import CarCard from '../components/CarCard.jsx'
import LojaInfo from '../components/LojaInfo.jsx'
import { carros } from '../data/index.js'
import { loja } from '../data/loja.js'
import { FILTROS_VAZIOS, filtrosParaUrl } from '../lib/utils.js'

export default function Home() {
  const [filtros, setFiltros] = useState(FILTROS_VAZIOS)
  const navigate = useNavigate()
  const { hash } = useLocation()
  const destaques = carros.filter((c) => c.destaque && c.status !== 'vendido')

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  const buscar = (e) => {
    e.preventDefault()
    navigate(`/estoque?${filtrosParaUrl(filtros)}`)
  }

  return (
    <>
      <section className="banner">
        <div className="container">
          <h1>{loja.nome}</h1>
          <p>{loja.slogan}</p>
        </div>
      </section>

      <section className="container busca">
        <form className="busca-box" onSubmit={buscar}>
          <h2>Encontre seu próximo carro</h2>
          <Filters valores={filtros} onChange={setFiltros} />
          <button type="submit" className="btn">Buscar veículos</button>
        </form>
      </section>

      <section className="container secao">
        <h2>Destaques da loja</h2>
        <Carousel>
          {destaques.map((c) => <CarCard key={c.id} carro={c} />)}
        </Carousel>
      </section>

      <section className="container secao" id="localizacao">
        <h2>Onde estamos</h2>
        <LojaInfo />
      </section>

      <section className="secao sobre" id="sobre">
        <div className="container">
          <h2>Sobre a {loja.nome}</h2>
          {loja.sobre.map((p) => <p key={p}>{p}</p>)}
          <ul className="diferenciais">
            {loja.diferenciais.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      </section>
    </>
  )
}
