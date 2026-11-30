import styled from "styled-components";
import { display } from "../UI/Style";

const HeroSection = styled.section`
  position: relative;
  min-height: min(88vh, 820px);
  display: flex;
  align-items: flex-end;
  color: var(--white);
  overflow: hidden;
  background: var(--ink);

  @media (max-width: 600px) { min-height: 86vh; }
`;

// Foto à direita, escurecida, com a borda esquerda se dissolvendo no fundo escuro.
const Photo = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  width: min(56%, 800px);
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  filter: brightness(.6) saturate(.9);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 45%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 45%);

  @media (max-width: 860px) {
    width: 100%;
    filter: brightness(.5) saturate(.9);
    -webkit-mask-image: none;
    mask-image: none;
  }
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(17, 23, 20, .7) 0%, rgba(17, 23, 20, 0) 38%);

  @media (max-width: 860px) {
    background: linear-gradient(180deg, rgba(17, 23, 20, .2) 0%, rgba(17, 23, 20, .45) 45%, var(--ink) 100%);
  }
`;

const Content = styled.div`
  position: relative;
  width: 100%;
  padding-top: 140px;
  padding-bottom: 80px;
  animation: heroIn .9s cubic-bezier(.2, .7, .2, 1) both;

  @keyframes heroIn {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: none; }
  }

  @media (max-width: 600px) { padding-bottom: 48px; }
`;

const Copy = styled.div`
  max-width: 600px;

  p.eyebrow {
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: .12em;
    color: var(--white);
    opacity: .85;
    margin: 0 0 14px;
  }

  h1 {
    ${display}
    font-size: clamp(40px, 6vw, 72px);
    line-height: 1.05;
  }

  p.sub {
    font-size: clamp(17px, 1.8vw, 20px);
    color: #E6EBE8;
    max-width: 560px;
    margin: 22px 0 34px;
  }
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  @media (max-width: 600px) { a { width: 100%; } }
`;

const Stats = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  margin: 56px 0 0;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, .22);

  div { display: flex; flex-direction: column-reverse; }
  dt { font-size: 14px; color: #D3DAD6; }
  dd {
    margin: 0 0 2px;
    font-family: var(--font-display);
    font-size: 28px;
    line-height: 1.1;
    font-weight: 600;
  }

  @media (max-width: 600px) { gap: 24px 32px; }
`;

export { HeroSection, Photo, Scrim, Content, Copy, Ctas, Stats };
