import Apps from "./components/Apps";
import Demo from "./components/Demo";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Why from "./components/Why";

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Demo />
        <Apps />
        <Why />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
