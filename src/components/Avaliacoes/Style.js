import styled from "styled-components";

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
`;

const Score = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  margin: 10px 0 0;
  font-size: 15px;
  color: var(--muted);
  strong {
    font-family: var(--font-display);
    font-size: 24px;
    line-height: 1;
    color: var(--ink);
  }
`;

const Stars = styled.span`
  color: #F5A800;
  font-size: 17px;
  letter-spacing: 2px;
  line-height: 1;
`;

const List = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;

  &:focus-visible { outline: 3px solid var(--green-l); outline-offset: 3px; }

  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  /* Celular: carrossel, como na galeria. */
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

const Review = styled.figure`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 20px;

  blockquote { margin: 0; font-size: 15px; line-height: 1.6; }
  figcaption { margin-top: auto; line-height: 1.4; }
  b { display: block; font-size: 14px; font-weight: 600; }
  figcaption span { font-size: 13px; color: var(--muted); }

  @media (max-width: 600px) {
    flex: 0 0 85%;
    scroll-snap-align: start;
    padding: 16px;
  }
`;

export { Head, Score, Stars, List, Review };
