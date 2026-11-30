import styled from "styled-components";

const Board = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 10px;
`;

// Colunas de largura fixa: hora e dias ficam alinhados em todas as linhas.
const Row = styled.li`
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) 212px;
  grid-template-areas: "hora nome semana";
  align-items: center;
  gap: 8px 12px;
  padding: 12px 14px;
  & + & { border-top: 1px solid var(--line); }

  /* Quando falta largura, os dias descem para a linha de baixo. */
  @media (max-width: 1100px) {
    grid-template-columns: 48px minmax(0, 1fr);
    grid-template-areas: "hora nome" ". semana";
  }
`;

const Hora = styled.span`
  grid-area: hora;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
  color: ${({ $vazia }) => ($vazia ? "var(--muted)" : "var(--green)")};
`;

const Nome = styled.span`
  grid-area: nome;
  line-height: 1.35;
  b { display: block; font-size: 14px; font-weight: 600; }
  span { display: block; font-size: 13px; color: var(--muted); }
`;

const Semana = styled.span`
  grid-area: semana;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 3px;
  max-width: 212px;
`;

const Dia = styled.span`
  padding: 6px 0;
  border-radius: 6px;
  text-align: center;
  font-size: 11px;
  line-height: 1;
  font-weight: ${({ $ativo }) => ($ativo ? 700 : 500)};
  background: ${({ $ativo }) => ($ativo ? "var(--green)" : "var(--paper)")};
  color: ${({ $ativo }) => ($ativo ? "var(--white)" : "#8A948F")};
`;

const Selo = styled.span`
  grid-area: semana;
  justify-self: start;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--yellow);
  color: var(--ink);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: .08em;
  text-transform: uppercase;
`;

export { Board, Row, Hora, Nome, Semana, Dia, Selo };
