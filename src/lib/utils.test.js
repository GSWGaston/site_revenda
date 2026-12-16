import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reaisDoTexto, brl2, parcela, statusLoja, filtrarCarros, filtrosDaUrl, filtrosParaUrl, FILTROS_VAZIOS, similares } from './utils.js'

test('parcela pela tabela Price', () => {
  assert.equal(Math.round(parcela(100000, 1, 12) * 100) / 100, 8884.88)
  assert.equal(parcela(1200, 0, 12), 100)
  assert.equal(parcela(0, 1.5, 48), 0)
})

const horarios = [null, { abre: '08:00', fecha: '18:00' }, null, null, null, null, { abre: '09:00', fecha: '13:00' }]
const dia = (d, h, m = 0) => new Date(2026, 11, 13 + d, h, m) // 13/12/2026 é domingo

test('status da loja', () => {
  assert.deepEqual(statusLoja(horarios, dia(1, 10)), { aberto: true, texto: 'Aberto agora · fecha às 18:00' })
  assert.equal(statusLoja(horarios, dia(1, 7)).texto, 'Fechado · abre hoje às 08:00')
  assert.equal(statusLoja(horarios, dia(1, 18)).texto, 'Fechado · abre sábado às 09:00')
  assert.equal(statusLoja(horarios, dia(0, 10)).texto, 'Fechado · abre amanhã às 08:00')
})

const carros = [
  { id: 1, marca: 'A', modelo: 'X', versao: 'Câmbio Automático', ano: 2020, preco: 50000, km: 10000, cambio: 'Manual', carroceria: 'Hatch', status: 'disponivel', itens: ['Airbag'] },
  { id: 2, marca: 'B', modelo: 'Y', versao: 'Turbo', ano: 2023, preco: 150000, km: 5000, cambio: 'Automático', carroceria: 'SUV', status: 'disponivel', itens: ['Airbag', 'Teto solar'] },
  { id: 3, marca: 'A', modelo: 'Z', versao: '', ano: 2022, preco: 60000, km: 30000, cambio: 'Manual', carroceria: 'Hatch', status: 'vendido', itens: [] },
]

test('filtros', () => {
  const f = (x) => filtrarCarros(carros, { ...FILTROS_VAZIOS, ...x }).map((c) => c.id)
  assert.deepEqual(f({}), [1, 2, 3])
  assert.deepEqual(f({ marca: 'A' }), [1, 3])
  assert.deepEqual(f({ anoMin: '2021', precoMax: '100000' }), [3])
  assert.deepEqual(f({ itens: ['Teto solar'] }), [2])
  assert.deepEqual(f({ kmMax: '10000', cambio: 'Manual' }), [1])
  assert.deepEqual(f({ q: '  a automatico ' }), [1])
  assert.deepEqual(f({ q: 'b TURBO' }), [2])
  assert.deepEqual(f({ q: 'nada' }), [])
})

test('filtros ida e volta pela URL', () => {
  const f = { ...FILTROS_VAZIOS, q: 'corolla xei', marca: 'Toyota', itens: ['Teto solar', 'Câmera de ré'] }
  assert.deepEqual(filtrosDaUrl(filtrosParaUrl(f)), f)
})

test('similares ignora o próprio e vendidos', () => {
  assert.deepEqual(similares(carros[0], carros).map((c) => c.id), [2])
})

test('máscara de dinheiro', () => {
  assert.equal(reaisDoTexto('R$ 95.000,00'), 95000)
  assert.equal(reaisDoTexto('R$ 95.000,005'), 950000.05)
  assert.equal(reaisDoTexto('R$ '), '')
  assert.equal(reaisDoTexto(brl2(1234.5)), 1234.5)
})
