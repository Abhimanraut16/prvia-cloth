import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import About from "../components/About";
import Footer from "../components/Footer";
import '../app/globals.css'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Products />
        <About />
      </main>
      <Footer />
    </>
  );
}
