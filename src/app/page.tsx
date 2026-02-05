import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import ContactForm from "@/components/Contact"

export default function Home() {
  return (
    <div className="mesh-gradient min-h-screen relative">
      <div className="mesh-blob mesh-blob-1" aria-hidden />
      <div className="mesh-blob mesh-blob-2" aria-hidden />
      <div className="mesh-blob mesh-blob-3" aria-hidden />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ContactForm />
      </main>
    </div>
  );
}
