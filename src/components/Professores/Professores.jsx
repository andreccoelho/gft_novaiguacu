import { Cards, Card, Photo, Body, Belts } from "./Style";
import { Section, Wrap, Eyebrow, H2, Lead, SectionHead, Disclosure } from "../UI/Style";
import Foto from "../Foto/Foto";
import { PROFESSORES } from "../../data/site";

const VISIVEIS = 3;

const Titulos = ({ itens }) => <ul>{itens.map((t) => <li key={t}>{t}</li>)}</ul>;

const Professores = () => (
  <Section id="professores" $alt>
    <Wrap>
      <SectionHead className="reveal">
        <div>
          <Eyebrow>Professores</Eyebrow>
          <H2>Quem vai te receber</H2>
          <Lead>Mãe e filho, faixas-pretas e competidores.</Lead>
        </div>
      </SectionHead>

      <Cards>
        {PROFESSORES.map((p) => (
          <Card key={p.nome} className="reveal">
            <Photo>
              <Foto nome={p.img} alt={p.alt} sizes="(max-width: 600px) 100vw, 240px" />
            </Photo>
            <Body>
              <span className="role">{p.cargo}</span>
              <h3>{p.nome}</h3>
              <Belts><span>{p.faixa}</span><span>{p.tempo}</span></Belts>
              <Titulos itens={p.titulos.slice(0, VISIVEIS)} />
              <Disclosure>
                <summary aria-label={`Ver mais sobre ${p.nome}`}>Ver mais</summary>
                <Titulos itens={p.titulos.slice(VISIVEIS)} />
                <p>{p.foco}</p>
                <blockquote>“{p.frase}”</blockquote>
              </Disclosure>
            </Body>
          </Card>
        ))}
      </Cards>

      {/* TODO: demais professores e monitores (adicionar quando houver nome, faixa e turma) */}
    </Wrap>
  </Section>
);

export default Professores;
