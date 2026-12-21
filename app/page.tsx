import Hero from "@/components/Hero";
import Pipeline from "@/components/Pipeline";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";
import Experience from "@/components/Experience";
import Recognition from "@/components/Recognition";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#050505]">
      <Hero />
      <Projects />
      <Pipeline />
      <Technologies />
      <Experience />
      <Recognition />
      <Footer />
    </main>
  );
}
