import GlobalStyle from "./styles/GlobalStyle";
import useReveal from "./hooks/useReveal";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Historia from "./components/Historia/Historia";
import Modalidades from "./components/Modalidades/Modalidades";
import Diferenciais from "./components/Diferenciais/Diferenciais";
import Professores from "./components/Professores/Professores";
import Horarios from "./components/Horarios/Horarios";
import Galeria from "./components/Galeria/Galeria";
import Conquistas from "./components/Conquistas/Conquistas";
import Contato from "./components/Contato/Contato";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";

const App = () => {
  useReveal();

  return (
    <>
      <GlobalStyle />
      <a className="sr-only" href="#historia">Pular para o conteúdo</a>
      <Header />
      <main>
        <Hero />
        <Historia />
        <Modalidades />
        <Diferenciais />
        <Professores />
        <Horarios />
        <Galeria />
        <Conquistas />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default App;
