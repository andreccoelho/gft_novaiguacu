import styled from "styled-components";
import { Wrap } from "../UI/Style";
import { BrandName } from "../Header/Style";
import { NAV, INSTAGRAM_URL } from "../../data/site";

const Bottom = styled.footer`
  background: #0B0F0D;
  color: var(--muted-d);
  padding: 28px 0 88px;
  font-size: 14px;

  a { color: #E4E9E6; text-decoration: none; }
  a:hover { color: var(--white); text-decoration: underline; }
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
  align-items: flex-start;
  p { margin: 8px 0 0; max-width: 340px; }
  nav { display: flex; flex-wrap: wrap; gap: 8px 20px; }
`;

// Fundo branco: as letras pretas da logo somem no rodapé escuro.
const LogoBox = styled.div`
  display: inline-block;
  background: var(--white);
  border-radius: 10px;
  padding: 8px 10px;
  img { width: auto; height: 44px; }
`;

const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const Legal = styled.div`
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, .08);
  font-size: 13px;
`;

const Footer = () => (
  <Bottom>
    <Wrap>
      <Row>
        <div>
          <Identity>
            <LogoBox><img src="imagens/logo.png" alt="" width="528" height="337" /></LogoBox>
            <BrandName $light>GFTeam<small>Nova Iguaçu</small></BrandName>
          </Identity>
          <p>Força, disciplina, união e transformação. Desde 2008.</p>
        </div>
        <nav aria-label="Rodapé">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
      </Row>
      <Legal>© {new Date().getFullYear()} GFTeam Nova Iguaçu. Afiliada Grappling Fight Team.</Legal>
    </Wrap>
  </Bottom>
);

export default Footer;
