import styled from "styled-components";
import { temaVerde } from "../../styles/temas";

const HeroSection = styled.section`
  padding: clamp(var(--s-5), 4vw, var(--s-7)) 0 clamp(var(--s-7), 5vw, var(--s-8));
  background: var(--bg);
`;

// Computador: foto à direita e painel verde à esquerda, sobrepostos.
// Celular: foto em cima e o painel sobe um pouco por cima dela.
const Stage = styled.div`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;

  @media (max-width: 860px) { display: block; }
`;

const Photo = styled.div`
  grid-column: 5 / 13;
  grid-row: 1;
  height: clamp(480px, 42vw, 600px);
  margin: var(--s-6) 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--surface-2);
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 26%;
  }

  @media (max-width: 860px) {
    height: auto;
    margin: 0;
    aspect-ratio: 5 / 4;
    img { object-position: 50% 30%; }
  }
`;

const Panel = styled.div`
  ${temaVerde}
  position: relative;
  z-index: 1;
  grid-column: 1 / 7;
  grid-row: 1;
  padding: clamp(var(--s-6), 4vw, var(--s-8)) clamp(var(--s-5), 3.5vw, var(--s-7));
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  animation: heroIn .8s var(--ease) both;

  @keyframes heroIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: none; }
  }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    margin-bottom: var(--s-4);
    font-size: var(--fs-xs);
    font-weight: 600;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: var(--accent);
    &::before {
      content: "";
      flex: none;
      width: 24px;
      height: 3px;
      border-radius: 2px;
      background: var(--accent-line);
    }
  }

  h1 {
    max-width: 15ch;
    font-family: var(--font-display);
    font-size: var(--fs-h1);
    font-weight: 700;
    /* 1.02: abaixo disso o acento do "Í" encosta na linha de cima. */
    line-height: 1.02;
    letter-spacing: .005em;
    text-transform: uppercase;
  }

  .sub {
    max-width: 44ch;
    margin: var(--s-5) 0 var(--s-6);
    font-size: var(--fs-lead);
    line-height: 1.55;
    color: var(--text-muted);
  }

  @media (max-width: 860px) {
    margin: calc(-1 * var(--s-7)) var(--s-3) 0;
    padding: var(--s-6) var(--s-5);
    .sub { margin: var(--s-4) 0 var(--s-5); }
  }
  @media (max-width: 480px) {
    margin-left: 0;
    margin-right: 0;
  }
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-3);
  @media (max-width: 480px) { a { width: 100%; } }
`;

// Números logo abaixo do hero, separados por filetes.
const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: clamp(var(--s-6), 4vw, var(--s-7)) 0 0;

  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    padding: 0 var(--s-5);
    border-left: 1px solid var(--border);
  }
  div:first-child { padding-left: 0; border-left: 0; }
  dt { font-size: var(--fs-sm); line-height: 1.35; color: var(--text-muted); }
  dd {
    margin: 0 0 var(--s-1);
    font-family: var(--font-display);
    font-size: clamp(2rem, 1.6rem + 1.4vw, 2.75rem);
    font-weight: 700;
    line-height: 1;
    color: var(--text);
  }

  @media (max-width: 700px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--s-5) 0;
    div:nth-child(3) { padding-left: 0; border-left: 0; }
  }
`;

export { HeroSection, Stage, Photo, Panel, Ctas, Stats };
