import { Grid, Figure, Badge, Text } from "./Style";
import { Section, Wrap, Eyebrow, H2 } from "../UI/Style";
import { HISTORIA, foto } from "../../data/site";

const Historia = () => (
  <Section id="historia">
    <Wrap>
      <Grid>
        <Figure className="reveal">
          <img
            src={foto("valeria-matheus-evento")}
            alt="Valéria e Matheus Dantas, mãe e filho, em evento da GFTeam diante do painel com o logo da equipe"
            loading="lazy"
          />
          <Badge><strong>06.06.2014</strong><span>Fundação da unidade</span></Badge>
        </Figure>

        <Text className="reveal">
          <Eyebrow>Nossa história</Eyebrow>
          <H2>Desenvolver pessoas através do esporte</H2>
          <p className="big">
            Tudo começou em 2014, com um propósito que ia muito além de formar competidores:
            desenvolver pessoas através do esporte.
          </p>
          {HISTORIA.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <p className="quote">De 2014 até hoje, construímos muito mais do que uma equipe.</p>
        </Text>
      </Grid>
    </Wrap>
  </Section>
);

export default Historia;
