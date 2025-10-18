// Root application component that composes the main page from smaller UI components.

import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import ProductViewer from "./components/ProductViewer";
import Showcase from "./components/Showcase";
import Performance from "./components/Performance";
import Features from "./components/Features";
import Highlights from "./components/Highlights";
import Footer from "./components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  return (
    <main>
      {/* Top navigation bar */}
      <NavBar />

      {/* Hero / above-the-fold section */}
      <Hero />

      {/* Interactive product viewer (e.g. 3D model or image carousel) */}
      <ProductViewer />

      {/* Showcase section for detailed product visuals or demos */}
      <Showcase />

      {/* Performance metrics or comparisons */}
      <Performance />

      {/* Feature list / explanations */}
      <Features />

      {/* Highlights / callouts for important selling points */}
      <Highlights />

      {/* Footer */}
      <Footer />
    </main>
  )
}
