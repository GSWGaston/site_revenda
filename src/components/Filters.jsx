import { marcas, modelosDe, anos, cambios, itensSerie } from '../data/index.js'
import { FILTROS_VAZIOS } from '../lib/utils.js'

// Componente controlado: o Estoque guarda o estado na URL.
export default function Filters({ valores, onChange }) {
  const set = (campo) => (e) => onChange({ ...valores, [campo]: e.target.value })
  const setMarca = (e) => onChange({ ...valores, marca: e.target.value, modelo: '' })
  const toggleItem = (item) =>
    onChange({ ...valores, itens: valores.itens.includes(item) ? valores.itens.filter((i) => i !== item) : [...valores.itens, item] })

  return (
    <div className="filtros">
      <label>
        Buscar
        <input type="search" placeholder="Marca, modelo ou versão" value={valores.q} onChange={set('q')} />
      </label>
      <label>
        Marca
        <select value={valores.marca} onChange={setMarca}>
          <option value="">Todas</option>
          {marcas.map((m) => <option key={m}>{m}</option>)}
        </select>
      </label>
      <label>
        Modelo
        <select value={valores.modelo} onChange={set('modelo')}>
          <option value="">Todos</option>
          {modelosDe(valores.marca).map((m) => <option key={m}>{m}</option>)}
        </select>
      </label>
      <fieldset>
        <legend>Ano</legend>
        <select aria-label="Ano mínimo" value={valores.anoMin} onChange={set('anoMin')}>
          <option value="">De</option>
          {anos.map((a) => <option key={a}>{a}</option>)}
        </select>
        <select aria-label="Ano máximo" value={valores.anoMax} onChange={set('anoMax')}>
          <option value="">Até</option>
          {anos.map((a) => <option key={a}>{a}</option>)}
        </select>
      </fieldset>
      <fieldset>
        <legend>Preço (R$)</legend>
        <input type="number" min="0" step="1000" inputMode="numeric" placeholder="De" aria-label="Preço mínimo" value={valores.precoMin} onChange={set('precoMin')} />
        <input type="number" min="0" step="1000" inputMode="numeric" placeholder="Até" aria-label="Preço máximo" value={valores.precoMax} onChange={set('precoMax')} />
      </fieldset>
      <fieldset>
        <legend>Quilometragem</legend>
        <input type="number" min="0" step="1000" inputMode="numeric" placeholder="De" aria-label="Quilometragem mínima" value={valores.kmMin} onChange={set('kmMin')} />
        <input type="number" min="0" step="1000" inputMode="numeric" placeholder="Até" aria-label="Quilometragem máxima" value={valores.kmMax} onChange={set('kmMax')} />
      </fieldset>
      <label>
        Câmbio
        <select value={valores.cambio} onChange={set('cambio')}>
          <option value="">Todos</option>
          {cambios.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <fieldset className="itens">
        <legend>Itens de série{valores.itens.length > 0 && ` (${valores.itens.length})`}</legend>
        <div className="itens-lista">
          {itensSerie.map((item) => (
            <label key={item} className="check">
              <input type="checkbox" checked={valores.itens.includes(item)} onChange={() => toggleItem(item)} />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="button" className="btn-link" onClick={() => onChange(FILTROS_VAZIOS)}>Limpar filtros</button>
    </div>
  )
}
