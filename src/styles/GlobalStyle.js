import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  :root {
    --ink: #111714;
    --paper: #F6F7F5;
    --white: #FFFFFF;
    --line: #E3E7E4;
    --green: #007A3D;
    --green-d: #005C2E;
    --green-t: #EAF4EE;
    --green-l: #7FD1A3;
    --yellow: #FFD100;
    --muted: #56605B;
    --muted-d: #AEB8B2;
    --radius: 12px;
    --font: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
    --font-display: "Inter Tight", Inter, system-ui, sans-serif;
    --header-h: 72px;
  }

  *, *::before, *::after { box-sizing: border-box; }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: var(--header-h);
  }

  body {
    margin: 0;
    font-family: var(--font);
    font-size: 17px;
    line-height: 1.65;
    color: var(--ink);
    background: var(--paper);
    -webkit-font-smoothing: antialiased;
  }

  img { display: block; max-width: 100%; }

  a { color: var(--green); }
  a:hover { color: var(--green-d); }

  a:focus-visible, button:focus-visible {
    outline: 3px solid var(--green-l);
    outline-offset: 3px;
  }

  h1, h2, h3, h4 { margin: 0; }

  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }
  a.sr-only:focus {
    position: fixed; top: 8px; left: 8px; z-index: 100;
    width: auto; height: auto; margin: 0; padding: 10px 16px; clip: auto;
    background: var(--white); color: var(--ink); border-radius: 8px;
  }

  /* Placeholder visível para conteúdo que ainda falta */
  .ph {
    background: #FFF4C2;
    color: #5C4A00;
    border-radius: 4px;
    padding: 0 4px;
    font-weight: 600;
  }

  /* Fade-in no scroll (ver hooks/useReveal.js) */
  .reveal {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity .7s ease, transform .7s cubic-bezier(.2, .7, .2, 1);
  }
  .reveal.is-visible { opacity: 1; transform: none; }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { transition: none !important; animation: none !important; }
    .reveal { opacity: 1; transform: none; }
  }

  @media (max-width: 600px) {
    body { font-size: 16px; }
  }
`;

export default GlobalStyle;
