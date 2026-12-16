import { useEffect, useRef, useState } from 'react'

// Substitui <select> no estilo do site, com busca. onChange recebe { target: { value } } como o nativo,
// para quem usa não precisar mudar. options: lista de strings ou { value, label }; placeholder vira a opção de valor ''.
export default function Select({ value, onChange, options, placeholder, 'aria-label': ariaLabel }) {
  const lista = [...(placeholder ? [{ value: '', label: placeholder }] : []), ...options.map((o) => (typeof o === 'object' ? o : { value: String(o), label: String(o) }))]
  const [aberto, setAberto] = useState(false)
  const [busca, setBusca] = useState('')
  const [ativo, setAtivo] = useState(0)
  const raiz = useRef(null)
  const visiveis = busca ? lista.filter((o) => o.value && o.label.toLowerCase().includes(busca.toLowerCase())) : lista
  const atual = lista.find((o) => o.value === String(value)) ?? lista[0]

  useEffect(() => {
    if (!aberto) return
    const fora = (e) => !raiz.current.contains(e.target) && setAberto(false)
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])

  useEffect(() => {
    raiz.current.querySelector('.select-op.ativo')?.scrollIntoView({ block: 'nearest' })
  }, [ativo, aberto])

  const abrir = () => {
    setBusca('')
    setAtivo(Math.max(lista.indexOf(atual), 0))
    setAberto(true)
  }
  const escolher = (o) => {
    if (o) onChange({ target: { value: o.value } })
    setAberto(false)
    raiz.current.querySelector('.select-btn').focus()
  }
  const teclas = (e) => {
    if (e.key === 'ArrowDown') setAtivo((i) => Math.min(i + 1, visiveis.length - 1))
    else if (e.key === 'ArrowUp') setAtivo((i) => Math.max(i - 1, 0))
    else if (e.key === 'Enter') escolher(visiveis[ativo])
    else if (e.key === 'Escape') escolher(null)
    else return
    e.preventDefault()
  }

  return (
    <div className="select" ref={raiz}>
      <button type="button" className={`select-btn ${atual.value ? '' : 'vazio'}`} aria-label={ariaLabel} aria-haspopup="listbox" aria-expanded={aberto}
        onClick={() => (aberto ? setAberto(false) : abrir())}
        onKeyDown={(e) => !aberto && ['ArrowDown', 'Enter', ' '].includes(e.key) && (e.preventDefault(), abrir())}>
        {atual.label}
      </button>
      {aberto && (
        <div className="select-pop" onKeyDown={teclas}>
          {lista.length > 6 && (
            <input autoFocus className="select-busca" placeholder="Pesquisar" value={busca} aria-label="Pesquisar opções"
              onChange={(e) => { setBusca(e.target.value); setAtivo(0) }} />
          )}
          <ul role="listbox" tabIndex={-1} ref={(el) => lista.length <= 6 && el?.focus()}>
            {visiveis.map((o, i) => (
              <li key={o.value} role="option" aria-selected={o.value === atual.value}
                className={`select-op ${i === ativo ? 'ativo' : ''}`}
                onPointerEnter={() => setAtivo(i)} onClick={() => escolher(o)}>
                {o.label}
              </li>
            ))}
            {visiveis.length === 0 && <li className="select-nada">Nada encontrado</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
