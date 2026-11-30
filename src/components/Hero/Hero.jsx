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
          <p className="eyebrow">GFTeam Nova Iguaçu · desde 2014</p>
          <h1>No tatame, somos todos da mesma família.</h1>
          <p className="sub">
            Jiu-Jitsu, Muay Thai e Cross Fight para crianças a partir de 2 anos e meio, jovens e adultos.
            Aulas com Valéria e Matheus Dantas, mãe e filho, faixas-pretas.
          </p>
          <Ctas>
            <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={20} />
              Agendar aula experimental
            </Button>
            <Button $variant="ghost" href="#horarios">Ver horários</Button>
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
