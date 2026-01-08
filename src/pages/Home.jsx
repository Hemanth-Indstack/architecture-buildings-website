import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Slider from "../components/Slider";


export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
       <Slider />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}
