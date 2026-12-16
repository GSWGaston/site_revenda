export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
export const brl2 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
// Máscara de dinheiro: os dígitos digitados são centavos ("9500000" -> 95000). Sem dígitos -> ''.
export const reaisDoTexto = (texto) => {
  const d = texto.replace(/\D/g, '')
  return d ? Number(d) / 100 : ''
}
export const km = (v) => `${v.toLocaleString('pt-BR')} km`

export const STATUS = {
  disponivel: 'Disponível',
  reservado: 'Reservado',
  vendido: 'Vendido',
}

export const FILTROS_VAZIOS = { q: '', marca: '', modelo: '', anoMin: '', anoMax: '', precoMin: '', precoMax: '', kmMin: '', kmMax: '', cambio: '', itens: [] }

// Filtros vivem na URL (?marca=Toyota&itens=Teto solar,Câmera de ré) para a busca poder ser compartilhada.
export function filtrosDaUrl(params) {
  const f = { ...FILTROS_VAZIOS }
  for (const k of Object.keys(f)) if (k !== 'itens') f[k] = params.get(k) ?? ''
  f.itens = params.get('itens')?.split(',').filter(Boolean) ?? []
  return f
}

export function filtrosParaUrl(f) {
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(f)) {
    const val = Array.isArray(v) ? v.join(',') : v
    if (val !== '') p.set(k, val)
  }
  return p
}

const normalizar = (t) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

// Busca livre: todas as palavras precisam aparecer em marca/modelo/versão (sem diferenciar acento e maiúscula).
const casaTexto = (c, q) => {
  const alvo = normalizar(`${c.marca} ${c.modelo} ${c.versao}`)
  return normalizar(q).split(/\s+/).filter(Boolean).every((p) => alvo.includes(p))
}

const entre = (v, min, max) => (min === '' || v >= Number(min)) && (max === '' || v <= Number(max))

export function filtrarCarros(carros, f) {
  return carros.filter(
    (c) =>
      casaTexto(c, f.q) &&
      (!f.marca || c.marca === f.marca) &&
      (!f.modelo || c.modelo === f.modelo) &&
      (!f.cambio || c.cambio === f.cambio) &&
      entre(c.ano, f.anoMin, f.anoMax) &&
      entre(c.preco, f.precoMin, f.precoMax) &&
      entre(c.km, f.kmMin, f.kmMax) &&
      f.itens.every((i) => c.itens.includes(i)),
  )
}

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
const minutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

// horarios[diaDaSemana] = { abre: 'HH:MM', fecha: 'HH:MM' } ou null.
export function statusLoja(horarios, agora = new Date()) {
  const dia = agora.getDay()
  const min = agora.getHours() * 60 + agora.getMinutes()
  const hoje = horarios[dia]
  if (hoje && min >= minutos(hoje.abre) && min < minutos(hoje.fecha)) {
    return { aberto: true, texto: `Aberto agora · fecha às ${hoje.fecha}` }
  }
  if (hoje && min < minutos(hoje.abre)) return { aberto: false, texto: `Fechado · abre hoje às ${hoje.abre}` }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7
    if (horarios[d]) {
      const quando = i === 1 ? 'amanhã' : DIAS[d]
      return { aberto: false, texto: `Fechado · abre ${quando} às ${horarios[d].abre}` }
    }
  }
  return { aberto: false, texto: 'Fechado' }
}

export const nomeDia = (i) => DIAS[i][0].toUpperCase() + DIAS[i].slice(1)

// Tabela Price: parcela fixa. taxaMensal em % (ex.: 1.79).
export function parcela(valorFinanciado, taxaMensal, meses) {
  if (valorFinanciado <= 0 || meses <= 0) return 0
  const i = taxaMensal / 100
  if (i === 0) return valorFinanciado / meses
  return (valorFinanciado * i) / (1 - (1 + i) ** -meses)
}

export function similares(carro, carros, n = 4) {
  return carros
    .filter((c) => c.id !== carro.id && c.status !== 'vendido')
    .map((c) => ({ c, score: (c.carroceria === carro.carroceria ? 0 : 1) + Math.abs(c.preco - carro.preco) / carro.preco }))
    .sort((a, b) => a.score - b.score)
    .slice(0, n)
    .map((x) => x.c)
}
