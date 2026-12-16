import { useState } from 'react'
import Select from './Select.jsx'
import { brl2, parcela } from '../lib/utils.js'

const PRAZOS = [12, 24, 36, 48, 60]

export default function Financiamento({ preco }) {
  const [entrada, setEntrada] = useState(Math.round(preco * 0.3))
  const [prazo, setPrazo] = useState(48)
  const [taxa, setTaxa] = useState(1.79)
  const financiado = Math.max(preco - entrada, 0)
  const valorParcela = parcela(financiado, taxa, prazo)

  return (
    <div className="box">
      <h2>Simular financiamento</h2>
      <label>
        Entrada (R$)
        <input type="number" min="0" max={preco} step="1000" inputMode="numeric" value={entrada} onChange={(e) => setEntrada(Math.min(Number(e.target.value), preco))} />
      </label>
      <input type="range" min="0" max={preco} step="5000" value={entrada} onChange={(e) => setEntrada(Number(e.target.value))} aria-label="Entrada" />
      <div className="linha-2">
        <div className="rotulo">
          Prazo
          <Select aria-label="Prazo" value={prazo} onChange={(e) => setPrazo(Number(e.target.value))}
            options={PRAZOS.map((p) => ({ value: String(p), label: `${p}x` }))} />
        </div>
        <label>
          Juros (% a.m.)
          <input type="number" min="0" max="10" step="0.01" value={taxa} onChange={(e) => setTaxa(Number(e.target.value))} />
        </label>
      </div>
      <dl className="simulacao">
        <dt>Valor financiado</dt><dd>{brl2(financiado)}</dd>
        <dt>Total a prazo</dt><dd>{brl2(valorParcela * prazo + entrada)}</dd>
      </dl>
      <p className="parcela">{prazo}x de <strong>{brl2(valorParcela)}</strong></p>
      <p className="aviso">Simulação ilustrativa pela tabela Price. Valores sujeitos à análise de crédito.</p>
    </div>
  )
}
