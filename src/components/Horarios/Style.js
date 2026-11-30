import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 56px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s;
  &:hover { border-color: #B9D9C6; }

  h3 + .who { margin: 4px 0 0; }
  .who { font-size: 14px; color: var(--muted); }
  ul + h3 { margin-top: 28px; }

  ul {
    list-style: none;
    padding: 0;
    margin: 16px 0 0;
    display: grid;
    gap: 10px;
  }
  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    font-size: 15px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--line);
    &:last-child { border-bottom: 0; padding-bottom: 0; }
  }
  small { display: block; color: var(--muted); font-size: 13px; }
  b {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 600;
    color: var(--green);
    white-space: nowrap;
  }
`;

const CtaCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  background: var(--green);
  color: var(--white);
  border-radius: var(--radius);
  padding: 26px;
  p { margin: 10px 0 0; font-size: 15px; color: #DDEFE4; }
`;

const Plans = styled.div`
  margin-top: 20px;
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 20px;
  align-items: stretch;
  p { margin: 8px 0 0; font-size: 15px; }
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

const PlanCta = styled.div`
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
`;

export { Grid, Card, CtaCard, Plans, PlanCta };
