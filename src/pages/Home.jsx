import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Carousel from '../components/Carousel.jsx'
import CarCard from '../components/CarCard.jsx'
import LojaInfo from '../components/LojaInfo.jsx'
import { carros } from '../data/index.js'
import { loja } from '../data/loja.js'

export default function Home() {
  const [busca, setBusca] = useState('')
  const navigate = useNavigate()
  const { hash } = useLocation()
  const destaques = carros.filter((c) => c.destaque && c.status !== 'vendido')

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  const buscar = (e) => {
    e.preventDefault()
    navigate(busca.trim() ? `/estoque?${new URLSearchParams({ q: busca.trim() })}` : '/estoque')
  }

  return (
    <>
      <section className="banner">
        <div className="container">
          <p className="banner-sobretitulo">{loja.nome}</p>
          <h1>{loja.slogan}</h1>
          <form className="busca" onSubmit={buscar} role="search">
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Busque por marca ou modelo" aria-label="Buscar veículo" />
            <button type="submit" className="btn">Buscar</button>
          </form>
          <Link to="/estoque" className="btn btn-sec">Ver estoque e filtros</Link>
        </div>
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
