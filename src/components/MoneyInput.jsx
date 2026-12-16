import { useEffect, useState } from 'react'
import { brl2, reaisDoTexto } from '../lib/utils.js'

const formatar = (v) => (v === '' ? '' : brl2(Number(v)))

// Campo de dinheiro que formata sozinho (R$ 95.000,00). value/onChange em número, ou '' quando vazio.
// Texto em estado próprio: quando o valor vem da URL (atualiza depois), o cursor não pula.
export default function MoneyInput({ value, onChange, ...props }) {
  const [texto, setTexto] = useState(formatar(value))
  useEffect(() => {
    if (reaisDoTexto(texto) !== (value === '' ? '' : Number(value))) setTexto(formatar(value))
  }, [value])
  return (
    <input type="text" inputMode="numeric" {...props} value={texto}
      onChange={(e) => {
        const v = reaisDoTexto(e.target.value)
        setTexto(formatar(v))
        onChange(v)
      }} />
  )
}
