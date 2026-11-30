import { Grid, Intro, MapBox, Cards, ContactCard } from "./Style";
import { Section, Wrap, Eyebrow, H2, Lead, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import {
  WHATSAPP_URL, WHATSAPP_LABEL, INSTAGRAM_URL, INSTAGRAM_USER,
  ENDERECO, MAPS_URL, MAPS_EMBED_URL,
} from "../../data/site";

const externo = { target: "_blank", rel: "noopener noreferrer" };

const Item = ({ icone, titulo, texto, href }) => (
  <ContactCard {...(href ? { href, ...externo } : { as: "div" })}>
    <span className="ic"><Icon name={icone} size={20} /></span>
    <span><b>{titulo}</b><small>{texto}</small></span>
  </ContactCard>
);

// Endereço e mapa aparecem sozinhos quando ENDERECO for preenchido em data/site.js.
const Contato = () => (
  <Section id="contato" $dark>
    <Wrap>
      <Grid className="reveal">
        <Intro>
          <Eyebrow $dark>Contato</Eyebrow>
          <H2>Vem fazer uma aula</H2>
          <Lead $dark>Seja muito bem-vindo ao nosso tatame.</Lead>
          <Button href={WHATSAPP_URL} {...externo}>
            <Icon name="whatsapp" size={20} />
            Agendar aula experimental
          </Button>
        </Intro>

        <Cards>
          <Item icone="whatsapp" titulo="WhatsApp" texto={WHATSAPP_LABEL} href={WHATSAPP_URL} />
          <Item icone="instagram" titulo="Instagram" texto={`@${INSTAGRAM_USER}`} href={INSTAGRAM_URL} />
          {ENDERECO && <Item icone="pin" titulo="Endereço" texto={ENDERECO} href={MAPS_URL} />}
          <Item icone="relogio" titulo="Funcionamento" texto="Seg a sex · turmas das 7h às 21h" />
        </Cards>
      </Grid>

      {ENDERECO && (
        <MapBox src={MAPS_EMBED_URL} title="Mapa da GFTeam Nova Iguaçu" loading="lazy" />
      )}
    </Wrap>
  </Section>
);

export default Contato;
