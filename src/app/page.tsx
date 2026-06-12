import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen w-full relative bg-[#121212]">
      {/* 500vh Scrollytelling Section */}
      <section className="relative w-full">
        <ScrollyCanvas />
        <Overlay />
      </section>

      {/* Standard Flow Section */}
      <Projects />
      
      {/* Footer */}
      <footer className="w-full border-t border-white/10 py-12 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Yuvraj Singh. All rights reserved.</p>
      </footer>
    </main>
  );
}
