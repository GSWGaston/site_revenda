import { useRef } from 'react'

// Carrossel com scroll nativo: arrasta no celular, setas no PC.
export default function Carousel({ children }) {
  const trilho = useRef(null)
  const mover = (dir) => trilho.current.scrollBy({ left: dir * trilho.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <div className="carousel">
      <button className="carousel-seta esq" aria-label="Anterior" onClick={() => mover(-1)}>‹</button>
      <div className="carousel-trilho" ref={trilho}>{children}</div>
      <button className="carousel-seta dir" aria-label="Próximo" onClick={() => mover(1)}>›</button>
    </div>
  )
}
