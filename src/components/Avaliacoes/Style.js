import styled from "styled-components";
import { card } from "../UI/Style";

const Score = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--s-1) var(--s-3);
  margin-top: var(--s-4);
  font-size: var(--fs-sm);
  color: var(--text-muted);
  strong {
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 700;
    line-height: 1;
    color: var(--text);
  }
`;

const Stars = styled.span`
  color: var(--yellow);
  font-size: 1.0625rem;
  letter-spacing: 2px;
  line-height: 1;
`;

const List = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--s-4);
  border-radius: var(--radius);

  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  /* Celular: carrossel, como na galeria. */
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

const Review = styled.figure`
  ${card}
  display: flex;
  flex-direction: column;
  gap: var(--s-3);
  margin: 0;
  padding: var(--s-5);

  blockquote { margin: 0; font-size: var(--fs-sm); line-height: 1.6; color: var(--text); }
  figcaption {
    margin-top: auto;
    padding-top: var(--s-3);
    border-top: 1px solid var(--border);
    line-height: 1.4;
  }
  b { display: block; font-size: var(--fs-sm); font-weight: 600; }
  figcaption span { font-size: var(--fs-xs); color: var(--text-subtle); }

  @media (max-width: 600px) {
    flex: 0 0 85%;
    scroll-snap-align: start;
    padding: var(--s-4);
  }
`;

export { Score, Stars, List, Review };
