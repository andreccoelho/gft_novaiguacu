import styled from "styled-components";
import { display } from "../UI/Style";

// A foto acompanha a altura do texto: topo e base ficam sempre alinhados.
const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 48px;
  align-items: stretch;
  @media (max-width: 860px) { grid-template-columns: 1fr; gap: 24px; }

  /* Com a história aberta, a foto fica no topo com altura fixa em vez de esticar. */
  @media (min-width: 861px) {
    &:has(details[open]) > figure { align-self: start; height: 440px; }
    &:has(details[open]) > figure + div { align-self: start; }
  }
`;

const Figure = styled.figure`
  position: relative;
  margin: 0;
  min-height: 360px;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 55%;
    border-radius: var(--radius);
  }
  /* Empilhado, a própria imagem define a altura. Com ela absoluta, a figura depende
     só do aspect-ratio dentro do grid, e há navegadores que a reduzem a zero. */
  @media (max-width: 860px) {
    min-height: 0;
    img {
      position: static;
      display: block;
      height: auto;
      aspect-ratio: 4 / 3;
    }
  }
`;

const Badge = styled.figcaption`
  position: absolute;
  left: 16px;
  bottom: 16px;
  background: var(--white);
  padding: 10px 14px;
  border-radius: 10px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, .12);
  strong {
    display: block;
    font-family: var(--font-display);
    font-size: 18px;
    line-height: 1.1;
    font-weight: 600;
  }
  span { font-size: 13px; color: var(--muted); }
`;

const Text = styled.div`
  align-self: center;
  h2 { margin-bottom: 16px; }
  p { margin: 0 0 12px; color: var(--muted); }
  p.big { font-size: 19px; line-height: 1.5; color: var(--ink); }
`;

const More = styled.details`
  summary {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 15px;
    color: var(--green);
    list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after { content: "+"; font-size: 20px; }
  &[open] summary { margin-bottom: 8px; }
  &[open] summary::after { content: "−"; }
  summary:focus-visible { outline: 3px solid var(--green-l); outline-offset: 3px; }
  p { font-size: 15px; }
  strong { color: var(--ink); }
`;

const Highlights = styled.ul`
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 600px) { grid-template-columns: 1fr; gap: 10px; margin-top: 24px; }
`;

const Highlight = styled.li`
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 20px;
  h3 { ${display} font-size: 17px; margin-top: 12px; }
  p { margin: 6px 0 0; font-size: 14px; line-height: 1.55; color: var(--muted); }

  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 14px;
    padding: 14px;
    h3 { margin-top: 0; }
  }
`;

const IconBox = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--green-t);
  color: var(--green);
  display: grid;
  place-items: center;
`;

const Numbers = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin: 28px 0 0;

  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    border-top: 1px solid var(--ink);
    padding-top: 14px;
  }
  dd {
    margin: 0;
    font-family: var(--font-display);
    font-size: 34px;
    line-height: 1;
    font-weight: 600;
    letter-spacing: -.02em;
  }
  dt { margin-top: 6px; font-size: 14px; line-height: 1.5; color: var(--muted); }

  @media (max-width: 860px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;

export { Grid, Figure, Badge, Text, More, Highlights, Highlight, IconBox, Numbers };
