import { useState } from "react";
import { Top, Bar, Brand, BrandMark, BrandName, Nav, MenuButton, MobileNav } from "./Style";
import { Wrap, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import { NAV, WHATSAPP_URL } from "../../data/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Top>
      <Wrap>
        <Bar>
          <Brand href="#inicio" aria-label="GFTeam Nova Iguaçu, voltar ao início" onClick={close}>
            <BrandMark aria-hidden="true">LOGO</BrandMark>
            <BrandName>GFTeam<small>Nova Iguaçu</small></BrandName>
          </Brand>

          <Nav aria-label="Navegação principal">
            {NAV.filter((n) => !n.mobileOnly).map((n) => (
              <a key={n.id} href={`#${n.id}`}>{n.label}</a>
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
            <a key={n.id} href={`#${n.id}`} onClick={close}>{n.label}</a>
          ))}
        </MobileNav>
      )}
    </Top>
  );
};

export default Header;
