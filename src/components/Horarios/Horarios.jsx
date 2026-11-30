import { Fragment } from "react";
import { Grid, Card, CtaCard, Plans, PlanCta } from "./Style";
import { Section, Wrap, Eyebrow, H2, H3, Lead, Button, Placeholder } from "../UI/Style";
import { HORARIOS, WHATSAPP_URL } from "../../data/site";

const Horarios = () => (
  <Section id="horarios">
    <Wrap>
      <div className="reveal">
        <Eyebrow>Horários e planos</Eyebrow>
        <H2>Horários</H2>
        <Lead>Escolha a turma e agende sua aula experimental pelo WhatsApp.</Lead>
      </div>

      <Grid>
        {HORARIOS.map((card) => (
          <Card key={card.blocos[0].titulo} className="reveal">
            {card.blocos.map((b) => (
              <Fragment key={b.titulo}>
                <H3>{b.titulo}</H3>
                {b.publico && <p className="who">{b.publico}</p>}
                <ul>
                  {b.aulas.map(([turma, dias, hora]) => (
                    <li key={turma + dias + hora}>
                      <span>{turma}<small>{dias}</small></span>
                      <b>{hora}</b>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </Card>
        ))}

        <CtaCard className="reveal">
          <div>
            <H3>Primeira vez?</H3>
            <p>Agende uma aula experimental e venha conhecer o tatame.</p>
          </div>
          <Button $variant="white" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Agendar pelo WhatsApp
          </Button>
        </CtaCard>
      </Grid>

      <Plans>
        {/* TODO: planos e valores */}
        <Placeholder className="reveal" style={{ padding: 26 }}>
          <H3 style={{ color: "var(--ink)" }}>Planos e valores</H3>
          <p><span className="ph">[PLANOS E VALORES]</span> Inserir aqui as opções (ex.: mensal, por modalidade, plano família) e os valores.</p>
        </Placeholder>
        <PlanCta className="reveal">
          <H3>Tire suas dúvidas</H3>
          <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</Button>
        </PlanCta>
      </Plans>
    </Wrap>
  </Section>
);

export default Horarios;
