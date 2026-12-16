import dados from './carros.json'

export const carros = dados.carros
export const itensSerie = dados.itensSerie
export const marcas = [...new Set(carros.map((c) => c.marca))].sort()
export const modelosDe = (marca) => [...new Set(carros.filter((c) => !marca || c.marca === marca).map((c) => c.modelo))].sort()
export const anos = [...new Set(carros.map((c) => c.ano))].sort()
export const cambios = [...new Set(carros.map((c) => c.cambio))].sort()
export const buscarCarro = (id) => carros.find((c) => String(c.id) === String(id))
