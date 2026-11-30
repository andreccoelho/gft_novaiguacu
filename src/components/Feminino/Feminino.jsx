import { Grid, Photo, Text, Label, Title, Quote, Cards, Card, Foot } from "./Style";
import { Section, Wrap, Lead } from "../UI/Style";
import Icon from "../Icon/Icon";
import { FEMININO, WHATSAPP_FEMININO_URL, foto } from "../../data/site";

const Feminino = () => (
  <Section id="feminino" $dark>
    <Wrap>
      <Grid className="reveal">
        <Text>
          <Label>Jiu-Jitsu feminino</Label>
          <Title>Toda mulher merece <em>se sentir capaz</em></Title>
          <Lead $dark>
            O Jiu-Jitsu vai além do esporte. Para muitas mulheres, é uma forma de aprender a se defender,
            conhecer a própria força e ocupar um espaço com segurança.
          </Lead>
          <Quote>
            Na GFTeam Nova Iguaçu, essa frente é liderada por uma mulher: a professora Valéria Dantas,
            faixa-preta 3º grau.
          </Quote>
        </Text>

        <Photo>
          <img
            src={foto("turma-feminina")}
            alt="A professora Valéria Dantas e cinco alunas de várias faixas no tatame da GFTeam Nova Iguaçu"
            loading="lazy"
          />
        </Photo>
      </Grid>

      <Cards className="reveal">
        {FEMININO.map((f) => (
          <Card key={f.titulo}>
            <span className="ic"><Icon name={f.icone} size={20} /></span>
            <div>
              <h3>{f.titulo}</h3>
              <p>{f.texto}</p>
            </div>
          </Card>
        ))}
      </Cards>

      <Foot className="reveal">
        <p>Defesa pessoal também é prevenção: perceber riscos, manter distância e buscar ajuda.</p>
        <a href={WHATSAPP_FEMININO_URL} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={20} />
          Quero começar
        </a>
      </Foot>
    </Wrap>
  </Section>
);

export default Feminino;
