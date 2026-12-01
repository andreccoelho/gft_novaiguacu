import styled from "styled-components";
import { card } from "../UI/Style";
import { temaEscuro } from "../../styles/temas";

// Cartão escuro de fechamento dentro da seção clara.
const Grid = styled.div`
  ${temaEscuro}
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(var(--s-6), 5vw, var(--s-8));
  align-items: center;
  padding: clamp(var(--s-5), 5vw, var(--s-8));
  border-radius: var(--radius-lg);
  background:
    radial-gradient(120% 140% at 0% 0%, rgba(255, 203, 5, .12), transparent 55%),
    radial-gradient(120% 140% at 100% 100%, rgba(0, 136, 203, .14), transparent 55%),
    var(--surface);
  border: 1px solid var(--border);
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

const Intro = styled.div``;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-3);
  margin-top: var(--s-6);
  @media (max-width: 480px) { a { width: 100%; } }
`;

const MapBox = styled.iframe`
  display: block;
  width: 100%;
  height: 340px;
  margin-top: var(--s-5);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  @media (max-width: 600px) { height: 280px; }
`;

const Cards = styled.div`
  display: grid;
  gap: var(--s-3);
`;

const ContactCard = styled.a`
  ${card}
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) auto;
  gap: var(--s-4);
  align-items: center;
  min-height: 72px;
  padding: var(--s-3) var(--s-4);
  background: var(--bg-2);
  color: var(--text);
  text-decoration: none;
  line-height: 1.45;
  transition: border-color var(--dur), background var(--dur);
  &:hover { color: var(--text); }
  &[href]:hover { border-color: var(--border-strong); background: var(--surface-2); }
  &[href]:hover .go { transform: translateX(3px); color: var(--accent); }

  .ic {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: var(--radius-sm);
    background: var(--info-soft);
    color: var(--info);
  }
  .go { color: var(--text-subtle); transition: transform var(--dur), color var(--dur); }
  b { display: block; font-size: var(--fs-sm); font-weight: 600; }
  small { display: block; color: var(--text-muted); font-size: var(--fs-sm); }
  /* Linhas do horário de atendimento: dia à esquerda, hora alinhada ao lado. */
  .linha { display: grid; grid-template-columns: minmax(0, 9.5em) auto; gap: var(--s-3); white-space: nowrap; }
  .curto { display: none; }
  /* Celular: o cartão é estreito, então "Segunda a sexta" vira "Seg. a sex.". */
  @media (max-width: 480px) {
    .linha { grid-template-columns: minmax(0, 6.5em) auto; }
    .longo { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; }
    .curto { display: inline; }
  }
`;

export { Grid, Intro, Ctas, MapBox, Cards, ContactCard };
