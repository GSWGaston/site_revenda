# Site de revenda de carros

React + Vite. Site estático, sem backend por enquanto.

```bash
npm install
npm run dev     # desenvolvimento em http://localhost:5173
npm run build   # gera a pasta dist/ para publicar
npm test        # testes das funções de filtro, financiamento e horário
```

## Onde mexer

- `src/data/loja.js` — nome, endereço, telefone, horários e texto "Sobre" da loja.
- `src/data/carros.json` — estoque de exemplo (status: `disponivel`, `reservado`, `vendido`; `destaque: true` aparece no carrossel; `fotos`: lista de URLs, sem foto mostra uma silhueta na cor do carro).
- `src/styles.css` — cores no topo do arquivo (`:root`).

## Pendente

- Agendamento de test drive é só visual (não envia nada).
- Dados vêm de arquivo; depois trocar por banco/painel administrativo.
