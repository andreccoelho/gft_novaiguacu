import { Grid, Figure, Badge, Text, More, Highlights, Highlight, IconBox, Numbers } from "./Style";
import { Section, Wrap, Eyebrow, H2 } from "../UI/Style";
import Icon from "../Icon/Icon";
import { HISTORIA, DIFERENCIAIS, NUMEROS, foto } from "../../data/site";

const Sobre = () => (
  <Section id="sobre">
    <Wrap>
      <Grid className="reveal">
        <Figure>
          <img
            src={foto("valeria-matheus-evento")}
            alt="Valéria e Matheus Dantas, mãe e filho, em evento da GFTeam diante do painel com o logo da equipe"
            loading="lazy"
          />
          <Badge><strong>06.06.2014</strong><span>Fundação da unidade</span></Badge>
        </Figure>

        <Text>
          <Eyebrow>Sobre a academia</Eyebrow>
          <H2>Cuidamos de pessoas, não só de atletas</H2>
          <p className="big">
            Tudo começou em 2014, com um propósito que ia muito além de formar competidores:
            desenvolver pessoas através do esporte.
          </p>
          <p>
            O verdadeiro resultado está na criança que ganha confiança, no jovem que encontra disciplina
            e no adulto que supera seus limites.
          </p>
          <More>
            <summary>Ler história completa</summary>
            {HISTORIA.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <p><strong>De 2014 até hoje, construímos muito mais do que uma equipe.</strong></p>
          </More>
        </Text>
      </Grid>

      <Highlights className="reveal">
        {DIFERENCIAIS.map((d) => (
          <Highlight key={d.titulo}>
            <IconBox><Icon name={d.icone} size={20} /></IconBox>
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

      {/* TODO: depoimentos de alunos ou responsáveis (adicionar quando houver os textos) */}
    </Wrap>
  </Section>
);

export default Sobre;
