import styled from "styled-components";
import { display, card } from "../UI/Style";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(var(--s-6), 5vw, var(--s-8));
  align-items: center;
  @media (max-width: 860px) { grid-template-columns: 1fr; gap: var(--s-6); }
`;

// A foto original é vertical: o recorte enquadra o grupo inteiro e o brasão.
const Photo = styled.figure`
  margin: 0;
  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    object-position: 50% 47%;
    border-radius: var(--radius-lg);
  }
  @media (max-width: 860px) { order: -1; img { aspect-ratio: 3 / 2; } }
`;

const Title = styled.h2`
  ${display}
  font-size: var(--fs-h2);
  em { font-style: normal; color: var(--pink); }
`;

const Quote = styled.p`
  margin-top: var(--s-5);
  padding-left: var(--s-4);
  border-left: 3px solid var(--pink);
  font-size: var(--fs-sm);
  color: var(--text);
  max-width: 52ch;
`;

const Cards = styled.ul`
  list-style: none;
  padding: 0;
  margin: var(--s-8) 0 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--s-4);
  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 600px) { grid-template-columns: 1fr; gap: var(--s-3); margin-top: var(--s-7); }
`;

const Card = styled.li`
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

const Foot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--s-4) var(--s-5);
  margin-top: var(--s-6);
  padding: var(--s-5);
  border-radius: var(--radius);
  background: var(--pink-soft);

  p { font-size: var(--fs-sm); color: var(--text); max-width: 56ch; }
  a:focus-visible { outline-color: var(--pink); }
  @media (max-width: 600px) { a { width: 100%; } }
`;

export { Grid, Photo, Title, Quote, Cards, Card, Foot };
