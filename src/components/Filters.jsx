import { marcas, modelosDe, anos, cambios, itensSerie } from '../data/index.js'
import Select from './Select.jsx'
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
      <div className="rotulo">
        Marca
        <Select aria-label="Marca" value={valores.marca} onChange={setMarca} placeholder="Todas" options={marcas} />
      </div>
      <div className="rotulo">
        Modelo
        <Select aria-label="Modelo" value={valores.modelo} onChange={set('modelo')} placeholder="Todos" options={modelosDe(valores.marca)} />
      </div>
      <fieldset>
        <legend>Ano</legend>
        <Select aria-label="Ano mínimo" value={valores.anoMin} onChange={set('anoMin')} placeholder="De" options={anos} />
        <Select aria-label="Ano máximo" value={valores.anoMax} onChange={set('anoMax')} placeholder="Até" options={anos} />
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
      <div className="rotulo">
        Câmbio
        <Select aria-label="Câmbio" value={valores.cambio} onChange={set('cambio')} placeholder="Todos" options={cambios} />
      </div>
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
