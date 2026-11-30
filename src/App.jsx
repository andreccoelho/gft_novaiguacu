import GlobalStyle from "./styles/GlobalStyle";
import useReveal from "./hooks/useReveal";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Sobre from "./components/Sobre/Sobre";
import Turmas from "./components/Turmas/Turmas";
import Feminino from "./components/Feminino/Feminino";
import Professores from "./components/Professores/Professores";
import Galeria from "./components/Galeria/Galeria";
import Avaliacoes from "./components/Avaliacoes/Avaliacoes";
import Contato from "./components/Contato/Contato";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";

const App = () => {
  useReveal();

  return (
    <>
      <GlobalStyle />
      <a className="sr-only" href="#sobre">Pular para o conteúdo</a>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Turmas />
        <Feminino />
        <Professores />
        <Galeria />
        <Avaliacoes />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default App;
