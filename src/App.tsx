import Apps from "./components/Apps";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Why from "./components/Why";
import FadeContent from "./components/ui/fade-content";

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <FadeContent effect="focus" duration={0.9} threshold={0.12}>
          <Apps />
        </FadeContent>
        <FadeContent effect="focus" duration={0.9} threshold={0.12}>
          <Why />
        </FadeContent>
        <FadeContent effect="focus" duration={0.9} threshold={0.12}>
          <Faq />
        </FadeContent>
      </main>
      <FadeContent effect="fade" duration={0.8} threshold={0.05}>
        <Footer />
      </FadeContent>
    </>
  );
}
