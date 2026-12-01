import styled from "styled-components";

const Board = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-2);
`;

// Colunas de largura fixa: hora e dias ficam alinhados em todas as linhas.
const Row = styled.li`
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) 220px;
  grid-template-areas: "hora nome semana";
  align-items: center;
  gap: var(--s-2) var(--s-3);
  padding: var(--s-3) var(--s-4);
  & + & { border-top: 1px solid var(--border); }

  /* Quando falta largura, os dias descem para a linha de baixo. */
  @media (max-width: 1100px) {
    grid-template-columns: 52px minmax(0, 1fr);
    grid-template-areas: "hora nome" ". semana";
  }
`;

const Hora = styled.span`
  grid-area: hora;
  font-family: var(--font-display);
  font-size: 1.625rem;
  font-weight: 700;
  line-height: 1;
  color: ${({ $vazia }) => ($vazia ? "var(--text-subtle)" : "var(--yellow)")};
`;

const Nome = styled.span`
  grid-area: nome;
  line-height: 1.35;
  b { display: block; font-size: var(--fs-sm); font-weight: 600; }
  span { display: block; font-size: var(--fs-xs); color: var(--text-muted); }
`;

const Semana = styled.span`
  grid-area: semana;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--s-1);
  max-width: 220px;
`;

// Dia ativo em azul cheio; inativo só com contorno (contraste AA nos dois).
const Dia = styled.span`
  padding: 7px 0;
  border-radius: 6px;
  text-align: center;
  font-size: .75rem;
  line-height: 1;
  font-weight: ${({ $ativo }) => ($ativo ? 700 : 500)};
  background: ${({ $ativo }) => ($ativo ? "var(--blue-strong)" : "transparent")};
  color: ${({ $ativo }) => ($ativo ? "#FFFFFF" : "var(--text-subtle)")};
  box-shadow: ${({ $ativo }) => ($ativo ? "none" : "inset 0 0 0 1px var(--border)")};
`;

const Selo = styled.span`
  grid-area: semana;
  justify-self: start;
  padding: 5px var(--s-3);
  border-radius: var(--radius-pill);
  background: var(--blue-soft);
  color: var(--blue);
  font-size: .75rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: .08em;
  text-transform: uppercase;
`;

export { Board, Row, Hora, Nome, Semana, Dia, Selo };
