import { useEffect, useRef, useState } from 'react'

// Substitui <select> no estilo do site. onChange recebe { target: { value } } como o nativo,
// para quem usa não precisar mudar. options: lista de strings ou { value, label }; placeholder vira a opção de valor ''.
// Em listas longas o próprio campo vira a pesquisa quando aberto.
export default function Select({ value, onChange, options, placeholder, required, disabled, 'aria-label': ariaLabel }) {
  const lista = [...(placeholder ? [{ value: '', label: placeholder }] : []), ...options.map((o) => (typeof o === 'object' ? o : { value: String(o), label: String(o) }))]
  const [aberto, setAberto] = useState(false)
  const [acima, setAcima] = useState(false) // abre para cima se não couber embaixo
  const [busca, setBusca] = useState('')
  const [ativo, setAtivo] = useState(0)
  const raiz = useRef(null)
  const pesquisavel = lista.length > 6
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
    setAcima(window.innerHeight - raiz.current.getBoundingClientRect().bottom < 300)
    setAberto(true)
  }
  const escolher = (o) => {
    if (o) onChange({ target: { value: o.value } })
    setAberto(false)
  }
  const teclas = (e) => {
    if (!aberto) {
      if (['ArrowDown', 'Enter', ' '].includes(e.key)) (e.preventDefault(), abrir())
      return
    }
    if (e.key === 'ArrowDown') setAtivo((i) => Math.min(i + 1, visiveis.length - 1))
    else if (e.key === 'ArrowUp') setAtivo((i) => Math.max(i - 1, 0))
    else if (e.key === 'Enter') escolher(visiveis[ativo])
    else if (e.key === 'Escape') escolher(null)
    else if (e.key === 'Tab') return setAberto(false)
    else return
    e.preventDefault()
  }

  return (
    <div className="select" ref={raiz}>
      <div className="select-campo">
        <input className={`select-btn ${atual.value ? '' : 'vazio'}`} role="combobox" aria-label={ariaLabel} aria-expanded={aberto} aria-autocomplete="list"
        readOnly={!pesquisavel} value={aberto && pesquisavel ? busca : atual.label} placeholder={atual.label}
        onClick={() => (aberto ? !pesquisavel && setAberto(false) : abrir())} onKeyDown={teclas}
        disabled={disabled} onChange={(e) => { setBusca(e.target.value); setAtivo(0); setAberto(true) }} />
        {required && <input className="campo-validacao" tabIndex={-1} aria-hidden="true" required value={value} onChange={() => {}} />}
      </div>
      {placeholder && atual.value && (
        <button type="button" className="select-limpar" aria-label={`Limpar ${ariaLabel ?? 'filtro'}`} title="Limpar"
          onClick={() => escolher(lista[0])}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 3 11.5 10.5M9 9.5l5.5 5.5M8 10l-4 4.5c-.6.7-.5 1.7.2 2.3l2 1.7c.7.6 1.7.5 2.3-.1L13 14.5M6 13.5l4 4M3.5 21H11" />
          </svg>
        </button>
      )}
      {aberto && (
        <div className={`select-pop ${acima ? 'acima' : ''}`}>
          <ul role="listbox">
            {visiveis.map((o, i) => (
              <li key={o.value} role="option" aria-selected={o.value === atual.value}
                className={`select-op ${i === ativo ? 'ativo' : ''}`}
                onPointerEnter={() => setAtivo(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => escolher(o)}>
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
