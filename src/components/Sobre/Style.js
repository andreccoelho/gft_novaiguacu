import styled from "styled-components";
import { display, card } from "../UI/Style";

// A foto acompanha a altura do texto: topo e base ficam alinhados.
const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(var(--s-6), 5vw, var(--s-8));
  align-items: stretch;
  @media (max-width: 860px) { grid-template-columns: 1fr; gap: var(--s-5); }

  /* Com a história aberta, a foto fica no topo com altura fixa em vez de esticar. */
  @media (min-width: 861px) {
    &:has(details[open]) > figure { align-self: start; height: 460px; }
  }
`;

const Figure = styled.figure`
  position: relative;
  margin: 0;
  min-height: 380px;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 45%;
    border-radius: var(--radius-lg);
  }
  @media (max-width: 860px) {
    min-height: 0;
    img { position: static; aspect-ratio: 3 / 2; }
  }
`;

const Text = styled.div`
  align-self: center;
  max-width: var(--measure);
  p { margin-bottom: var(--s-4); color: var(--text-muted); }
  details p { font-size: var(--fs-sm); }
  details[open] summary { margin-bottom: var(--s-3); }
  strong { color: var(--text); }
`;

const Highlights = styled.ul`
  list-style: none;
  padding: 0;
  margin: var(--s-8) 0 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--s-4);
  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 600px) { grid-template-columns: 1fr; gap: var(--s-3); margin-top: var(--s-7); }
`;

const Highlight = styled.li`
  ${card}
  padding: var(--s-5);
  h3 { ${display} font-size: 1.375rem; margin-top: var(--s-4); }
  p { margin-top: var(--s-2); font-size: var(--fs-sm); line-height: 1.55; color: var(--text-muted); }

  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: 44px 1fr;
    gap: var(--s-4);
    padding: var(--s-4);
    h3 { margin-top: 0; }
  }
`;

const Numbers = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--s-5);
  margin: var(--s-7) 0 0;

  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    padding-top: var(--s-4);
    border-top: 3px solid var(--accent-line);
  }
  dd {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 2rem + 1.6vw, 3.25rem);
    font-weight: 700;
    line-height: 1;
  }
  dt { margin-top: var(--s-2); font-size: var(--fs-sm); line-height: 1.45; color: var(--text-muted); }

  @media (max-width: 860px) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-6) var(--s-5); }
`;

export { Grid, Figure, Text, Highlights, Highlight, Numbers };
