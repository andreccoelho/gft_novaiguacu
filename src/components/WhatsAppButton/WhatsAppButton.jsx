import styled from "styled-components";
import { WhatsAppLogo } from "../Icon/Icon";
import { WHATSAPP_URL } from "../../data/site";

const Fab = styled.a`
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 56px;
  padding: 0 20px 0 16px;
  border-radius: 999px;
  background: #25D366;
  color: #073B1E;
  font-weight: 600;
  font-size: 15px;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .2);
  transition: transform .2s ease, box-shadow .2s ease;

  &:hover {
    transform: translateY(-2px);
    color: #073B1E;
    box-shadow: 0 12px 30px rgba(0, 0, 0, .26);
  }

  @media (max-width: 600px) {
    width: 56px;
    padding: 0;
    justify-content: center;
    right: 16px;
    bottom: 16px;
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
