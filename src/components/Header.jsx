import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { loja } from '../data/loja.js'

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={fechar}>
          <svg viewBox="0 0 48 24" aria-hidden="true">
            <path d="M3 17 Q3 13 7 12.5 L14 11 Q19 5 25 5 L32 5 Q37 5.5 40 10.5 L44 11.5 Q46 12.5 46 15 L46 17 Z" fill="currentColor" />
            <circle cx="12" cy="18" r="3.5" fill="currentColor" stroke="var(--cor-header)" strokeWidth="1.5" />
            <circle cx="37" cy="18" r="3.5" fill="currentColor" stroke="var(--cor-header)" strokeWidth="1.5" />
          </svg>
          {loja.nome}
        </Link>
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
