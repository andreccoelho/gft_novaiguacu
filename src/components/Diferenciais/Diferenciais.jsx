import { Grid, List, Item, IconBox, Struct, Photo } from "./Style";
import { Section, Wrap, Eyebrow, H2, H3, Lead } from "../UI/Style";
import Icon from "../Icon/Icon";
import { DIFERENCIAIS, ESTRUTURA, foto } from "../../data/site";

const Diferenciais = () => (
  <Section id="diferenciais">
    <Wrap>
      <Grid>
        <div>
          <div className="reveal">
            <Eyebrow>Por que treinar aqui</Eyebrow>
            <H2>Cuidamos de pessoas, não só de atletas</H2>
            <Lead>Disciplina, respeito e família, dentro e fora do tatame.</Lead>
          </div>

          <List>
            {DIFERENCIAIS.map((d) => (
              <Item key={d.titulo} className="reveal">
                <IconBox><Icon name={d.icone} size={22} /></IconBox>
                <div>
                  <H3>{d.titulo}</H3>
                  <p>{d.texto}</p>
                </div>
              </Item>
            ))}
            <Item className="reveal">
              <IconBox><Icon name="estrutura" size={22} /></IconBox>
              <div>
                <H3>Estrutura</H3>
                <Struct>
                  {ESTRUTURA.map((e) => (
                    <div key={e.label}>
                      <dt>{e.label}</dt>
                      <dd>{e.valor}</dd>
                    </div>
                  ))}
                </Struct>
              </div>
            </Item>
          </List>
        </div>

        <Photo className="reveal">
          <img
            src={foto("matheus-ensinando")}
            alt="Professor Matheus Dantas ensinando Jiu-Jitsu a um aluno pequeno, sentado no tatame"
            loading="lazy"
          />
          <figcaption>Acolhimento desde a primeira infância.</figcaption>
        </Photo>
      </Grid>
    </Wrap>
  </Section>
);

export default Diferenciais;
