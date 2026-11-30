import styled from "styled-components";
import { display } from "../UI/Style";

// align-items: start para que abrir um "Ver mais" não estique o outro cartão.
const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 28px;
  align-items: start;
  @media (max-width: 1024px) { grid-template-columns: 1fr; }
`;

const Card = styled.article`
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const Photo = styled.div`
  position: relative;
  min-height: 300px;
  background: #E9ECE9;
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
  padding: 22px 22px 14px;

  .role {
    display: block;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--green);
    line-height: 1.5;
  }
  h3 { ${display} font-size: 24px; margin-top: 2px; }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 4px;
  }
  li {
    font-size: 14px;
    line-height: 1.5;
    padding-left: 14px;
    position: relative;
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 8px;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--green);
    }
  }

  @media (max-width: 600px) {
    padding: 16px 16px 6px;
    h3 { font-size: 22px; }
  }
`;

const Belts = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 10px 0 12px;
  span {
    font-size: 12px;
    font-weight: 500;
    line-height: 1.5;
    padding: 3px 10px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--white);
  }
  span + span {
    background: var(--white);
    color: var(--ink);
    border: 1px solid var(--line);
  }
`;

const More = styled.details`
  summary {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    color: var(--green);
    list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after { content: "+"; font-size: 18px; }
  &[open] summary::after { content: "−"; }
  summary:focus-visible { outline: 3px solid var(--green-l); outline-offset: 3px; }

  p { font-size: 14px; color: var(--muted); margin: 12px 0; }
  blockquote {
    margin: 0 0 10px;
    padding-left: 12px;
    border-left: 2px solid var(--green);
    font-size: 14px;
    color: var(--muted);
    font-style: italic;
  }
`;

export { Cards, Card, Photo, Body, Belts, More };
