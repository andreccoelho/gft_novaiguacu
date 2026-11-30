import { HeroSection, Photo, Scrim, Content, Copy, Ctas, Stats } from "./Style";
import { Wrap, Button } from "../UI/Style";
import Icon from "../Icon/Icon";
import { HERO_STATS, WHATSAPP_URL, foto } from "../../data/site";

const Hero = () => (
  <HeroSection id="inicio" aria-label="Apresentação">
    <Photo
      src={foto("hero-valeria-matheus")}
      alt="Professora Valéria Dantas e professor Matheus Dantas, mãe e filho, faixas-pretas, diante do brasão GFTeam na parede da academia"
      fetchpriority="high"
    />
    <Scrim aria-hidden="true" />
    <Content>
      <Wrap>
        <Copy>
          <p className="eyebrow">Jiu-Jitsu em Nova Iguaçu · desde 2014</p>
          <h1>Dos 2 anos e meio à faixa-preta, no seu ritmo.</h1>
          <p className="sub">
            Aprenda com Valéria e Matheus Dantas, mãe e filho, faixas-pretas com pódios internacionais.
            Jiu-Jitsu e Muay Thai com acolhimento para crianças, adultos e alunos com deficiência.
          </p>
          <Ctas>
            <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} />
              Agendar aula experimental
            </Button>
            <Button $variant="ghost" href="#turmas">Ver horários</Button>
          </Ctas>
        </Copy>
        <Stats>
          {HERO_STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.valor}</dd>
            </div>
          ))}
        </Stats>
      </Wrap>
    </Content>
  </HeroSection>
);

export default Hero;
