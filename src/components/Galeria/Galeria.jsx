import { Head, Grid, Item } from "./Style";
import { Section, Wrap, Eyebrow, H2, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import { GALERIA, INSTAGRAM_URL, foto } from "../../data/site";

const Galeria = () => (
  <Section id="galeria" $alt>
    <Wrap>
      <Head className="reveal">
        <div>
          <Eyebrow>Galeria</Eyebrow>
          <H2>Por dentro da academia</H2>
        </div>
        {/* TODO: incluir vídeos curtos em MP4 comprimido */}
        <Button $small href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" size={18} />
          Mais no Instagram
        </Button>
      </Head>

      <Grid className="reveal" tabIndex={0} role="group" aria-label="Fotos da academia">
        {GALERIA.map((g) => (
          <Item key={g.img} className={g.span}>
            <img
              src={foto(g.img)}
              alt={g.alt}
              loading="lazy"
              style={g.pos ? { objectPosition: g.pos } : undefined}
            />
          </Item>
        ))}
      </Grid>
    </Wrap>
  </Section>
);

export default Galeria;
