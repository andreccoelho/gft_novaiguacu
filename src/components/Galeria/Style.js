import styled from "styled-components";

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
`;

// Blocos iguais em 4:3: blocos largos e baixos cortavam as pernas nas fotos de grupo.
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 28px;

  &:focus-visible { outline: 3px solid var(--green-l); outline-offset: 3px; }

  /* Celular: carrossel com a próxima foto aparecendo na borda. */
  @media (max-width: 600px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 10px;
    margin: 20px -20px 0;
    padding: 0 20px 8px;
    scroll-padding: 0 20px;
  }
`;

const Item = styled.figure`
  margin: 0;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  background: #E9ECE9;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .5s ease;
  }
  &:hover img { transform: scale(1.03); }

  @media (max-width: 600px) {
    flex: 0 0 82%;
    scroll-snap-align: start;
  }
`;

export { Head, Grid, Item };
