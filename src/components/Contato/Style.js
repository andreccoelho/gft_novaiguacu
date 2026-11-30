import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  @media (max-width: 860px) { grid-template-columns: 1fr; gap: 28px; }
`;

const Intro = styled.div`
  > a { margin-top: 24px; }
  @media (max-width: 600px) { > a { width: 100%; } }
`;

const MapBox = styled.iframe`
  display: block;
  width: 100%;
  height: 300px;
  margin-top: 32px;
  border: 0;
  border-radius: var(--radius);
`;

const Cards = styled.div`
  display: grid;
  gap: 10px;
`;

const ContactCard = styled.a`
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 14px;
  align-items: center;
  background: rgba(255, 255, 255, .04);
  border: 1px solid rgba(255, 255, 255, .1);
  border-radius: var(--radius);
  padding: 12px 16px;
  color: var(--white);
  text-decoration: none;
  line-height: 1.45;
  transition: border-color .2s;
  &:hover { color: var(--white); }
  &[href]:hover { border-color: rgba(255, 255, 255, .35); }

  .ic {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: rgba(127, 209, 163, .12);
    color: var(--green-l);
  }
  b { display: block; font-size: 15px; font-weight: 600; }
  small { display: block; color: var(--muted-d); font-size: 14px; }
`;

export { Grid, Intro, MapBox, Cards, ContactCard };
