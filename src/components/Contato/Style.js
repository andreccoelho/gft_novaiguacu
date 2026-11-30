import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 40px;
  margin-top: 48px;
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

// TODO: trocar pelo mapa incorporado (iframe do Google Maps) quando o endereço for confirmado.
const MapBox = styled.div`
  min-height: 380px;
  border-radius: var(--radius);
  background: #1A221E;
  border: 1.5px dashed rgba(255, 255, 255, .2);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px;
  color: var(--green-l);
  p { color: var(--muted-d); font-size: 15px; margin: 10px 0 20px; }
  .ph { background: rgba(255, 209, 0, .16); color: #FFE680; }
`;

const Cards = styled.div`
  display: grid;
  gap: 12px;
  align-content: start;
`;

const ContactCard = styled.a`
  display: grid;
  grid-template-columns: 44px 1fr auto;
  gap: 16px;
  align-items: center;
  background: rgba(255, 255, 255, .04);
  border: 1px solid rgba(255, 255, 255, .1);
  border-radius: var(--radius);
  padding: 16px 18px;
  color: var(--white);
  text-decoration: none;
  transition: border-color .2s;
  &:hover { border-color: rgba(255, 255, 255, .35); color: var(--white); }

  .ic {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: rgba(127, 209, 163, .12);
    color: var(--green-l);
  }
  b { display: block; font-size: 15px; font-weight: 600; }
  small { display: block; color: var(--muted-d); font-size: 14px; }
  .arr { color: var(--muted-d); }

  @media (max-width: 600px) {
    grid-template-columns: 44px 1fr;
    .arr { display: none; }
  }
`;

export { Grid, MapBox, Cards, ContactCard };
