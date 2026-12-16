import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { loja } from '../data/loja.js'

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={fechar}>{loja.nome}</Link>
        <button className="menu-btn" aria-label="Abrir menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>☰</button>
        <nav className={aberto ? 'nav aberto' : 'nav'}>
          <NavLink to="/" end onClick={fechar}>Início</NavLink>
          <NavLink to="/estoque" onClick={fechar}>Estoque</NavLink>
          <Link to="/#localizacao" onClick={fechar}>Localização</Link>
          <Link to="/#sobre" onClick={fechar}>Sobre</Link>
          <a href={`tel:${loja.telefone.replace(/\D/g, '')}`} className="nav-tel">{loja.telefone}</a>
        </nav>
      </div>
    </header>
  )
}
