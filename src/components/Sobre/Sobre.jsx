import { Grid, Figure, Text, Highlights, Highlight, Numbers } from "./Style";
import { Section, Wrap, Eyebrow, IconBox, Disclosure } from "../UI/Style";
import Icon from "../Icon/Icon";
import Foto from "../Foto/Foto";
import { SOBRE, HISTORIA, DIFERENCIAIS, NUMEROS } from "../../data/site";

const Sobre = () => (
  <Section id="sobre" $alt>
    <Wrap>
      <Grid className="reveal">
        <Figure>
          <Foto
            nome="valeria-matheus-evento"
            alt="Valéria e Matheus Dantas, mãe e filho, em evento da GFTeam diante do painel com o logo da equipe"
            sizes="(max-width: 860px) 100vw, 480px"
          />
        </Figure>

        <Text>
          <Eyebrow as="h2">Sobre a academia</Eyebrow>
          {SOBRE.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <Disclosure>
            <summary>Ler a história completa</summary>
            {HISTORIA.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <p><strong>De 2008 até hoje, construímos muito mais do que uma equipe.</strong></p>
          </Disclosure>
        </Text>
      </Grid>

      <Highlights className="reveal">
        {DIFERENCIAIS.map((d) => (
          <Highlight key={d.titulo}>
            <IconBox><Icon name={d.icone} size={22} /></IconBox>
            <div>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </div>
          </Highlight>
        ))}
      </Highlights>

      <Numbers className="reveal">
        {NUMEROS.map((n) => (
          <div key={n.label}>
            <dt>{n.label}</dt>
            <dd>{n.valor}</dd>
          </div>
        ))}
      </Numbers>
    </Wrap>
  </Section>
);

export default Sobre;
