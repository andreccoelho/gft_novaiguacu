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

Site: https://www.gfteamnovaiguacu.com.br (hospedado no GitHub Pages, branch `gh-pages`)

## Domínio (registro.br + GitHub Pages)

O arquivo `public/CNAME` diz ao GitHub Pages qual é o domínio e vai para o build a cada
deploy. Não apague: sem ele, o próximo `npm run deploy` desliga o domínio.

Registros DNS no registro.br (zona do `gfteamnovaiguacu.com.br`, usando o DNS do Registro.br):

| Tipo | Nome | Valor |
|---|---|---|
| CNAME | `www` | `andreccoelho.github.io.` |
| A | *(vazio, domínio raiz)* | `185.199.108.153` |
| A | *(vazio)* | `185.199.109.153` |
| A | *(vazio)* | `185.199.110.153` |
| A | *(vazio)* | `185.199.111.153` |
| AAAA | *(vazio)* | `2606:50c0:8000::153` |
| AAAA | *(vazio)* | `2606:50c0:8001::153` |
| AAAA | *(vazio)* | `2606:50c0:8002::153` |
| AAAA | *(vazio)* | `2606:50c0:8003::153` |

O domínio raiz (sem `www`) redireciona sozinho para o `www`. No GitHub, em
Settings → Pages, o "Custom domain" fica `www.gfteamnovaiguacu.com.br` com "Enforce HTTPS" marcado.

## Onde editar

| O quê | Onde |
|---|---|
| WhatsApp, endereço, Instagram | `src/data/site.js` (topo do arquivo) |
| Textos, turmas, horários, professores, galeria | `src/data/site.js` |
| Cores, fontes, espaçamentos (design tokens) | `src/styles/GlobalStyle.js` |
| Temas claro, escuro e verde (seções) | `src/styles/temas.js` |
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

- Demais professores e monitores
- Vídeos curtos para a galeria
