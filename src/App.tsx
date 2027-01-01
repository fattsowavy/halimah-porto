import { useState } from "react";
import type { Lens } from "./data/types";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Research } from "./components/Research";
import { Skills } from "./components/Skills";
import { Statement } from "./components/Statement";
import { Work } from "./components/Work";

export default function App() {
  const [lens, setLens] = useState<Lens>("all");

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero lens={lens} onLensChange={setLens} />
        <Statement />
        <Work lens={lens} onLensChange={setLens} />
        <Experience />
        <Research />
        <Skills />
        <About />
      </main>
      <Footer />
    </>
  );
}
