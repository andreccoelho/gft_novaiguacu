import { useEffect, useState } from "react";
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

  // Fecha o menu com Esc e quando a tela passa para o layout de computador.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const mq = window.matchMedia("(min-width: 1101px)");
    const onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <Top>
      <Wrap>
        <Bar>
          <Brand href="#inicio" aria-label="GFTeam Nova Iguaçu, voltar ao início" onClick={close}>
            <BrandLogo src="imagens/logo-160.webp" alt="" width="160" height="102" />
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
            <Icon name={open ? "fechar" : "menu"} size={24} />
          </MenuButton>
        </Bar>
      </Wrap>

      {open && (
        <MobileNav id="menu-mobile" aria-label="Menu">
          <Wrap>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} aria-current={current(n.id)} onClick={close}>{n.label}</a>
            ))}
            <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
              <Icon name="whatsapp" size={20} />
              Agendar aula experimental
            </Button>
          </Wrap>
        </MobileNav>
      )}
    </Top>
  );
};

export default Header;
