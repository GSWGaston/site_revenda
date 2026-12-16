// Dados da loja: troque aqui quando o site for para uma revenda específica.
export const loja = {
  nome: 'AutoPrime Veículos',
  slogan: 'Seminovos revisados, com procedência e garantia',
  telefone: '(11) 4000-0000',
  whatsapp: '5511900000000',
  email: 'contato@autoprime.com.br',
  endereco: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
  // Texto usado na busca do Google Maps embutido.
  mapaBusca: 'Av. Paulista, 1000, São Paulo - SP',
  // Índice = dia da semana (0 = domingo). null = fechado.
  horarios: [
    null,
    { abre: '08:00', fecha: '18:00' },
    { abre: '08:00', fecha: '18:00' },
    { abre: '08:00', fecha: '18:00' },
    { abre: '08:00', fecha: '18:00' },
    { abre: '08:00', fecha: '18:00' },
    { abre: '09:00', fecha: '13:00' },
  ],
  sobre: [
    'Há mais de 15 anos no mercado, a AutoPrime nasceu com o objetivo de tornar a compra de um seminovo simples, segura e transparente.',
    'Todos os veículos passam por vistoria cautelar, revisão completa e têm o histórico verificado antes de entrar no nosso estoque. Trabalhamos com as principais financeiras e aceitamos seu usado na troca.',
  ],
  diferenciais: ['Vistoria cautelar aprovada', 'Garantia de 3 meses', 'Financiamento facilitado', 'Aceitamos seu usado na troca'],
}
