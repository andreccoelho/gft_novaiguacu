import { Grid, Intro, Ctas, MapBox, Cards, ContactCard } from "./Style";
import { Section, Wrap, Eyebrow, H2, Lead, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import {
  WHATSAPP_URL, WHATSAPP_LABEL, INSTAGRAM_URL, INSTAGRAM_USER,
  ENDERECO, BAIRRO, MAPS_URL, MAPS_EMBED_URL, ATENDIMENTO,
} from "../../data/site";

const externo = { target: "_blank", rel: "noopener noreferrer" };

const Item = ({ icone, titulo, texto, href }) => (
  <ContactCard {...(href ? { href, ...externo } : { as: "div" })}>
    <span className="ic"><Icon name={icone} size={20} /></span>
    <span><b>{titulo}</b><small>{texto}</small></span>
    {href && <Icon name="seta" size={18} className="go" />}
  </ContactCard>
);

// O mapa aparece sozinho quando ENDERECO for preenchido em data/site.js.
const Contato = () => (
  <Section id="contato" $alt>
    <Wrap>
      <Grid className="reveal">
        <Intro>
          <Eyebrow>Contato</Eyebrow>
          <H2>Agende sua aula experimental</H2>
          <Lead>Chame no WhatsApp, conte quem vai treinar e a gente combina o melhor horário.</Lead>
          <Ctas>
            <Button href={WHATSAPP_URL} {...externo}>
              <Icon name="whatsapp" size={20} />
              Chamar no WhatsApp
            </Button>
            <Button $variant="secondary" href={MAPS_URL} {...externo}>
              <Icon name="pin" size={20} />
              Como chegar
            </Button>
          </Ctas>
        </Intro>

        <Cards>
          <Item icone="whatsapp" titulo="WhatsApp" texto={WHATSAPP_LABEL} href={WHATSAPP_URL} />
          <Item icone="instagram" titulo="Instagram" texto={`@${INSTAGRAM_USER}`} href={INSTAGRAM_URL} />
          <Item icone="pin" titulo="Endereço" texto={ENDERECO || BAIRRO} href={MAPS_URL} />
          <Item
            icone="relogio"
            titulo="Atendimento"
            texto={ATENDIMENTO.map((a) => (
              <span key={a.dias} className="linha">
                {a.curto
                  ? <span><span className="longo">{a.dias}</span><span className="curto" aria-hidden="true">{a.curto}</span></span>
                  : <span>{a.dias}</span>}
                <span>{a.horas}</span>
              </span>
            ))}
          />
        </Cards>
      </Grid>

      {ENDERECO && (
        <MapBox src={MAPS_EMBED_URL} title="Mapa com a localização da GFTeam Nova Iguaçu" loading="lazy" />
      )}
    </Wrap>
  </Section>
);

export default Contato;
