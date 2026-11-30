import { useState } from "react";
import { Top, Bar, Brand, BrandLogo, BrandName, Nav, MenuButton, MobileNav } from "./Style";
import { Wrap, Button } from "../UI/Style";
import useActiveSection from "../../hooks/useActiveSection";
import Icon from "../Icon/Icon";
import { NAV, WHATSAPP_URL } from "../../data/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const active = useActiveSection(NAV.map((n) => n.id));
  const current = (id) => (active === id ? "location" : undefined);

  return (
    <Top>
      <Wrap>
        <Bar>
          <Brand href="#inicio" aria-label="GFTeam Nova Iguaçu, voltar ao início" onClick={close}>
            <BrandLogo src="imagens/logo.png" alt="" width="528" height="337" />
            <BrandName>GFTeam<small>Nova Iguaçu</small></BrandName>
          </Brand>

          <Nav aria-label="Navegação principal">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} aria-current={current(n.id)}>{n.label}</a>
            ))}
            <Button data-cta $small href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Aula experimental
            </Button>
          </Nav>

          <MenuButton
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "fechar" : "menu"} size={26} />
          </MenuButton>
        </Bar>
      </Wrap>

      {open && (
        <MobileNav id="menu-mobile" aria-label="Menu">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={current(n.id)} onClick={close}>{n.label}</a>
          ))}
        </MobileNav>
      )}
    </Top>
  );
};

export default Header;
