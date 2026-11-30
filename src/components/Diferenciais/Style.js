import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 80px;
  align-items: start;
  @media (max-width: 1024px) { grid-template-columns: 1fr; gap: 48px; }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
`;

const Item = styled.li`
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 20px;
  padding: 24px 0;
  border-top: 1px solid var(--line);
  p { margin: 4px 0 0; font-size: 16px; color: var(--muted); }
`;

const IconBox = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--green-t);
  color: var(--green);
  display: grid;
  place-items: center;
`;

const Struct = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 16px 0 0;
  div {
    display: flex;
    flex-direction: column-reverse;
    background: var(--white);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 14px;
  }
  dd {
    margin: 0;
    font-family: var(--font-display);
    font-size: 22px;
    line-height: 1.1;
    font-weight: 600;
  }
  dt { font-size: 13px; color: var(--muted); }
  @media (max-width: 860px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`;

const Photo = styled.figure`
  margin: 0;
  position: sticky;
  top: 104px;
  img {
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border-radius: var(--radius);
  }
  figcaption { font-size: 14px; margin-top: 12px; color: var(--muted); }
  @media (max-width: 1024px) {
    position: static;
    img { aspect-ratio: 16 / 10; }
  }
`;

export { Grid, List, Item, IconBox, Struct, Photo };
