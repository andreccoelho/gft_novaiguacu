import { Cards, Card, Photo, Body, Belts, More } from "./Style";
import { Section, Wrap, Eyebrow, H2 } from "../UI/Style";
import { PROFESSORES, foto } from "../../data/site";

const VISIVEIS = 3;

const Titulos = ({ itens }) => <ul>{itens.map((t) => <li key={t}>{t}</li>)}</ul>;

const Professores = () => (
  <Section id="professores">
    <Wrap>
      <div className="reveal">
        <Eyebrow>Professores</Eyebrow>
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
              <Titulos itens={p.titulos.slice(0, VISIVEIS)} />
              <More>
                <summary aria-label={`Ver mais sobre ${p.nome}`}>Ver mais</summary>
                <Titulos itens={p.titulos.slice(VISIVEIS)} />
                <p>{p.foco}</p>
                <blockquote>“{p.frase}”</blockquote>
              </More>
            </Body>
          </Card>
        ))}
      </Cards>

      {/* TODO: demais professores e monitores (adicionar quando houver nome, faixa e turma) */}
    </Wrap>
  </Section>
);

export default Professores;
