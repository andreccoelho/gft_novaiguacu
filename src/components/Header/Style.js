import styled from "styled-components";

const Top = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, .94);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: var(--header-h);
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--ink);
  text-decoration: none;
  &:hover { color: var(--ink); }
`;

// TODO: substituir pelo arquivo oficial do logo (public/imagens/logo.svg)
const BrandMark = styled.span`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1.5px dashed #B9C2BD;
  display: grid;
  place-items: center;
  font: 600 9px/1 var(--font);
  color: #8A948F;
`;

const BrandName = styled.span`
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 18px;
  letter-spacing: -.01em;
  line-height: 1.1;
  color: ${({ $light }) => ($light ? "var(--white)" : "inherit")};
  small {
    display: block;
    font-family: var(--font);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: ${({ $light }) => ($light ? "var(--muted-d)" : "var(--muted)")};
    margin-top: 2px;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 2px;
  align-items: center;
  > a:not([data-cta]) {
    color: var(--muted);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    padding: 10px 12px;
    border-radius: 8px;
    transition: color .2s;
    &:hover { color: var(--ink); }
  }
  > a[data-cta] { margin-left: 8px; }
  @media (max-width: 860px) { display: none; }
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: 0;
  color: var(--ink);
  width: 48px;
  height: 48px;
  border-radius: 8px;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  &:hover { background: var(--paper); }
  @media (max-width: 860px) { display: inline-flex; }
`;

const MobileNav = styled.nav`
  display: none;
  @media (max-width: 860px) {
    display: grid;
    padding: 4px 24px 16px;
    background: var(--white);
    border-top: 1px solid var(--line);
    a {
      color: var(--ink);
      text-decoration: none;
      font-size: 16px;
      font-weight: 500;
      padding: 14px 0;
      border-bottom: 1px solid var(--line);
      &:last-child { border-bottom: 0; }
    }
  }
`;

export { Top, Bar, Brand, BrandMark, BrandName, Nav, MenuButton, MobileNav };
