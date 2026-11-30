# GFTeam Nova Iguaçu — Site institucional

Site one-page da GFTeam Nova Iguaçu, feito em React (webpack + styled-components) sobre a base do projeto.

## Rodar localmente

```bash
npm install
npm start          # abre em http://localhost:3000
```

(`npm run start-windows` e `npm run start-linux` continuam funcionando.)

## Build e publicação

```bash
npm run build      # gera a pasta build/
npm run deploy     # publica no GitHub Pages (branch gh-pages)
```

URL do Pages: https://andreccoelho.github.io/gft_novaiguacu

## Onde editar

| O quê | Onde |
|---|---|
| WhatsApp, endereço, Instagram | `src/data/site.js` (topo do arquivo) |
| Textos, turmas, horários, professores, galeria | `src/data/site.js` |
| Cores e fontes | `src/styles/GlobalStyle.js` |
| Cada seção | `src/components/<Secao>/<Secao>.jsx` + `Style.js` |
| Fotos | `public/imagens/fotos/` |

## Pendências (marcadas com `TODO` no código)

- Número do WhatsApp e endereço completo (`src/data/site.js`)
- Arquivo oficial do logo (cabeçalho)
- Planos e valores
- Depoimentos de alunos
- Demais professores e monitores
- Mapa incorporado do Google Maps
- Vídeos curtos em MP4 para a galeria
