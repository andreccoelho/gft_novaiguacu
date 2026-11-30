import { Grid, MapBox, Cards, ContactCard } from "./Style";
import { Section, Wrap, Eyebrow, H2, Lead, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import {
  WHATSAPP_URL, WHATSAPP_LABEL, INSTAGRAM_URL, INSTAGRAM_USER, MAPS_URL, ENDERECO_LABEL,
} from "../../data/site";

const externo = { target: "_blank", rel: "noopener noreferrer" };

const Contato = () => (
  <Section id="contato" $dark>
    <Wrap>
      <div className="reveal">
        <Eyebrow $dark>Localização e contato</Eyebrow>
        <H2>Vem fazer uma aula</H2>
        <Lead $dark>Seja muito bem-vindo ao nosso tatame.</Lead>
      </div>

      <Grid>
        <MapBox className="reveal">
          <div>
            <Icon name="pin" size={40} style={{ margin: "0 auto" }} />
            <p><span className="ph">[MAPA]</span> Inserir o mapa do Google Maps quando o endereço for confirmado.</p>
            <Button $variant="ghost" $small href={MAPS_URL} {...externo}>Abrir no Google Maps</Button>
          </div>
        </MapBox>

        <Cards>
          <ContactCard className="reveal" href={WHATSAPP_URL} {...externo}>
            <span className="ic"><Icon name="whatsapp" /></span>
            <span><b>WhatsApp</b><small>{WHATSAPP_LABEL}</small></span>
            <span className="arr" aria-hidden="true"><Icon name="seta" size={18} /></span>
          </ContactCard>
          <ContactCard className="reveal" href={INSTAGRAM_URL} {...externo}>
            <span className="ic"><Icon name="instagram" /></span>
            <span><b>Instagram</b><small>@{INSTAGRAM_USER}</small></span>
            <span className="arr" aria-hidden="true"><Icon name="seta" size={18} /></span>
          </ContactCard>
          <ContactCard className="reveal" href={MAPS_URL} {...externo}>
            <span className="ic"><Icon name="pin" /></span>
            <span><b>Endereço</b><small>{ENDERECO_LABEL}</small></span>
            <span className="arr" aria-hidden="true"><Icon name="seta" size={18} /></span>
          </ContactCard>
          <ContactCard as="div" className="reveal">
            <span className="ic"><Icon name="relogio" /></span>
            <span><b>Funcionamento</b><small>Seg a sex · turmas das 7h às 21h</small></span>
          </ContactCard>
          <Button className="reveal" href={WHATSAPP_URL} {...externo} style={{ marginTop: 6 }}>
            Agendar aula experimental
          </Button>
        </Cards>
      </Grid>
    </Wrap>
  </Section>
);

export default Contato;
