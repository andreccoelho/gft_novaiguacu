import styled from "styled-components";
import { WhatsAppLogo } from "../Icon/Icon";
import { WHATSAPP_URL } from "../../data/site";

const Fab = styled.a`
  position: fixed;
  right: var(--s-5);
  bottom: var(--s-5);
  z-index: 60;
  display: flex;
  align-items: center;
  gap: var(--s-2);
  height: 56px;
  padding: 0 var(--s-5) 0 var(--s-4);
  border-radius: var(--radius-pill);
  background: var(--whatsapp);
  color: var(--on-whatsapp);
  font-weight: 600;
  font-size: var(--fs-sm);
  text-decoration: none;
  box-shadow: var(--shadow-lg);
  transition: transform var(--dur) ease, box-shadow var(--dur) ease;

  &:hover {
    transform: translateY(-2px);
    color: var(--on-whatsapp);
  }
  &:active { transform: none; }
  &:focus-visible { outline-color: var(--whatsapp); }

  @media (max-width: 600px) {
    width: 56px;
    padding: 0;
    justify-content: center;
    right: var(--s-4);
    bottom: var(--s-4);
    span { display: none; }
  }
`;

const WhatsAppButton = () => (
  <Fab href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Agendar aula experimental pelo WhatsApp">
    <WhatsAppLogo />
    <span>Aula experimental</span>
  </Fab>
);

export default WhatsAppButton;
