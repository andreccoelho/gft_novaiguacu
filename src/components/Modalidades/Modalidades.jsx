import { Cards, Card, Extras, Extra } from "./Style";
import { Section, Wrap, Eyebrow, H2, H3, Lead } from "../UI/Style";
import { MODALIDADES, MODALIDADES_EXTRA, foto } from "../../data/site";

const Modalidades = () => (
  <Section id="modalidades" $alt>
    <Wrap>
      <div className="reveal">
        <Eyebrow>Modalidades e turmas</Eyebrow>
        <H2>Uma turma para cada idade</H2>
        <Lead>Jiu-Jitsu do baby ao adulto, Muay Thai a partir de 8 anos e treino funcional.</Lead>
      </div>

      <Cards>
        {MODALIDADES.map((m) => (
          <Card key={m.titulo} href="#horarios" className="reveal">
            <img src={foto(m.img)} alt={m.alt} loading="lazy" />
            <div>
              <h3>{m.titulo}</h3>
              <span>{m.detalhe}</span>
              <p>{m.texto}</p>
            </div>
          </Card>
        ))}
      </Cards>

      <Extras>
        {MODALIDADES_EXTRA.map((m) => (
          <Extra key={m.titulo} className="reveal">
            <span className="tag">{m.tag}</span>
            <H3>{m.titulo}</H3>
            <p>{m.texto}</p>
          </Extra>
        ))}
      </Extras>
    </Wrap>
  </Section>
);

export default Modalidades;
