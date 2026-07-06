import useLenis from './hooks/useLenis';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import SpecialMeals from './sections/SpecialMeals';
import WhyChooseUs from './sections/WhyChooseUs';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  useLenis();

  return (
    <div className="relative bg-leaf-dark">
      <Navbar />
      <main>
        <Hero />
        <SpecialMeals />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
