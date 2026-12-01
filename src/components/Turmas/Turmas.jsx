import { useRef, useState } from "react";
import { Tabs, Tab, Panel, Photo, Info, Cta } from "./Style";
import Quadro from "./Quadro";
import { Section, Wrap, Eyebrow, H2, H3, Lead, SectionHead, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import Foto, { fotoUrl } from "../Foto/Foto";
import { CATEGORIAS, whatsappUrl } from "../../data/site";

const Turmas = () => {
  const [selected, setSelected] = useState(0);
  const tabs = useRef([]);

  // Setas, Home e End trocam de aba pelo teclado.
  const onKeyDown = (event) => {
    const last = CATEGORIAS.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next].focus();
  };

  return (
    <Section id="turmas" $alt>
      <Wrap>
        <SectionHead className="reveal">
          <div>
            <Eyebrow>Turmas e horários</Eyebrow>
            <H2>Uma turma para cada idade</H2>
            <Lead>Escolha a turma e veja os dias e horários.</Lead>
          </div>
        </SectionHead>

        <Tabs role="tablist" aria-label="Categorias de turmas" onKeyDown={onKeyDown}>
          {CATEGORIAS.map((c, i) => (
            <Tab
              key={c.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`aba-${c.id}`}
              aria-controls={`painel-${c.id}`}
              aria-selected={i === selected}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => setSelected(i)}
            >
              {c.label}
            </Tab>
          ))}
        </Tabs>

        {/* Os painéis ficam sempre no HTML; só o selecionado aparece. */}
        {CATEGORIAS.map((c, i) => (
          <Panel
            key={c.id}
            role="tabpanel"
            id={`painel-${c.id}`}
            aria-labelledby={`aba-${c.id}`}
            hidden={i !== selected}
          >
            <Photo $inteira={c.inteira} style={c.inteira ? { "--fundo": `url("${fotoUrl(c.img, 480)}")` } : undefined}>
              <Foto
                nome={c.img}
                alt={c.alt}
                sizes="(max-width: 860px) 100vw, 500px"
                style={{ objectPosition: c.pos }}
              />
            </Photo>
            <Info>
              <H3>{c.titulo}</H3>
              <p className="desc">{c.texto}</p>
              <Quadro horarios={c.horarios} />
              <Cta>
                <Button $small href={whatsappUrl(c.mensagem)} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} />
                  Agendar aula experimental
                </Button>
              </Cta>
            </Info>
          </Panel>
        ))}

        {/* TODO: planos e valores (adicionar quando a academia informar) */}
      </Wrap>
    </Section>
  );
};

export default Turmas;
