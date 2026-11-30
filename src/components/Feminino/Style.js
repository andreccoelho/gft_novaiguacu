import styled from "styled-components";
import { display } from "../UI/Style";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  @media (max-width: 860px) { grid-template-columns: 1fr; gap: 24px; }
`;

// A foto original é vertical: o recorte enquadra o grupo inteiro e o brasão.
const Photo = styled.figure`
  margin: 0;
  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    object-position: 50% 47%;
    border-radius: var(--radius);
  }
  @media (max-width: 860px) {
    order: -1;
  }
`;

const Text = styled.div``;

const Label = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--pink);
  &::before {
    content: "";
    width: 28px;
    height: 3px;
    border-radius: 2px;
    background: var(--pink);
  }
`;

const Title = styled.h2`
  ${display}
  font-size: clamp(28px, 3.4vw, 40px);
  em { font-style: normal; color: var(--pink); }
`;

const Quote = styled.p`
  margin: 20px 0 0;
  padding-left: 16px;
  border-left: 3px solid var(--pink);
  font-size: 15px;
`;

const Cards = styled.ul`
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 600px) { grid-template-columns: 1fr; gap: 10px; margin-top: 24px; }
`;

const Card = styled.li`
  padding: 20px;
  border-radius: var(--radius);
  border-top: 3px solid var(--pink);
  background: rgba(255, 255, 255, .05);

  .ic {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: rgba(255, 122, 182, .14);
    color: var(--pink);
  }
  h3 { ${display} font-size: 17px; margin-top: 12px; }
  p { margin: 6px 0 0; font-size: 14px; line-height: 1.55; color: var(--muted-d); }

  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 14px;
    padding: 14px;
    h3 { margin-top: 0; }
  }
`;

const Foot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  margin-top: 24px;

  p { margin: 0; font-size: 14px; color: var(--muted-d); }
  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 50px;
    padding: 0 24px;
    border-radius: 8px;
    background: var(--pink);
    color: var(--ink);
    font-weight: 600;
    font-size: 15px;
    text-decoration: none;
  }
  a:hover { background: #FF98C7; color: var(--ink); }
  a:focus-visible { outline-color: var(--pink); }

  @media (max-width: 600px) { a { width: 100%; } }
`;

export { Grid, Photo, Text, Label, Title, Quote, Cards, Card, Foot };
