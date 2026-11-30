import { Board, Row, Hora, Nome, Semana, Dia, Selo } from "./QuadroStyle";
import { DIAS } from "../../data/site";

// Leitores de tela ouvem os dias por extenso no lugar das cinco marcações.
const diasPorExtenso = (dias) =>
  DIAS.filter((d) => dias.includes(d.id)).map((d) => d.nome).join(", ");

const Quadro = ({ horarios }) => (
  <Board>
    {horarios.map((h) => (
      <Row key={h.turma + (h.hora || "") + (h.dias || []).join("")}>
        <Hora $vazia={!h.hora}>
          {h.hora || <><span aria-hidden="true">—</span><span className="sr-only">Sem hora fixa</span></>}
        </Hora>
        <Nome>
          <b>{h.turma}</b>
          <span>{h.detalhe}</span>
        </Nome>
        {h.emBreve ? (
          <Selo>Em breve</Selo>
        ) : (
          <Semana>
            <span className="sr-only">Dias: {diasPorExtenso(h.dias)}</span>
            {DIAS.map((d) => (
              <Dia key={d.id} $ativo={h.dias.includes(d.id)} aria-hidden="true">{d.curto}</Dia>
            ))}
          </Semana>
        )}
      </Row>
    ))}
  </Board>
);

export default Quadro;
