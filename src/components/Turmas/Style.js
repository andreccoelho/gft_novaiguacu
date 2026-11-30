import styled from "styled-components";

const Tabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 28px 0 20px;
`;

const Tab = styled.button`
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--white);
  color: var(--ink);
  font: 600 14px/1 var(--font);
  cursor: pointer;
  transition: background .2s, border-color .2s, color .2s;
  &:hover { border-color: var(--green); }
  &[aria-selected="true"] {
    background: var(--green);
    border-color: var(--green);
    color: var(--white);
  }
`;

const Panel = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  &[hidden] { display: none; }
  @media (max-width: 860px) { grid-template-columns: 1fr; }
`;

const Photo = styled.div`
  position: relative;
  min-height: 400px;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  @media (max-width: 860px) { min-height: 0; aspect-ratio: 16 / 10; }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  padding: 28px;
  .desc { margin: 4px 0 20px; font-size: 15px; color: var(--muted); }
  @media (max-width: 600px) { padding: 18px 16px; .desc { margin-bottom: 14px; } }
`;

const List = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
  align-items: start;
  @media (max-width: 600px) { grid-template-columns: 1fr; gap: 10px; }
`;

const Turma = styled.div`
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 14px 16px;

  h4 { font-size: 15px; line-height: 1.35; }
  h4 span { display: block; font-size: 13px; font-weight: 400; color: var(--muted); }
  .soon {
    display: inline-block;
    margin: 10px 0 0;
    padding: 4px 12px;
    border-radius: 999px;
    background: var(--yellow);
    color: var(--ink);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  ul { list-style: none; padding: 0; margin: 8px 0 0; }
  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 8px 0;
    font-size: 14px;
    line-height: 1.4;
    border-top: 1px solid var(--line);
    &:last-child { padding-bottom: 0; }
  }
  small { display: block; font-size: 13px; color: var(--muted); }
  b {
    font-family: var(--font-display);
    font-size: 17px;
    font-weight: 600;
    color: var(--green);
    white-space: nowrap;
  }
`;

const Cta = styled.div`
  margin-top: auto;
  padding-top: 20px;
  @media (max-width: 600px) { padding-top: 14px; a { width: 100%; } }
`;

export { Tabs, Tab, Panel, Photo, Info, List, Turma, Cta };
