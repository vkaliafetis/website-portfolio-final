import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Interests from "@/components/Interests";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";
import CodeInspector from "@/components/CodeInspector";

export default function Page() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <Hero />

      <SectionDivider src="/images/divider1.jpg" />

      {/* About */}
      <section id="about" className="section">
        <About />
      </section>

      <SectionDivider src="/images/divider2.jpg" />

      {/* Experience */}
      <section id="experience" className="section">
        <Experience />
      </section>

      <SectionDivider src="/images/divider3.jpg" />

      {/* Interests */}
      <section id="interests" className="section">
        <Interests />
      </section>

      <SectionDivider src="/images/divider4.jpg" />

      {/* Contact */}
      <section id="contact" className="section">
        <Contact />
      </section>

      <SectionDivider src="/images/divider5.jpg" />

      <Footer />

      {/* stays mounted but only does work in code mode */}
      <CodeInspector />
    </main>
  );
}
