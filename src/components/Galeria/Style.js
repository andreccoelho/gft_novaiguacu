import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 220px;
  gap: 12px;
  margin-top: 56px;

  .w2 { grid-column: span 2; }
  .h2 { grid-row: span 2; }

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 180px;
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
`;

const Foot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  p { margin: 0; color: var(--muted); font-size: 15px; }
`;

export { Grid, Item, Foot };
