import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Estoque from './pages/Estoque.jsx'
import Carro from './pages/Carro.jsx'
import './styles.css'

function ScrollTopOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// HashRouter: funciona em qualquer hospedagem estática sem configurar redirecionamentos.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ScrollTopOnNavigate />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/estoque" element={<Estoque />} />
          <Route path="/carro/:id" element={<Carro />} />
          <Route path="*" element={<section className="container vazio"><h1>Página não encontrada</h1></section>} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  </StrictMode>,
)
