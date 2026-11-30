import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: 80px;
  align-items: center;
  @media (max-width: 860px) { grid-template-columns: 1fr; gap: 40px; }
`;

const Figure = styled.figure`
  position: relative;
  margin: 0;
  img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: 50% 30%;
    border-radius: var(--radius);
  }
`;

const Badge = styled.figcaption`
  position: absolute;
  left: 20px;
  bottom: 20px;
  background: var(--white);
  padding: 14px 18px;
  border-radius: 10px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, .12);
  strong {
    display: block;
    font-family: var(--font-display);
    font-size: 22px;
    line-height: 1.1;
    font-weight: 600;
  }
  span { font-size: 13px; color: var(--muted); }
`;

const Text = styled.div`
  h2 { margin-bottom: 28px; }
  p { margin: 0 0 18px; color: var(--muted); }
  p.big { font-size: 20px; line-height: 1.5; color: var(--ink); }
  p.quote {
    margin: 28px 0 0;
    padding-top: 24px;
    border-top: 1px solid var(--line);
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 22px;
    line-height: 1.35;
    color: var(--ink);
  }
`;

export { Grid, Figure, Badge, Text };
