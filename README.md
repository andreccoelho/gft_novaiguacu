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
| Cores, fontes, espaçamentos (design tokens) | `src/styles/GlobalStyle.js` |
| Botões, títulos e cartões compartilhados | `src/components/UI/Style.js` |
| Cada seção | `src/components/<Secao>/<Secao>.jsx` + `Style.js` |
| Fotos (originais) | `fotos-originais/` |
| Imagem de compartilhamento | `public/imagens/compartilhar.jpg` (modelo em `scripts/compartilhar.html`) |

## Fotos

As fotos originais ficam em `fotos-originais/` (fora do build). Para trocar ou adicionar uma,
coloque o JPG lá e rode:

```bash
python3 scripts/otimizar-fotos.py   # requer Pillow: pip install pillow
```

O script gera versões AVIF e WebP em 480, 800 e 1200 px em `public/imagens/fotos/` e atualiza
`src/data/fotos.json`. No código, use `<Foto nome="nome-do-arquivo" alt="..." />`.

## Pendências (marcadas com `TODO` no código)

- Endereço completo: libera o mapa e o "Como chegar" exato (`src/data/site.js`, `public/index.html`)
- Horário de fechamento e se abre aos sábados (`src/data/site.js`, JSON-LD em `public/index.html`)
- Planos e valores
- Demais professores e monitores
- Confirmar títulos da professora Valéria (possível duplicata do Sul-Americano)
- Vídeos curtos para a galeria
