import styled from "styled-components";
import { display, card } from "../UI/Style";

// align-items: start para que abrir um "Ver mais" não estique o outro cartão.
const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--s-5);
  align-items: start;
  @media (max-width: 1024px) { grid-template-columns: 1fr; }
`;

const Card = styled.article`
  ${card}
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const Photo = styled.div`
  position: relative;
  min-height: 320px;
  background: var(--surface-2);
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 0%;
  }
  /* Celular: foto na largura toda, mostrando rosto e tronco. */
  @media (max-width: 600px) {
    min-height: 0;
    aspect-ratio: 1 / 1;
    img { object-position: 50% 3%; }
  }
`;

const Body = styled.div`
  padding: var(--s-5) var(--s-5) var(--s-3);

  .role {
    display: block;
    font-size: var(--fs-xs);
    font-weight: 600;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: var(--accent);
    line-height: 1.5;
  }
  h3 { ${display} font-size: 2rem; margin-top: var(--s-1); }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: var(--s-1);
  }
  li {
    position: relative;
    padding-left: var(--s-4);
    font-size: var(--fs-sm);
    line-height: 1.5;
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: .6em;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
    }
  }

  details p { margin: var(--s-3) 0; font-size: var(--fs-sm); color: var(--text-muted); }
  details ul { margin-top: var(--s-1); }
  blockquote {
    margin: 0 0 var(--s-3);
    padding-left: var(--s-3);
    border-left: 3px solid var(--accent-line);
    font-size: var(--fs-sm);
    font-style: italic;
    color: var(--text-muted);
  }

  @media (max-width: 600px) { padding: var(--s-4) var(--s-4) var(--s-2); }
`;

const Belts = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-2);
  margin: var(--s-3) 0 var(--s-4);
  span {
    padding: 4px var(--s-3);
    border-radius: var(--radius-pill);
    font-size: var(--fs-xs);
    font-weight: 600;
    line-height: 1.5;
    background: var(--ink);
    color: #FFFFFF;
    box-shadow: inset 0 0 0 1px var(--border-strong);
  }
  span + span {
    background: transparent;
    font-weight: 500;
    color: var(--text-muted);
    box-shadow: inset 0 0 0 1px var(--border);
  }
`;

export { Cards, Card, Photo, Body, Belts };
