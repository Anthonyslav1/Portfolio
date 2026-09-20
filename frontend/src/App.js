import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Timeline } from "@/components/portfolio/Timeline";
import { OriginTrace } from "@/components/portfolio/OriginTrace";
import { Projects } from "@/components/portfolio/Projects";
import { StartupGuide } from "@/components/portfolio/StartupGuide";
import { Speaking } from "@/components/portfolio/Speaking";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const Home = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Timeline />
      <OriginTrace />
      <Projects />
      <StartupGuide />
      <Speaking />
      <Contact />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Toaster theme="dark" position="bottom-right" />
    </div>
  );
}

export default App;
