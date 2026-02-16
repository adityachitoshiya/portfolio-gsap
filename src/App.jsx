import Scene from './components/canvas/Scene';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { Cpu } from 'lucide-react'; // Changed icon for more tech feel
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

function App() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial reveal
    tl.fromTo(cardRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.2, ease: "power4.out" }
    )
      .fromTo(titleRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 1, ease: "rough({ template: none.out, strength: 1, points: 20, taper: 'none', randomize: true, clamp: false})" }, // Simulated glitch entry
        "-=0.5"
      )
      .fromTo(subtitleRef.current,
        { opacity: 0, letterSpacing: "0.5em" },
        { opacity: 1, letterSpacing: "0.2em", duration: 1.5, ease: "power2.out" },
        "-=0.8"
      );
  }, []);

  return (
    <div className="relative w-full min-h-screen text-white overflow-hidden selection:bg-neon-cyan selection:text-black font-sans bg-space-black">
      <Scene />
      <Header />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 pointer-events-none">
        <div ref={cardRef} className="glass-holo p-8 md:p-16 text-center transform transition-all hover:scale-[1.02] pointer-events-auto max-w-4xl w-full border-gradient relative overflow-hidden group">

          {/* Holographic scanning line effect */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-50 animate-[scan_3s_linear_infinite] group-hover:opacity-80"></div>

          <div className="relative z-10">
            <div className="inline-block p-4 rounded-full bg-white/5 mb-6 border border-white/10 shadow-[0_0_15px_rgba(0,206,168,0.3)]">
              <Cpu className="w-12 h-12 text-neon-cyan animate-pulse-glow" strokeWidth={1.5} />
            </div>

            <h1 ref={titleRef} className="text-5xl md:text-8xl font-bold mb-4 tracking-tighter font-orbitron">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neon-cyan to-neon-violet filter drop-shadow-[0_0_10px_rgba(145,94,255,0.5)]">
                PORTFOLIO
              </span>
            </h1>

            <p ref={subtitleRef} className="text-lg md:text-2xl text-gray-300 font-light uppercase font-space border-t border-b border-white/10 py-4 inline-block tracking-[0.2em]">
              Visual Designer <span className="text-neon-violet mx-2">//</span> Coder
            </p>

            <div className="mt-8 flex gap-4 justify-center">
              <button className="px-8 py-3 bg-white/5 border border-neon-cyan/50 rounded text-neon-cyan font-space tracking-widest hover:bg-neon-cyan hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,206,168,0.2)]">
                VIEW WORKS
              </button>
              <button className="px-8 py-3 bg-transparent border border-white/20 rounded text-white font-space tracking-widest hover:border-neon-violet hover:text-neon-violet transition-all duration-300">
                CONTACT
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 animate-bounce pointer-events-auto cursor-pointer flex flex-col items-center gap-2">
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-neon-cyan"></div>
          <span className="text-xs font-mono text-neon-cyan opacity-70 tracking-[0.3em] font-space">SCROLL_DOWN</span>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App;
