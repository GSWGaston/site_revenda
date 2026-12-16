import { useState } from 'react'
import { loja } from '../data/loja.js'
import DateInput from './DateInput.jsx'
import Select from './Select.jsx'

const hojeISO = () => new Date().toLocaleDateString('sv-SE') // AAAA-MM-DD no fuso local

// shortcut: só visual por enquanto, não envia para lugar nenhum. Ligar a WhatsApp/e-mail/banco depois.
export default function TestDrive({ carro }) {
  const [enviado, setEnviado] = useState(false)
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const dia = data ? loja.horarios[new Date(`${data}T12:00`).getDay()] : null
  const horas = dia ? horasEntre(dia.abre, dia.fecha) : []

  if (carro.status === 'vendido') {
    return <div className="box"><h2>Agendar test drive</h2><p>Este veículo já foi vendido. Veja os similares abaixo.</p></div>
  }
  if (enviado) {
    return (
      <div className="box sucesso">
        <h2>Pedido enviado!</h2>
        <p>Entraremos em contato para confirmar seu test drive do {carro.nome}.</p>
        <button className="btn-link" onClick={() => setEnviado(false)}>Fazer outro agendamento</button>
      </div>
    )
  }
  return (
    <form className="box" id="test-drive" onSubmit={(e) => { e.preventDefault(); setEnviado(true) }}>
      <h2>Agendar test drive</h2>
      <label>Nome<input required autoComplete="name" /></label>
      <label>Telefone<input required type="tel" autoComplete="tel" placeholder="(00) 00000-0000" /></label>
      <label>E-mail<input type="email" autoComplete="email" /></label>
      <div className="linha-2">
        <div className="rotulo">
          Data
          <DateInput aria-label="Data" required min={hojeISO()} value={data} onChange={(d) => { setData(d); setHora('') }}
            desabilitado={(d) => !loja.horarios[d.getDay()]} />
        </div>
        <div className="rotulo">
          Horário
          <Select aria-label="Horário" required disabled={!horas.length} value={hora} onChange={(e) => setHora(e.target.value)}
            placeholder={data ? 'Escolha' : 'Escolha a data'} options={horas} />
        </div>
      </div>
      <button className="btn" type="submit">Solicitar agendamento</button>
    </form>
  )
}

function horasEntre(abre, fecha) {
  const lista = []
  for (let h = Number(abre.slice(0, 2)); h < Number(fecha.slice(0, 2)); h++) lista.push(`${String(h).padStart(2, '0')}:00`)
  return lista
}
