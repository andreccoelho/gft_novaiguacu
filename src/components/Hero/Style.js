import styled from "styled-components";
import { temaEscuro } from "../../styles/temas";

// O hero fica no tema escuro; o resto da página é claro.
const HeroSection = styled.section`
  ${temaEscuro}
  position: relative;
  display: flex;
  align-items: center;
  min-height: min(calc(100svh - var(--header-h)), 760px);
  overflow: hidden;
  background: var(--bg);

  /* Celular e tablet em pé: foto em cima, texto embaixo. */
  @media (max-width: 700px) {
    min-height: 0;
    flex-direction: column;
    align-items: stretch;
  }
`;

// Foto à direita; a borda esquerda se dissolve no fundo.
const Photo = styled.div`
  position: absolute;
  inset: 0 0 0 auto;
  width: 52%;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 24%;
    -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 22%);
    mask-image: linear-gradient(90deg, transparent 0%, #000 22%);
  }

  @media (max-width: 700px) {
    position: relative;
    width: 100%;
    aspect-ratio: 5 / 4;
    img {
      object-position: 50% 30%;
      -webkit-mask-image: linear-gradient(180deg, #000 70%, transparent 100%);
      mask-image: linear-gradient(180deg, #000 70%, transparent 100%);
    }
  }
`;

const Content = styled.div`
  position: relative;
  width: 100%;
  padding: var(--s-8) 0;
  animation: heroIn .8s var(--ease) both;

  @keyframes heroIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: none; }
  }

  @media (max-width: 700px) { padding: 0 0 var(--s-7); margin-top: calc(-1 * var(--s-4)); }
`;

// Texto restrito à metade esquerda para não invadir a foto.
const Column = styled.div`
  max-width: 47%;
  @media (max-width: 700px) { max-width: none; }
`;

const Copy = styled.div`
  .eyebrow {
    margin-bottom: var(--s-4);
    font-size: var(--fs-xs);
    font-weight: 600;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: var(--accent);
  }

  h1 {
    font-family: var(--font-display);
    font-size: var(--fs-h1);
    font-weight: 700;
    /* 1.02: abaixo disso o acento do "Í" encosta na linha de cima. */
    line-height: 1.02;
    letter-spacing: .005em;
    text-transform: uppercase;
    max-width: 15ch;
  }

  .sub {
    max-width: 44ch;
    margin: var(--s-5) 0 var(--s-6);
    font-size: var(--fs-lead);
    line-height: 1.55;
    color: var(--text-muted);
  }

  @media (max-width: 700px) {
    .sub { margin: var(--s-4) 0 var(--s-5); }
  }
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-3);
  @media (max-width: 480px) { a { width: 100%; } }
`;

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--s-4);
  max-width: 520px;
  margin: var(--s-7) 0 0;
  padding-top: var(--s-5);
  border-top: 1px solid var(--border);

  div { display: flex; flex-direction: column-reverse; justify-content: flex-end; }
  dt { font-size: var(--fs-xs); line-height: 1.35; color: var(--text-muted); }
  dd {
    margin: 0 0 var(--s-1);
    font-family: var(--font-display);
    font-size: 1.875rem;
    font-weight: 700;
    line-height: 1;
    color: var(--text);
  }

  @media (max-width: 1100px) and (min-width: 701px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--s-4) var(--s-5);
    margin-top: var(--s-6);
  }
`;

export { HeroSection, Photo, Content, Column, Copy, Ctas, Stats };
