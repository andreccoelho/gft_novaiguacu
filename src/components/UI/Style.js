import styled, { css } from "styled-components";
import { temaEscuro } from "../../styles/temas";

// Blocos reutilizados por todas as seções. Valores vêm dos tokens em styles/GlobalStyle.js.

// $alt: fundo cinza-claro alternado. $dark: seção inteira no tema escuro.
const Section = styled.section`
  padding: var(--section-y) 0;
  background: ${({ $alt }) => ($alt ? "var(--bg-2)" : "var(--bg)")};
  color: var(--text);
  ${({ $dark }) => $dark && temaEscuro}
`;

const Wrap = styled.div`
  max-width: calc(var(--maxw) + 2 * var(--gutter));
  margin: 0 auto;
  padding: 0 var(--gutter);
`;

const Eyebrow = styled.p`
  display: flex;
  align-items: center;
  gap: var(--s-3);
  margin: 0 0 var(--s-3);
  font-family: var(--font);
  font-size: var(--fs-xs);
  font-weight: 600;
  line-height: 1.4;
  text-transform: uppercase;
  letter-spacing: .14em;
  color: ${({ $cor }) => ($cor ? `var(--${$cor})` : "var(--accent)")};
  &::before {
    content: "";
    flex: none;
    width: 24px;
    height: 3px;
    border-radius: 2px;
    background: ${({ $cor }) => ($cor ? `var(--${$cor})` : "var(--accent-line)")};
  }
`;

const display = css`
  font-family: var(--font-display);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .005em;
  line-height: 1.02;
`;

const H2 = styled.h2`
  ${display}
  font-size: var(--fs-h2);
`;

const H3 = styled.h3`
  ${display}
  font-weight: 600;
  font-size: var(--fs-h3);
  line-height: 1.05;
`;

const Lead = styled.p`
  font-size: var(--fs-lead);
  line-height: 1.55;
  color: var(--text-muted);
  max-width: var(--measure);
  margin-top: var(--s-3);
`;

// Título + subtítulo da seção; aceita uma ação (botão) à direita.
const SectionHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--s-4) var(--s-6);
  margin-bottom: clamp(var(--s-6), 4vw, var(--s-7));
`;

const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--s-2);
  min-height: ${({ $small }) => ($small ? "44px" : "52px")};
  padding: 0 ${({ $small }) => ($small ? "var(--s-4)" : "var(--s-5)")};
  border: 0;
  border-radius: var(--radius-sm);
  font-family: var(--font);
  font-weight: 600;
  font-size: ${({ $small }) => ($small ? "var(--fs-sm)" : "1rem")};
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: background var(--dur) ease, box-shadow var(--dur) ease, color var(--dur) ease, transform var(--dur) ease;
  &:active { transform: translateY(1px); }
  svg { flex: none; }

  ${({ $variant }) => {
    if ($variant === "secondary") return css`
      background: transparent;
      color: var(--text);
      box-shadow: inset 0 0 0 1.5px var(--border-strong);
      &:hover { color: var(--text); background: var(--hover); box-shadow: inset 0 0 0 1.5px var(--text-muted); }
    `;
    if ($variant === "pink") return css`
      background: var(--pink);
      color: var(--ink);
      &:hover { color: var(--ink); background: #FF9BC8; }
    `;
    return css`
      background: var(--primary);
      color: var(--on-primary);
      box-shadow: 0 6px 18px var(--primary-glow);
      &:hover { color: var(--on-primary); background: var(--primary-hover); box-shadow: 0 8px 24px var(--primary-glow); }
    `;
  }}
`;

// Cartão padrão: mesmo raio, borda e fundo em todo o site.
const card = css`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
`;

// Quadradinho de ícone usado nos cartões.
const IconBox = styled.span`
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: ${({ $cor }) => ($cor === "pink" ? "var(--pink-soft)" : "var(--info-soft)")};
  color: ${({ $cor }) => ($cor === "pink" ? "var(--pink)" : "var(--info)")};
`;

// "Ver mais" / "Ler história completa" (elemento <details>).
const Disclosure = styled.details`
  summary {
    display: inline-flex;
    align-items: center;
    gap: var(--s-2);
    min-height: 44px;
    cursor: pointer;
    font-weight: 600;
    font-size: var(--fs-sm);
    color: var(--link);
    list-style: none;
    border-radius: 4px;
  }
  summary::-webkit-details-marker { display: none; }
  summary::after {
    content: "";
    width: 8px;
    height: 8px;
    margin-top: -4px;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    transform: rotate(45deg);
    transition: transform var(--dur) ease, margin var(--dur) ease;
  }
  summary:hover { color: var(--text); }
  &[open] summary::after { transform: rotate(-135deg); margin-top: 4px; }
`;

export { Section, Wrap, Eyebrow, H2, H3, Lead, SectionHead, Button, IconBox, Disclosure, card, display };
