import { HeroSection, Photo, Content, Column, Copy, Ctas, Stats } from "./Style";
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
    <Content>
      <Wrap>
        <Column>
          <Copy>
            <p className="eyebrow">Nova Iguaçu · desde 2008</p>
            <h1 className="sr-only">GFTeam Nova Iguaçu</h1>
            <p className="sub">Aulas com Valéria e Matheus Dantas, mãe e filho, faixas-pretas.</p>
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
        </Column>
      </Wrap>
    </Content>
  </HeroSection>
);

export default Hero;
