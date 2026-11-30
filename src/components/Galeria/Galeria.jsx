import { Grid, Item, Foot } from "./Style";
import { Section, Wrap, Eyebrow, H2, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import { GALERIA, INSTAGRAM_URL, foto } from "../../data/site";

const Galeria = () => (
  <Section id="galeria" $alt>
    <Wrap>
      <div className="reveal">
        <Eyebrow>Galeria</Eyebrow>
        <H2>Por dentro da academia</H2>
      </div>

      <Grid>
        {GALERIA.map((g) => (
          <Item key={g.img} className={`reveal ${g.span || ""}`}>
            <img
              src={foto(g.img)}
              alt={g.alt}
              loading="lazy"
              style={g.pos ? { objectPosition: g.pos } : undefined}
            />
          </Item>
        ))}
      </Grid>

      <Foot className="reveal">
        {/* TODO: incluir vídeos curtos em MP4 comprimido */}
        <p>Vídeos de treinos e eventos no nosso Instagram.</p>
        <Button $small href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" size={18} />
          Ver no Instagram
        </Button>
      </Foot>
    </Wrap>
  </Section>
);

export default Galeria;
