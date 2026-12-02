import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoTicker from "@/components/LogoTicker";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import BookCall from "@/components/BookCall";
import Contact from "@/components/Contact";
import FloatingBookButton from "@/components/FloatingBookButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LogoTicker />
        <About />
        <Services />
        <Projects />
        <Skills />
        <BookCall />
        <Contact />
      </main>
      <FloatingBookButton />
    </>
  );
}
