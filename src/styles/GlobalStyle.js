import { createGlobalStyle } from "styled-components";
import { temaClaro, temaEscuro } from "./temas";

// Design tokens do site. Use sempre as variáveis; não escreva cores soltas nos componentes.
// Base clara como no site da matriz (gfteamofficial.com.br), títulos condensados em caixa alta.
const GlobalStyle = createGlobalStyle`
  :root {
    /* Paleta da marca: cores do brasão GFT, nos tons do site da matriz. */
    --green: #0A7A3A;
    --green-hover: #08652F;
    --yellow: #FFCB05;
    --blue: #0088CB;
    --red: #ED1C24;
    --ink: #242C28;                     /* grafite: mais suave que preto puro sobre o branco */
    --pink: #FF7AB6;
    --pink-soft: rgba(255, 122, 182, .14);
    --whatsapp: #25D366;
    --on-whatsapp: #06331A;

    /* Cores semânticas (tema claro); ver styles/temas.js. */
    ${temaClaro}

    /* Tipografia: 2 famílias. Poppins (a mesma da matriz) no texto e
       Barlow Condensed nos títulos em caixa alta. */
    --font: Poppins, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --font-display: "Barlow Condensed", "Arial Narrow", "Roboto Condensed", sans-serif;
    --fs-h1: clamp(3rem, 1.6rem + 5vw, 5.25rem);
    --fs-h2: clamp(2.25rem, 1.55rem + 2.8vw, 3.5rem);
    --fs-h3: clamp(1.375rem, 1.2rem + .6vw, 1.625rem);
    --fs-lead: clamp(1.0625rem, 1rem + .3vw, 1.1875rem);
    --fs-body: 1rem;
    --fs-sm: .9375rem;
    --fs-xs: .8125rem;
    --lh: 1.6;
    --lh-tight: 1;

    /* Espaçamento em escala de 4/8px. */
    --s-1: 4px;
    --s-2: 8px;
    --s-3: 12px;
    --s-4: 16px;
    --s-5: 24px;
    --s-6: 32px;
    --s-7: 48px;
    --s-8: 64px;
    --s-9: 96px;
    --section-y: clamp(64px, 5vw + 40px, 112px);
    --gutter: clamp(20px, 4vw, 40px);
    --maxw: 1200px;
    --measure: 62ch;

    /* Forma e profundidade. */
    --radius-sm: 8px;
    --radius: 14px;
    --radius-lg: 20px;
    --radius-pill: 999px;
    --shadow-sm: 0 1px 2px rgba(36, 44, 40, .08);
    --shadow: 0 8px 24px rgba(36, 44, 40, .12);
    --shadow-lg: 0 18px 48px rgba(36, 44, 40, .2);

    /* Movimento. */
    --ease: cubic-bezier(.2, .7, .2, 1);
    --dur: .2s;

    --header-h: 72px;
  }

  .tema-escuro { ${temaEscuro} }

  *, *::before, *::after { box-sizing: border-box; }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: calc(var(--header-h) + var(--s-4));
    -webkit-text-size-adjust: 100%;
  }

  body {
    margin: 0;
    font-family: var(--font);
    font-size: var(--fs-body);
    line-height: var(--lh);
    color: var(--text);
    background: var(--bg);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
  }

  img { display: block; max-width: 100%; height: auto; }
  picture { display: contents; }

  p { margin: 0; }
  h1, h2, h3, h4 { margin: 0; text-wrap: balance; }

  a { color: var(--link); text-underline-offset: 3px; }
  a:hover { color: var(--text); }

  :focus-visible {
    outline: 3px solid var(--blue);
    outline-offset: 3px;
    border-radius: 4px;
  }

  ::selection { background: var(--yellow); color: var(--ink); }

  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }
  a.sr-only:focus {
    position: fixed; top: var(--s-2); left: var(--s-2); z-index: 100;
    width: auto; height: auto; margin: 0; padding: var(--s-3) var(--s-4); clip: auto;
    background: var(--yellow); color: var(--ink); border-radius: var(--radius-sm);
    font-weight: 600;
  }

  /* Entrada suave ao rolar (ver hooks/useReveal.js). */
  .reveal {
    opacity: 0;
    transform: translateY(14px);
    transition: opacity .6s var(--ease), transform .6s var(--ease);
  }
  .reveal.is-visible { opacity: 1; transform: none; }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      transition-duration: .01ms !important;
      animation-duration: .01ms !important;
      animation-iteration-count: 1 !important;
    }
    .reveal { opacity: 1; transform: none; }
  }
`;

export default GlobalStyle;
