import styled from "styled-components";
import { display } from "../UI/Style";

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  margin-top: 56px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const Card = styled.a`
  position: relative;
  min-height: 420px;
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  color: var(--white);
  background: var(--ink);
  text-decoration: none;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .6s ease;
  }
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(17, 23, 20, 0) 40%, rgba(17, 23, 20, .85) 100%);
  }
  &:hover { color: var(--white); }
  &:hover img { transform: scale(1.03); }

  > div { position: relative; z-index: 1; padding: 22px; }
  h3 { ${display} font-size: 24px; }
  span { display: block; margin-top: 6px; font-size: 14px; font-weight: 500; opacity: .9; }
  p { margin: 4px 0 0; font-size: 14px; color: #D5DCD8; line-height: 1.5; }

  @media (max-width: 600px) { min-height: 340px; }
`;

const Extras = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 20px;
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

const Extra = styled.div`
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s;
  &:hover { border-color: #B9D9C6; }
  .tag {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    color: var(--green);
    background: var(--green-t);
    padding: 3px 10px;
    border-radius: 999px;
    margin-bottom: 12px;
  }
  p { margin: 6px 0 0; color: var(--muted); font-size: 15px; }
`;

export { Cards, Card, Extras, Extra };
