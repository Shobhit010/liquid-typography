import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplets, 
  MousePointer2, 
  Move, 
  Zap, 
  ShieldCheck, 
  Accessibility, 
  Layers,
  ChevronRight,
  Github,
  Twitter
} from 'lucide-react';
import { LiquidText } from './components/LiquidText';
import { LiquidFilter } from './components/LiquidFilter';

export default function App() {
  const [viscosity, setViscosity] = useState(0.4);
  const [intensity, setIntensity] = useState(0.6);
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}>
      <LiquidFilter />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference">
        <div className="flex items-center gap-2">
          <Droplets className="w-6 h-6" />
          <span className="font-display font-bold tracking-tighter text-xl uppercase">Liquid Type</span>
        </div>
        <div className="hidden md:flex items-center gap-12 text-xs font-medium uppercase tracking-widest">
          <a href="#philosophy" className="hover:opacity-50 transition-opacity">Philosophy</a>
          <a href="#behavior" className="hover:opacity-50 transition-opacity">Behavior</a>
          <a href="#constraints" className="hover:opacity-50 transition-opacity">Constraints</a>
          <a href="#use-cases" className="hover:opacity-50 transition-opacity">Use Cases</a>
        </div>
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-10 h-10 rounded-full border border-current flex items-center justify-center hover:bg-current hover:text-paper transition-all"
        >
          {isDarkMode ? 'L' : 'D'}
        </button>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex flex-col items-center justify-center px-8 overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="text-center max-w-6xl"
          >
            <span className="inline-block mb-6 text-xs font-bold tracking-[0.3em] uppercase opacity-50">
              Interaction Design Spec v1.0
            </span>
            <LiquidText 
              text="LIQUID" 
              as="h1"
              viscosity={viscosity}
              intensity={intensity}
              className="text-[15vw] md:text-[18vw] leading-[0.8] font-display font-black tracking-tighter mb-4"
            />
            <LiquidText 
              text="TYPOGRAPHY" 
              as="h1"
              viscosity={viscosity}
              intensity={intensity}
              className="text-[12vw] md:text-[14vw] leading-[0.8] font-display font-black tracking-tighter"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[10px] uppercase tracking-widest opacity-40">Scroll to explore</span>
            <div className="w-px h-12 bg-current opacity-20" />
          </motion.div>
        </section>

        {/* Philosophy Section */}
        <section id="philosophy" className="py-32 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-tight">
              Beyond the <br />
              <span className="italic opacity-30">Rigid Grid.</span>
            </h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed opacity-80">
              Liquid Typography explores the intersection of traditional legibility and fluid physics. 
              In a world of static interfaces, we propose a system where type breathes, reacts, and flows 
              like a living organism—while remaining fundamentally readable.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-2">
                <h4 className="font-bold uppercase text-xs tracking-widest">Intuitive</h4>
                <p className="text-sm opacity-60">Motion that mimics natural viscosity feels human and trustworthy.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold uppercase text-xs tracking-widest">Expressive</h4>
                <p className="text-sm opacity-60">Typography that carries the emotional weight of its content.</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-square bg-ink/5 rounded-3xl flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-[150%] h-[150%] border-[40px] border-current rounded-full animate-pulse" />
             </div>
             <LiquidText 
              text="FLOW" 
              className="text-9xl font-display font-black"
              viscosity={0.8}
              intensity={0.4}
             />
          </div>
        </section>

        {/* Behavior System */}
        <section id="behavior" className="py-32 bg-ink text-paper overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
              <div className="max-w-2xl space-y-6">
                <h3 className="text-4xl md:text-6xl font-display font-bold">The Physics of Meaning.</h3>
                <p className="opacity-60 text-lg">
                  Our simulation model is built on four core pillars: Elasticity, Surface Tension, 
                  Resistance, and Rest. Each parameter is adjustable to match the context of the message.
                </p>
              </div>
              
              {/* Controls */}
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 space-y-6 min-w-[300px]">
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest">
                    <span>Viscosity</span>
                    <span>{Math.round(viscosity * 100)}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="1" step="0.01" 
                    value={viscosity} onChange={(e) => setViscosity(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-white"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest">
                    <span>Intensity</span>
                    <span>{Math.round(intensity * 100)}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="1" step="0.01" 
                    value={intensity} onChange={(e) => setIntensity(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Move, title: "Elasticity", desc: "Letters stretch and compress based on velocity, creating a sense of physical weight." },
                { icon: Droplets, title: "Surface Tension", desc: "Characters exert a subtle pull on their neighbors, merging when in close proximity." },
                { icon: Zap, title: "Snap-back", desc: "Every deformation is reversible. Type always returns to its readable rest state." }
              ].map((item, i) => (
                <div key={i} className="p-8 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors group">
                  <item.icon className="w-8 h-8 mb-6 text-white/40 group-hover:text-white transition-colors" />
                  <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                  <p className="text-sm opacity-50 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Constraints Section */}
        <section id="constraints" className="py-32 px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24">
            <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.3em] uppercase opacity-40">Design Constraints</h3>
                <h2 className="text-5xl font-display font-bold">Rules that foster trust.</h2>
              </div>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold">Legibility First</h4>
                    <p className="text-sm opacity-60">Deformation is capped at 30% of the character's original bounding box to ensure readability.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center shrink-0">
                    <MousePointer2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold">Intentional Interaction</h4>
                    <p className="text-sm opacity-60">Motion only occurs when the user interacts. Idle states remain calm and static.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center shrink-0">
                    <Accessibility className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold">UX Safety</h4>
                    <p className="text-sm opacity-60">Full support for `prefers-reduced-motion`. Liquid behavior is a progressive enhancement.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-ink text-paper p-12 rounded-3xl flex flex-col justify-between">
              <div className="space-y-6">
                <div className="text-[10px] uppercase font-bold tracking-widest opacity-40">Live Preview</div>
                <LiquidText 
                  text="STABLE" 
                  className="text-7xl font-display font-bold block"
                  viscosity={0.9}
                  intensity={0.2}
                />
                <LiquidText 
                  text="FLUID" 
                  className="text-7xl font-display font-bold block"
                  viscosity={0.2}
                  intensity={0.8}
                />
              </div>
              <div className="pt-12 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs opacity-40">Interactive Sandbox</span>
                <ChevronRight className="w-4 h-4 opacity-40" />
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section id="use-cases" className="py-32 bg-paper border-t border-ink/5">
          <div className="max-w-7xl mx-auto px-8">
            <h3 className="text-4xl font-display font-bold mb-16 text-center">Applications in Modern UI.</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Hero Headlines", tag: "Impact", img: "1" },
                { title: "Brand Expression", tag: "Identity", img: "2" },
                { title: "Interactive Essays", tag: "Editorial", img: "3" },
                { title: "Creative Portfolios", tag: "Showcase", img: "4" }
              ].map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-[3/4] bg-ink/5 rounded-2xl mb-4 overflow-hidden relative">
                    <img 
                      src={`https://picsum.photos/seed/liquid-${i}/600/800`} 
                      className="w-full h-full object-cover grayscale opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700" 
                      alt={item.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <LiquidText 
                        text={item.tag} 
                        className="text-4xl font-display font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                        viscosity={0.5}
                        intensity={0.5}
                       />
                    </div>
                  </div>
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <span className="text-[10px] uppercase tracking-widest opacity-40">{item.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-24 px-8 border-t border-current/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6 max-w-md">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5" />
              <span className="font-display font-bold tracking-tighter text-lg uppercase">Liquid Type</span>
            </div>
            <p className="text-sm opacity-50 leading-relaxed">
              A design exploration by the Creative Technology Lab. 
              Built with precision, motion, and a deep respect for the history of typography.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-current flex items-center justify-center hover:bg-current hover:text-paper transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-current flex items-center justify-center hover:bg-current hover:text-paper transition-all">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold uppercase tracking-widest opacity-40">Navigation</h5>
              <ul className="text-sm space-y-2 font-medium">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Home</a></li>
                <li><a href="#philosophy" className="hover:opacity-50 transition-opacity">Philosophy</a></li>
                <li><a href="#behavior" className="hover:opacity-50 transition-opacity">Behavior</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold uppercase tracking-widest opacity-40">Resources</h5>
              <ul className="text-sm space-y-2 font-medium">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Documentation</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Design Kit</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">API Reference</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold uppercase tracking-widest opacity-40">Legal</h5>
              <ul className="text-sm space-y-2 font-medium">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Privacy</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-24 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] opacity-30">
          <span>© 2026 Liquid Typography Lab</span>
          <span>Designed for Expression</span>
        </div>
      </footer>
    </div>
  );
}
