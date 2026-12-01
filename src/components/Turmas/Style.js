import styled, { css } from "styled-components";

// Celular: as abas rolam na horizontal em vez de quebrar em duas linhas.
const Tabs = styled.div`
  display: flex;
  gap: var(--s-2);
  margin-bottom: var(--s-5);
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
  @media (max-width: 600px) {
    margin-left: calc(-1 * var(--gutter));
    margin-right: calc(-1 * var(--gutter));
    padding: 0 var(--gutter);
  }
`;

const Tab = styled.button`
  flex: none;
  min-height: 44px;
  padding: 0 var(--s-5);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--text-muted);
  font: 600 var(--fs-sm)/1 var(--font);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--dur), border-color var(--dur), color var(--dur);
  &:hover { color: var(--text); border-color: var(--text-muted); }
  &[aria-selected="true"] {
    background: var(--primary);
    border-color: var(--primary);
    color: var(--on-primary);
  }
`;

const Panel = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  &[hidden] { display: none; }
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

// Fotos de grupo largas aparecem inteiras no computador; uma cópia desfocada preenche as sobras.
const fotoInteira = css`
  @media (min-width: 861px) {
    &::before {
      content: "";
      position: absolute;
      inset: -32px;
      background: var(--fundo) center / cover;
      filter: blur(28px) saturate(.7);
      opacity: .55;
    }
    img { object-fit: contain; object-position: 50% 50% !important; }
  }
`;

const Photo = styled.div`
  position: relative;
  min-height: 420px;
  overflow: hidden;
  background: var(--surface-2);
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
  padding: clamp(var(--s-5), 3vw, var(--s-6));
  .desc { margin: var(--s-2) 0 var(--s-5); font-size: var(--fs-sm); color: var(--text-muted); }
`;

const Cta = styled.div`
  margin-top: auto;
  padding-top: var(--s-5);
  @media (max-width: 600px) { a { width: 100%; } }
`;

export { Tabs, Tab, Panel, Photo, Info, Cta };
