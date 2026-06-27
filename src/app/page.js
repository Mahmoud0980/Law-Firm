import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import SiteEffects from "@/components/SiteEffects";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#171512]">
      <SiteEffects />
      <Navbar />
      <Hero />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
