import { Grid, Photo, Title, Quote, Cards, Card, Foot } from "./Style";
import { Section, Wrap, Eyebrow, Lead, IconBox, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import Foto from "../Foto/Foto";
import { FEMININO, WHATSAPP_FEMININO_URL } from "../../data/site";

const Feminino = () => (
  <Section id="feminino" $dark>
    <Wrap>
      <Grid className="reveal">
        <div>
          <Eyebrow $cor="pink">Jiu-Jitsu feminino</Eyebrow>
          <Title>Toda mulher merece <em>se sentir capaz</em></Title>
          <Lead>
            Aqui você aprende a se defender, descobre a própria força e treina
            num ambiente seguro, entre mulheres.
          </Lead>
          <Quote>
            A turma é liderada por uma mulher: a professora Valéria Dantas, faixa-preta 3º grau.
          </Quote>
        </div>

        <Photo>
          <Foto
            nome="turma-feminina"
            alt="A professora Valéria Dantas e cinco alunas de várias faixas no tatame da GFTeam Nova Iguaçu"
            sizes="(max-width: 860px) 100vw, 580px"
          />
        </Photo>
      </Grid>

      <Cards className="reveal">
        {FEMININO.map((f) => (
          <Card key={f.titulo}>
            <IconBox $cor="pink"><Icon name={f.icone} size={22} /></IconBox>
            <div>
              <h3>{f.titulo}</h3>
              <p>{f.texto}</p>
            </div>
          </Card>
        ))}
      </Cards>

      <Foot className="reveal">
        <p>Defesa pessoal também é prevenção: perceber riscos, manter distância e pedir ajuda.</p>
        <Button $variant="pink" href={WHATSAPP_FEMININO_URL} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={20} />
          Agendar aula experimental
        </Button>
      </Foot>
    </Wrap>
  </Section>
);

export default Feminino;
