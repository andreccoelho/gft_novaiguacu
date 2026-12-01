import { Score, Stars, List, Review } from "./Style";
import { Section, Wrap, Eyebrow, H2, SectionHead, Button } from "../UI/Style";
import { AVALIACOES, GOOGLE_URL, GOOGLE_NOTA, GOOGLE_TOTAL } from "../../data/avaliacoes";

const Estrelas = () => <Stars role="img" aria-label="5 de 5 estrelas">★★★★★</Stars>;

const Avaliacoes = () => (
  <Section id="avaliacoes" $alt>
    <Wrap>
      <SectionHead className="reveal">
        <div>
          <Eyebrow>Avaliações</Eyebrow>
          <H2>Quem treina, recomenda</H2>
          <Score>
            <strong>{GOOGLE_NOTA}</strong>
            <Estrelas />
            <span>{GOOGLE_TOTAL} avaliações no Google</span>
          </Score>
        </div>
        <Button $small $variant="secondary" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">
          Ver todas no Google
        </Button>
      </SectionHead>

      <List className="reveal" tabIndex={0} role="group" aria-label="Depoimentos publicados no Google (role para o lado no celular)">
        {AVALIACOES.map((a) => (
          <Review key={a.nome}>
            <Estrelas />
            <blockquote>{a.texto}</blockquote>
            <figcaption>
              <b>{a.nome}</b>
              <span>Avaliação no Google</span>
            </figcaption>
          </Review>
        ))}
      </List>
    </Wrap>
  </Section>
);

export default Avaliacoes;
