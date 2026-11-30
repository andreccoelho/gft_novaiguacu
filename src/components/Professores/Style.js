import styled from "styled-components";
import { display } from "../UI/Style";

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 56px;
  @media (max-width: 1024px) { grid-template-columns: 1fr; }
`;

const Card = styled.article`
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const Photo = styled.div`
  position: relative;
  min-height: 100%;
  background: #E9ECE9;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 0%;
  }
  @media (max-width: 600px) { min-height: 360px; }
`;

const Body = styled.div`
  padding: 30px 28px;

  .role {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--green);
  }
  h3 { ${display} font-size: 30px; margin-top: 6px; }

  ul {
    list-style: none;
    padding: 0;
    margin: 0 0 18px;
    display: grid;
    gap: 6px;
  }
  li {
    font-size: 15px;
    padding-left: 16px;
    position: relative;
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 11px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--green);
    }
  }
  .focus { font-size: 15px; color: var(--muted); margin: 0 0 18px; }
  blockquote {
    margin: 0;
    padding-left: 16px;
    border-left: 2px solid var(--green);
    font-size: 15px;
    color: var(--muted);
    font-style: italic;
  }
`;

const Belts = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 14px 0 18px;
  span {
    font-size: 13px;
    font-weight: 500;
    padding: 5px 12px;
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

export { Cards, Card, Photo, Body, Belts };
