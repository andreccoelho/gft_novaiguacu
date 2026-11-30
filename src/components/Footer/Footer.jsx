import styled from "styled-components";
import { Wrap } from "../UI/Style";
import { BrandName } from "../Header/Style";
import { NAV, INSTAGRAM_URL } from "../../data/site";

const Bottom = styled.footer`
  background: #0B0F0D;
  color: var(--muted-d);
  padding: 48px 0 112px;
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
  p { margin: 14px 0 0; max-width: 340px; }
  nav { display: flex; flex-wrap: wrap; gap: 8px 20px; }
`;

const Legal = styled.div`
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, .08);
  font-size: 13px;
`;

const Footer = () => (
  <Bottom>
    <Wrap>
      <Row>
        <div>
          <BrandName $light>GFTeam<small>Nova Iguaçu</small></BrandName>
          <p>Força, disciplina, união e transformação. Desde 2014.</p>
        </div>
        <nav aria-label="Rodapé">
          {NAV.filter((n) => !n.mobileOnly).map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
      </Row>
      <Legal>© {new Date().getFullYear()} GFTeam Nova Iguaçu. Afiliada Grappling Fight Team.</Legal>
    </Wrap>
  </Bottom>
);

export default Footer;
