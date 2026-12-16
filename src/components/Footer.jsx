import { loja } from '../data/loja.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{loja.nome}</strong>
          <p>{loja.endereco}</p>
        </div>
        <div>
          <p>{loja.telefone}</p>
          <p>{loja.email}</p>
        </div>
      </div>
      <p className="container footer-copy">© {new Date().getFullYear()} {loja.nome}. Todos os direitos reservados.</p>
    </footer>
  )
}
