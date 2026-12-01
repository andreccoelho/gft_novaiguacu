import styled from "styled-components";

// Blocos iguais em 4:3: blocos largos e baixos cortavam as pernas nas fotos de grupo.
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--s-3);
  border-radius: var(--radius);

  /* Celular: carrossel com a próxima foto aparecendo na borda. */
  @media (max-width: 600px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--s-3);
    margin: 0 calc(-1 * var(--gutter));
    padding: 0 var(--gutter) var(--s-2);
    scroll-padding: 0 var(--gutter);
    scrollbar-width: none;
    &::-webkit-scrollbar { display: none; }
  }
`;

const Item = styled.figure`
  margin: 0;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--surface-2);
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform .6s var(--ease);
  }
  &:hover img { transform: scale(1.03); }

  @media (max-width: 600px) {
    flex: 0 0 82%;
    scroll-snap-align: start;
  }
`;

export { Grid, Item };
