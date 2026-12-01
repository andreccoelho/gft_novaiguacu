import { HeroSection, Stage, Photo, Panel, Ctas, Stats } from "./Style";
import { Wrap, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import Foto from "../Foto/Foto";
import { HERO_STATS, WHATSAPP_URL } from "../../data/site";

// Foto emoldurada com um painel verde por cima, como o hero do site da matriz.
const Hero = () => (
  <HeroSection id="inicio" aria-labelledby="hero-titulo">
    <Wrap>
      <Stage>
        <Photo>
          <Foto
            nome="hero-valeria-matheus"
            alt="Professora Valéria Dantas e professor Matheus Dantas, mãe e filho, faixas-pretas, diante do brasão GFTeam na parede da academia"
            sizes="(max-width: 860px) 100vw, 720px"
            prioridade
          />
        </Photo>
        <Panel>
          <p className="eyebrow">Jardim Alvorada · Nova Iguaçu</p>
          <h1 id="hero-titulo">Jiu-Jitsu para toda a família</h1>
          <p className="sub">
            Aulas com Valéria e Matheus Dantas, mãe e filho, faixas-pretas.
            Turmas a partir de 2 anos e meio, teen, adulto e feminina.
          </p>
          <Ctas>
            <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} />
              Agendar aula experimental
            </Button>
            <Button $variant="secondary" href="#turmas">Ver horários</Button>
          </Ctas>
        </Panel>
      </Stage>

      <Stats>
        {HERO_STATS.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.valor}</dd>
          </div>
        ))}
      </Stats>
    </Wrap>
  </HeroSection>
);

export default Hero;
