import styled from "styled-components";
import { display } from "../UI/Style";

const HeroSection = styled.section`
  position: relative;
  min-height: min(calc(100vh - var(--header-h) - 48px), 620px);
  display: flex;
  align-items: center;
  color: var(--white);
  overflow: hidden;
  background: var(--ink);

  /* Celular: foto em cima e texto embaixo, sem nada sobre a foto. */
  @media (max-width: 600px) {
    min-height: 0;
    flex-direction: column;
    align-items: stretch;
  }
`;

// Foto à direita, sem escurecer; só a borda esquerda se dissolve no fundo.
const Photo = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 22%;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 18%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 18%);

  @media (max-width: 600px) {
    position: static;
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
    -webkit-mask-image: none;
    mask-image: none;
  }
`;

const Content = styled.div`
  position: relative;
  width: 100%;
  padding: 40px 0;
  animation: heroIn .9s cubic-bezier(.2, .7, .2, 1) both;

  @keyframes heroIn {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: none; }
  }

  @media (max-width: 600px) { padding: 20px 0 24px; }
`;

// Texto restrito à metade esquerda para não invadir a foto.
const Column = styled.div`
  max-width: 46%;
  @media (max-width: 600px) { max-width: none; }
`;

const Copy = styled.div`
  p.eyebrow {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: .12em;
    color: var(--green-l);
    margin: 0 0 10px;
  }

  h1 {
    ${display}
    font-size: clamp(26px, 3.2vw, 42px);
    line-height: 1.12;
    text-wrap: balance;
  }

  p.sub {
    font-size: 16px;
    line-height: 1.55;
    color: var(--muted-d);
    max-width: 440px;
    margin: 12px 0 22px;
  }

  @media (max-width: 600px) {
    p.sub { font-size: 15px; margin: 8px 0 16px; }
  }
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  @media (max-width: 600px) { gap: 8px; a { width: 100%; min-height: 46px; } }
`;

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 14px 16px;
  max-width: 480px;
  margin: 28px 0 0;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, .18);

  div { display: flex; flex-direction: column-reverse; justify-content: flex-end; }
  dt { font-size: 12px; line-height: 1.4; color: var(--muted-d); }
  dd {
    margin: 0 0 2px;
    font-family: var(--font-display);
    font-size: 20px;
    line-height: 1.1;
    font-weight: 600;
  }

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 16px;
    margin-top: 18px;
    padding-top: 14px;
  }
`;

export { HeroSection, Photo, Content, Column, Copy, Ctas, Stats };
