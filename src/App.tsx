import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-black w-full overflow-x-hidden text-[#E1E0CC]">
      {/* Scroll indicator/glow at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Main Sections */}
      <Hero />
      <About />
      <Features />
      <Contact />
    </div>
  );
}

export default App;
