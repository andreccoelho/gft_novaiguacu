import styled from "styled-components";
import { display } from "../UI/Style";

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
  margin: 56px 0 0;

  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    border-top: 1px solid var(--ink);
    padding-top: 20px;
  }
  dd {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(40px, 4.5vw, 56px);
    line-height: 1;
    font-weight: 600;
    letter-spacing: -.03em;
  }
  dt { margin-top: 10px; font-size: 15px; color: var(--muted); }

  @media (max-width: 860px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;

const Feature = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 56px;
  margin-top: 72px;
  align-items: center;

  img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border-radius: var(--radius);
  }
  h3 { ${display} font-size: 28px; }
  p { color: var(--muted); margin: 12px 0 0; }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 32px;
    img { aspect-ratio: 4 / 3; }
  }
`;

export { Stats, Feature };
