import Hero from "@/components/Hero";
import Pipeline from "@/components/Pipeline";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";
import Experience from "@/components/Experience";
import Recognition from "@/components/Recognition";
import Footer from "@/components/Footer";
import Portal from "@/components/Portal";
import GlassShape from "@/components/GlassShape";

// Hybrid portal layout: hero and projects full width; How I build + Skills and
// Experience + Recognition side by side on large screens; everything stacks on mobile.
export default function Home() {
  return (
    <main>
      <Portal>
        <Hero />
        <div className="px-4 sm:px-6 md:px-10">
          <Projects />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 mt-16 md:mt-24">
            <GlassShape kind="cube" rotate={-8} duration={12} className="z-30 hidden lg:block w-12 h-12 left-1/2 -translate-x-1/2 -top-8" />
            <Pipeline />
            <Technologies />
          </div>
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <GlassShape kind="ring" rotate={10} duration={13} delay={1} className="z-30 hidden md:block w-14 h-14 -right-14 top-[20%]" />
            <Experience />
            <Recognition />
          </div>
        </div>
        <Footer />
      </Portal>
    </main>
  );
}
