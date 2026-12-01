import styled from "styled-components";

// Faixa fina com as cores do brasão no topo, como assinatura da marca.
const Top = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, .92);
  backdrop-filter: saturate(1.4) blur(12px);
  -webkit-backdrop-filter: saturate(1.4) blur(12px);
  border-bottom: 1px solid var(--border);
  &::before {
    content: "";
    display: block;
    height: 4px;
    background: linear-gradient(90deg, var(--green) 0 50%, var(--yellow) 50% 75%, var(--blue) 75%);
  }
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--s-4);
  height: calc(var(--header-h) - 4px);
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: var(--s-3);
  min-height: 44px;
  color: var(--text);
  text-decoration: none;
  &:hover { color: var(--text); }
`;

// $chip: fundo branco atrás do logo (no rodapé escuro as letras pretas sumiriam).
const BrandLogo = styled.img`
  width: auto;
  height: 42px;
  ${({ $chip }) => $chip && `
    height: 40px;
    padding: 4px 6px;
    background: #FFFFFF;
    border-radius: var(--radius-sm);
  `}
`;

// Marca no padrão do site da matriz: "GFTEAM" em Poppins bold.
const BrandName = styled.span`
  font-family: var(--font);
  font-weight: 700;
  font-size: 1.375rem;
  letter-spacing: -.02em;
  text-transform: uppercase;
  line-height: 1;
  color: var(--text);
  small {
    display: block;
    margin-top: 4px;
    font-size: .6875rem;
    font-weight: 600;
    letter-spacing: .12em;
    color: var(--text-muted);
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 2px;
  align-items: center;
  > a:not([data-cta]) {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 var(--s-3);
    border-radius: var(--radius-sm);
    color: var(--text-muted);
    text-decoration: none;
    font-size: var(--fs-sm);
    font-weight: 500;
    transition: color var(--dur), background var(--dur);
    &:hover { color: var(--text); background: var(--hover); }
    &[aria-current] { color: var(--accent); font-weight: 600; }
  }
  > a[data-cta] { margin-left: var(--s-3); }
  @media (max-width: 1100px) { display: none; }
`;

const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-right: -8px;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--text);
  cursor: pointer;
  &:hover { background: var(--hover); }
  @media (max-width: 1100px) { display: inline-flex; }
`;

const MobileNav = styled.nav`
  display: none;
  @media (max-width: 1100px) {
    display: block;
    max-height: calc(100dvh - var(--header-h));
    overflow-y: auto;
    padding: var(--s-2) 0 var(--s-5);
    border-top: 1px solid var(--border);
    background: var(--bg);
    animation: menuIn .2s var(--ease) both;
    > div { display: grid; }
    a:not([href^="http"]) {
      display: flex;
      align-items: center;
      min-height: 52px;
      color: var(--text);
      text-decoration: none;
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: .01em;
      border-bottom: 1px solid var(--border);
      &[aria-current] { color: var(--accent); }
    }
    a[href^="http"] { margin-top: var(--s-5); }
  }
  @keyframes menuIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: none; }
  }
`;

export { Top, Bar, Brand, BrandLogo, BrandName, Nav, MenuButton, MobileNav };
