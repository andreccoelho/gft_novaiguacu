import styled, { css } from "styled-components";

const Tabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 28px 0 20px;
`;

const Tab = styled.button`
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--white);
  color: var(--ink);
  font: 600 14px/1 var(--font);
  cursor: pointer;
  transition: background .2s, border-color .2s, color .2s;
  &:hover { border-color: var(--green); }
  &[aria-selected="true"] {
    background: var(--green);
    border-color: var(--green);
    color: var(--white);
  }
`;

const Panel = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  &[hidden] { display: none; }
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

// Fotos de grupo largas aparecem inteiras no computador, onde o quadro é quase
// quadrado; uma cópia desfocada preenche as sobras.
const fotoInteira = css`
  @media (min-width: 861px) {
    overflow: hidden;
    &::before {
      content: "";
      position: absolute;
      inset: -32px;
      background: var(--fundo) center / cover;
      filter: blur(18px);
    }
    img { object-fit: contain; object-position: 50% 50% !important; }
  }
`;

const Photo = styled.div`
  position: relative;
  min-height: 400px;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  @media (max-width: 860px) { min-height: 0; aspect-ratio: 16 / 10; }
  ${({ $inteira }) => $inteira && fotoInteira}
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  padding: 28px;
  .desc { margin: 4px 0 20px; font-size: 15px; color: var(--muted); }
  @media (max-width: 600px) { padding: 18px 16px; .desc { margin-bottom: 14px; } }
`;

const Cta = styled.div`
  margin-top: auto;
  padding-top: 20px;
  @media (max-width: 600px) { padding-top: 14px; a { width: 100%; } }
`;

export { Tabs, Tab, Panel, Photo, Info, Cta };
