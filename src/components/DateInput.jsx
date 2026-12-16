import { useEffect, useRef, useState } from 'react'

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const iso = (d) => d.toLocaleDateString('sv-SE') // AAAA-MM-DD no fuso local
const deIso = (s) => new Date(`${s}T12:00`)

// Calendário no estilo do site. value/onChange em 'AAAA-MM-DD'. desabilitado(date) bloqueia dias (ex.: loja fechada).
export default function DateInput({ value, onChange, min, desabilitado = () => false, required, 'aria-label': ariaLabel }) {
  const [aberto, setAberto] = useState(false)
  const [acima, setAcima] = useState(false) // abre para cima se não couber embaixo
  const [mes, setMes] = useState(() => deIso(value || min || iso(new Date())))
  const raiz = useRef(null)

  useEffect(() => {
    if (!aberto) return
    const fora = (e) => !raiz.current.contains(e.target) && setAberto(false)
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto])

  const ano = mes.getFullYear(), m = mes.getMonth()
  const vazios = new Date(ano, m, 1).getDay()
  const dias = Array.from({ length: new Date(ano, m + 1, 0).getDate() }, (_, i) => new Date(ano, m, i + 1, 12))
  const podeVoltar = !min || new Date(ano, m, 1) > deIso(min)
  const hoje = iso(new Date())

  return (
    <div className="select" ref={raiz} onKeyDown={(e) => e.key === 'Escape' && setAberto(false)}>
      <div className="select-campo data-campo">
        <button type="button" className={`select-btn ${value ? '' : 'vazio'}`} aria-label={ariaLabel} aria-expanded={aberto} onClick={() => { setAcima(window.innerHeight - raiz.current.getBoundingClientRect().bottom < 340); setAberto(!aberto) }}>
          {value ? deIso(value).toLocaleDateString('pt-BR') : 'dd/mm/aaaa'}
        </button>
        {/* Campo invisível só para o formulário cobrar a data quando for obrigatória. */}
        {required && <input className="campo-validacao" tabIndex={-1} aria-hidden="true" required value={value} onChange={() => {}} />}
      </div>
      {aberto && (
        <div className={`select-pop calendario ${acima ? 'acima' : ''}`}>
          <div className="cal-topo">
            <button type="button" aria-label="Mês anterior" disabled={!podeVoltar} onClick={() => setMes(new Date(ano, m - 1, 1))}>‹</button>
            <strong>{MESES[m]} de {ano}</strong>
            <button type="button" aria-label="Próximo mês" onClick={() => setMes(new Date(ano, m + 1, 1))}>›</button>
          </div>
          <div className="cal-grade">
            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => <span key={i} className="cal-sem">{d}</span>)}
            {Array.from({ length: vazios }, (_, i) => <span key={`v${i}`} />)}
            {dias.map((d) => {
              const s = iso(d)
              return (
                <button key={s} type="button" disabled={(min && s < min) || desabilitado(d)} aria-pressed={s === value}
                  className={s === hoje ? 'cal-hoje' : ''} onClick={() => { onChange(s); setAberto(false) }}>
                  {d.getDate()}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
