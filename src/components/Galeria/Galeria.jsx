import { Grid, Item } from "./Style";
import { Section, Wrap, Eyebrow, H2, Lead, SectionHead, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import Foto from "../Foto/Foto";
import { GALERIA, INSTAGRAM_URL } from "../../data/site";

const Galeria = () => (
  <Section id="galeria" $alt>
    <Wrap>
      <SectionHead className="reveal">
        <div>
          <Eyebrow>Galeria</Eyebrow>
          <H2>Por dentro da academia</H2>
          <Lead>Treinos, graduações e campeonatos.</Lead>
        </div>
        {/* TODO: incluir vídeos curtos em MP4 comprimido */}
        <Button $small $variant="secondary" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" size={18} />
          Mais no Instagram
        </Button>
      </SectionHead>

      <Grid className="reveal" tabIndex={0} role="group" aria-label="Fotos da academia (role para o lado no celular)">
        {GALERIA.map((g) => (
          <Item key={g.img}>
            <Foto
              nome={g.img}
              alt={g.alt}
              sizes="(max-width: 600px) 82vw, (max-width: 1200px) 33vw, 400px"
              style={g.pos ? { objectPosition: g.pos } : undefined}
            />
          </Item>
        ))}
      </Grid>
    </Wrap>
  </Section>
);

export default Galeria;
