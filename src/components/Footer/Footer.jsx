import styled from "styled-components";
import { Wrap } from "../UI/Style";
import { BrandLogo, BrandName } from "../Header/Style";
import { NAV, INSTAGRAM_URL, WHATSAPP_URL, BAIRRO } from "../../data/site";

const Bottom = styled.footer`
  padding: var(--s-7) 0 calc(var(--s-9) + var(--s-2));
  border-top: 1px solid var(--border);
  background: #222A26;
  color: var(--text-muted);
  font-size: var(--fs-sm);
  a { color: var(--text-muted); text-decoration: none; }
  a:hover { color: var(--text); }
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--s-6);
  align-items: flex-start;
  p { margin-top: var(--s-4); max-width: 36ch; }
`;

const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: var(--s-3);
`;

// Links com no mínimo 44px de altura para o toque.
const Links = styled.nav`
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: 0 var(--s-6);
  a { display: flex; align-items: center; min-height: 44px; }
  @media (max-width: 600px) { grid-template-columns: repeat(2, minmax(0, 1fr)); width: 100%; }
`;

const Legal = styled.div`
  margin-top: var(--s-6);
  padding-top: var(--s-5);
  border-top: 1px solid var(--border);
  font-size: var(--fs-xs);
  color: var(--text-subtle);
`;

const Footer = () => (
  <Bottom className="tema-escuro">
    <Wrap>
      <Row>
        <div>
          <Identity>
            <BrandLogo $chip src="imagens/logo-160.webp" alt="" width="160" height="102" loading="lazy" />
            <BrandName>GFTeam<small>Nova Iguaçu</small></BrandName>
          </Identity>
          <p>Jiu-Jitsu e Muay Thai no {BAIRRO}. Força, disciplina, união e transformação desde 2008.</p>
        </div>
        <Links aria-label="Rodapé">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </Links>
      </Row>
      <Legal>© {new Date().getFullYear()} GFTeam Nova Iguaçu. Afiliada Grappling Fight Team.</Legal>
    </Wrap>
  </Bottom>
);

export default Footer;
