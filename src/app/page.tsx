import Navbar from "@/components/ui/Navbar";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="about">
          <About />
        </section>
        <section id="portfolio">
          <Portfolio />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="process">
          <Process />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="contact">
          <CTA />
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
