import { css } from "styled-components";

// Três temas de cor. O claro é o padrão (:root, segue o site da matriz GFTeam);
// o escuro e o verde redefinem as mesmas variáveis só dentro da seção que os usa.
// Os componentes usam apenas as variáveis semânticas (--bg, --text, --accent...),
// então funcionam em qualquer tema sem mudança.

export const temaClaro = css`
  --bg: #FFFFFF;
  --bg-2: #F4F6F5;
  --surface: #FFFFFF;
  --surface-2: #EEF1EF;
  --border: #E1E6E3;
  --border-strong: #C3CBC6;
  --hover: rgba(17, 23, 20, .05);
  --text: #111714;
  --text-muted: #4E5A53;
  --text-subtle: #626E67;
  --accent: var(--green);            /* texto de destaque (eyebrow, horários) */
  --accent-line: var(--yellow);      /* traços e filetes decorativos */
  --primary: var(--green);           /* botão principal */
  --primary-hover: var(--green-hover);
  --on-primary: #FFFFFF;
  --primary-glow: rgba(10, 122, 58, .22);
  --link: #006FA8;
  --info: #006FA8;
  --info-soft: rgba(0, 136, 203, .1);
  --info-strong: #0077B6;
  --star: #F2B200;
  --shadow-card: 0 1px 2px rgba(17, 23, 20, .04), 0 8px 24px rgba(17, 23, 20, .06);
  color-scheme: light;
`;

export const temaEscuro = css`
  --bg: #111714;
  --bg-2: #151D19;
  --surface: #1B2520;
  --surface-2: #233029;
  --border: rgba(255, 255, 255, .1);
  --border-strong: rgba(255, 255, 255, .22);
  --hover: rgba(255, 255, 255, .06);
  --text: #F3F6F4;
  --text-muted: #B3BEB8;
  --text-subtle: #8F9B95;
  --accent: var(--yellow);
  --accent-line: var(--yellow);
  --primary: var(--yellow);
  --primary-hover: #FFD83D;
  --on-primary: #111714;
  --primary-glow: rgba(255, 203, 5, .2);
  --link: #7AC4F0;
  --info: #7AC4F0;
  --info-soft: rgba(122, 196, 240, .14);
  --info-strong: #0077B6;
  --star: var(--yellow);
  --shadow-card: none;
  color-scheme: dark;
  background: var(--bg);
  color: var(--text);
`;

// Painel verde do hero, como o bloco verde do site da matriz.
export const temaVerde = css`
  ${temaEscuro}
  --bg: var(--green);
  --surface: rgba(255, 255, 255, .1);
  --border: rgba(255, 255, 255, .22);
  --border-strong: rgba(255, 255, 255, .55);
  --hover: rgba(255, 255, 255, .1);
  --text: #FFFFFF;
  --text-muted: #E3F1E8;
  --text-subtle: #D2E8DA;
  --accent: #FFFFFF;                 /* amarelo sobre verde não passa no AA em texto pequeno */
`;
