import styled, { css } from "styled-components";

// Blocos reutilizados por todas as seções.

const Section = styled.section`
  padding: 112px 0;
  ${({ $alt }) => $alt && css`
    background: var(--white);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  `}
  ${({ $dark }) => $dark && css`
    background: var(--ink);
    color: var(--white);
  `}
  @media (max-width: 860px) { padding: 80px 0; }
  @media (max-width: 600px) { padding: 64px 0; }
`;

const Wrap = styled.div`
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 32px;
  @media (max-width: 600px) { padding: 0 20px; }
`;

const Eyebrow = styled.p`
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .12em;
  color: ${({ $dark }) => ($dark ? "var(--green-l)" : "var(--green)")};
  margin: 0 0 14px;
`;

const display = css`
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: -.02em;
  line-height: 1.12;
`;

const H2 = styled.h2`
  ${display}
  font-size: clamp(32px, 4.2vw, 50px);
`;

const H3 = styled.h3`
  ${display}
  font-size: 21px;
`;

const Lead = styled.p`
  font-size: 18px;
  color: ${({ $dark }) => ($dark ? "var(--muted-d)" : "var(--muted)")};
  max-width: 620px;
  margin: 18px 0 0;
`;

const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: ${({ $small }) => ($small ? "44px" : "50px")};
  padding: 0 ${({ $small }) => ($small ? "18px" : "24px")};
  border-radius: 8px;
  font-weight: 600;
  font-size: ${({ $small }) => ($small ? "14px" : "15px")};
  text-decoration: none;
  cursor: pointer;
  transition: background .2s ease, box-shadow .2s ease, color .2s ease;

  ${({ $variant }) => {
    if ($variant === "ghost") return css`
      background: transparent;
      color: var(--white);
      box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, .6);
      &:hover { color: var(--white); box-shadow: inset 0 0 0 1.5px var(--white); }
    `;
    if ($variant === "white") return css`
      background: var(--white);
      color: var(--green);
      &:hover { background: var(--green-t); color: var(--green-d); }
    `;
    return css`
      background: var(--green);
      color: var(--white);
      &:hover { background: var(--green-d); color: var(--white); }
    `;
  }}
`;

const Placeholder = styled.div`
  border: 1.5px dashed ${({ $dark }) => ($dark ? "rgba(255,255,255,.2)" : "#CBD2CE")};
  border-radius: var(--radius);
  padding: 22px;
  color: ${({ $dark }) => ($dark ? "var(--muted-d)" : "var(--muted)")};
  font-size: 14px;
`;

export { Section, Wrap, Eyebrow, H2, H3, Lead, Button, Placeholder, display };
