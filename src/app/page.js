import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import AiAssistant from "@/components/AiAssistant";

export default function Home() {
  return (
    <>
      {/* Background Graphic elements */}
      <div className="bg-radial" />
      <ParticleBackground />

      {/* Main Portfolio Sections */}
      <Navbar />
      <AiAssistant />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      {/* Premium Footer */}
      <footer style={{
        padding: "40px 8%",
        textAlign: "center",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        background: "rgba(11, 15, 25, 0.6)",
        backdropFilter: "blur(8px)",
        color: "var(--text-secondary)",
        fontSize: "0.9rem",
        position: "relative",
        zIndex: 2,
      }}>
        <p>© {new Date().getFullYear()} Nandana P. All Rights Reserved.</p>
        <p style={{ marginTop: "8px", fontSize: "0.8rem", opacity: 0.8 }}>
          Built with Next.js, Vanilla CSS Modules, and Lucide Icons.
        </p>
      </footer>
    </>
  );
}
