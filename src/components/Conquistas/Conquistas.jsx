import { Stats, Feature } from "./Style";
import { Section, Wrap, Eyebrow, H2, Placeholder } from "../UI/Style";
import { CONQUISTAS, foto } from "../../data/site";

const Conquistas = () => (
  <Section id="conquistas">
    <Wrap>
      <div className="reveal">
        <Eyebrow>Conquistas</Eyebrow>
        <H2>Números e títulos</H2>
      </div>

      <Stats>
        {CONQUISTAS.map((c) => (
          <div key={c.label} className="reveal">
            <dt>{c.label}</dt>
            <dd>{c.valor}</dd>
          </div>
        ))}
      </Stats>

      <Feature>
        <img
          className="reveal"
          src={foto("turma-adulto-2")}
          alt="Turma adulta numerosa da GFTeam Nova Iguaçu reunida no tatame"
          loading="lazy"
        />
        <div className="reveal">
          <h3>O que mais importa</h3>
          <p>
            O verdadeiro resultado está na criança que ganha confiança, no jovem que encontra disciplina
            e no adulto que supera seus limites.
          </p>
          {/* TODO: depoimentos de alunos ou responsáveis */}
          <Placeholder style={{ marginTop: 24 }}>
            <span className="ph">[DEPOIMENTOS]</span> Espaço para 2 ou 3 depoimentos de alunos ou responsáveis (texto, nome e turma).
          </Placeholder>
        </div>
      </Feature>
    </Wrap>
  </Section>
);

export default Conquistas;
