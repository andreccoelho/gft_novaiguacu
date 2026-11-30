import { Cards, Card, Photo, Body, Belts } from "./Style";
import { Section, Wrap, Eyebrow, H2, Placeholder } from "../UI/Style";
import { PROFESSORES, foto } from "../../data/site";

const Professores = () => (
  <Section id="professores" $alt>
    <Wrap>
      <div className="reveal">
        <Eyebrow>Professores e equipe</Eyebrow>
        <H2>Quem vai te receber</H2>
      </div>

      <Cards>
        {PROFESSORES.map((p) => (
          <Card key={p.nome} className="reveal">
            <Photo><img src={foto(p.img)} alt={p.alt} loading="lazy" /></Photo>
            <Body>
              <span className="role">{p.cargo}</span>
              <h3>{p.nome}</h3>
              <Belts><span>{p.faixa}</span><span>{p.tempo}</span></Belts>
              <ul>{p.titulos.map((t) => <li key={t}>{t}</li>)}</ul>
              <p className="focus">{p.foco}</p>
              <blockquote>“{p.frase}”</blockquote>
            </Body>
          </Card>
        ))}
      </Cards>

      {/* TODO: demais professores e monitores */}
      <Placeholder className="reveal" style={{ marginTop: 24, textAlign: "center" }}>
        <span className="ph">[EQUIPE]</span> Espaço para os demais professores e monitores (nome, faixa e turma).
      </Placeholder>
    </Wrap>
  </Section>
);

export default Professores;
