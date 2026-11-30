import styled from "styled-components";

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 210px;
  gap: 12px;
  margin-top: 28px;

  .w2 { grid-column: span 2; }

  &:focus-visible { outline: 3px solid var(--green-l); outline-offset: 3px; }

  @media (max-width: 860px) { grid-auto-rows: 150px; }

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
    aspect-ratio: 4 / 3;
    scroll-snap-align: start;
  }
`;

export { Head, Grid, Item };
