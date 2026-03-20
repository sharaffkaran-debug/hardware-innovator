/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import { 
  Cpu, 
  Layers, 
  FileText, 
  Zap, 
  Lightbulb, 
  Bike, 
  ChevronRight, 
  ExternalLink,
  DraftingCompass,
  Search,
  CircuitBoard,
  Settings,
  ArrowUpRight,
  Instagram,
  Mail,
  Pencil,
  Wrench,
  Mic
} from "lucide-react";
import { useState, useEffect } from "react";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Interests", href: "#interests" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-display font-bold tracking-tighter"
        >
          WIND<span className="text-cyan-accent">.</span>
        </motion.div>
        <div className="flex gap-8">
          {navItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/70 hover:text-cyan-accent transition-colors uppercase tracking-widest"
            >
              {item.name}
            </motion.a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const SkillCard = ({ title, skills, icon: Icon }: { title: string, skills: string[], icon: any }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-cyan-accent/50 transition-all group"
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-cyan-accent/10 rounded-lg group-hover:bg-cyan-accent/20 transition-colors">
        <Icon className="w-6 h-6 text-cyan-accent" />
      </div>
      <h3 className="font-display font-bold text-lg tracking-tight">{title}</h3>
    </div>
    <ul className="space-y-2">
      {skills.map((skill, i) => (
        <li key={i} className="flex items-center gap-2 text-white/60 text-sm">
          <ChevronRight className="w-3 h-3 text-cyan-accent" />
          {skill}
        </li>
      ))}
    </ul>
  </motion.div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen font-sans selection:bg-cyan-accent selection:text-black">
      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-cyan-accent z-[60] origin-left" style={{ scaleX }} />

      {/* Background Aesthetic */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Abstract Schematic Lines */}
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border border-white/5 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 border border-cyan-accent/5 rotate-45"></div>
      </div>

      <Nav />

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="text-7xl md:text-9xl font-display font-extrabold tracking-tighter mb-8">
              KARAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">SHARAFF</span>
            </h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl font-light text-white/50 tracking-[0.3em] uppercase mb-12"
            >
              Also known as <span className="text-cyan-accent font-medium text-glow">WIND</span>
            </motion.p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[10px] uppercase tracking-[0.6em] text-white/30 whitespace-nowrap ml-[0.6em]">Scroll to Explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-cyan-accent to-transparent"></div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-white/10"></div>
              <h2 className="font-display text-xs uppercase tracking-[0.5em] text-cyan-accent">About Me</h2>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>
            <div className="space-y-6 text-center">
              <p className="text-xl md:text-2xl leading-relaxed text-white/80 font-light">
                I am a hardware-focused innovator and systems thinker driven by the challenge of modularity. Currently an incoming innovator at <span className="text-white font-medium">The Knowledge Society (TKS)</span>, I bridge the gap between abstract structural concepts and tangible, patent-ready prototypes.
              </p>
              <p className="text-xl md:text-2xl leading-relaxed text-white/80 font-light">
                My work centers on the development of a <span className="text-cyan-accent">Modular Integration System (DMIS)</span>, a framework I’ve advanced from initial structural modeling to formal patent drafting. Whether I’m executing high-fidelity builds using precision mixed-media techniques or analyzing complex IP landscapes, I approach every project with the data-driven discipline of a competitive sprinter.
              </p>
              <p className="text-xl md:text-2xl leading-relaxed text-white/80 font-light italic">
                I thrive at the intersection of mechanical intuition and iterative engineering, constantly refining the boundary between what is built and what is possible.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">Technical Skill Set</h2>
            <p className="text-white/40 uppercase tracking-widest text-sm">Engineering & Innovation Frameworks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillCard 
              title="Hardware & Structural"
              icon={DraftingCompass}
              skills={[
                "Modular Systems Design (DMIS)",
                "Precision Prototyping (mixed media, wood, cyanoacrylate)",
                "Structural Integrity & Load-Bearing Systems",
                "Technical Drafting (exploded views, layouts)"
              ]}
            />
            <SkillCard 
              title="R&D & Intellectual Property"
              icon={Search}
              skills={[
                "Patent Drafting & Strategy",
                "Prior Art Research",
                "Deep-Dive Technical Research"
              ]}
            />
            <SkillCard 
              title="Electronics & Systems"
              icon={CircuitBoard}
              skills={[
                "Systems Integration",
                "Circuitry Fundamentals",
                "Mechanical Optimization"
              ]}
            />
            <SkillCard 
              title="Innovation & Methodology"
              icon={Lightbulb}
              skills={[
                "First-Principles Thinking",
                "Iterative Development (fail fast, refine faster)",
                "Technical Writing"
              ]}
            />
            <SkillCard 
              title="Voice & Creative Media"
              icon={Mic}
              skills={[
                "Professional Voice Artistry",
                "Audio Production & Narrative Delivery",
                "Sound and Vision Studios Collaboration",
                "Creative Storytelling"
              ]}
            />
            <SkillCard 
              title="The Edge"
              icon={Zap}
              skills={[
                "Performance optimization mindset from competitive cycling",
                "Data-driven precision and endurance"
              ]}
            />
          </div>
        </section>

        {/* Interests Section */}
        <section id="interests" className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-5xl mx-auto space-y-24">
            {/* Interest 01: Cycling */}
            <div className="flex flex-col md:flex-row items-center gap-12">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-cyan-accent/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-cyan-accent/30 flex items-center justify-center p-8">
                  <Bike className="w-full h-full text-cyan-accent" strokeWidth={1} />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 text-center md:text-left"
              >
                <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3 justify-center md:justify-start">
                  Interests <span className="text-cyan-accent text-sm font-mono tracking-tighter">/ / 01</span>
                </h2>
                <h3 className="text-xl font-bold mb-4 text-white">Competitive Cycling</h3>
                <p className="text-lg text-white/70 leading-relaxed font-light">
                  Cycling is a core part of my identity. I push mechanical and physical limits through high-performance riding—maintaining over <span className="text-white font-medium">120 RPM</span> on a single-speed setup, chasing <span className="text-cyan-accent">KOMs</span> on 6% grade climbs, and consistently riding beyond 20KM distances. Cycling sharpens my discipline, endurance, and precision—qualities I directly translate into engineering and innovation.
                </p>
                <motion.a 
                  href="https://www.strava.com/athletes/162135051"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-cyan-accent hover:text-white transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  Follow me on Strava <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.a>
              </motion.div>
            </div>

            {/* Interest 02: Technical Sketching */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-cyan-accent/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-cyan-accent/30 flex items-center justify-center p-8">
                  <Pencil className="w-full h-full text-cyan-accent" strokeWidth={1} />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 text-center md:text-right"
              >
                <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3 justify-center md:justify-end">
                  Interests <span className="text-cyan-accent text-sm font-mono tracking-tighter">/ / 02</span>
                </h2>
                <h3 className="text-xl font-bold mb-4 text-white">Technical Sketching</h3>
                <p className="text-lg text-white/70 leading-relaxed font-light">
                  Technical sketching is where I visualize much of my mind. It's the bridge between abstract structural concepts and tangible engineering solutions. Through precision drawing and exploded views, I map out complex modular systems, allowing me to iterate on mechanical intuition before a single component is built. It is my primary tool for translating mental blueprints into physical reality.
                </p>
              </motion.div>
            </div>

            {/* Interest 03: Tinkering */}
            <div className="flex flex-col md:flex-row items-center gap-12">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-cyan-accent/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-cyan-accent/30 flex items-center justify-center p-8">
                  <Wrench className="w-full h-full text-cyan-accent" strokeWidth={1} />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 text-center md:text-left"
              >
                <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3 justify-center md:justify-start">
                  Interests <span className="text-cyan-accent text-sm font-mono tracking-tighter">/ / 03</span>
                </h2>
                <h3 className="text-xl font-bold mb-4 text-white">Tinkering & Reverse Engineering</h3>
                <p className="text-lg text-white/70 leading-relaxed font-light">
                  I have an insatiable curiosity for how things work. I crack open every electronic device I see, from old radios to modern controllers, to understand their internal logic and systems integration. This hands-on reverse engineering helps me learn the practical applications of circuitry and mechanical design, fueling my own innovation process.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Future Projects (Optional) */}
        <section className="py-32 px-6 max-w-7xl mx-auto text-center">
          <div className="p-12 border border-dashed border-white/10 rounded-3xl">
            <h2 className="font-display text-2xl font-bold mb-4">Future Projects</h2>
            <p className="text-white/40 mb-8">Currently refining the next iteration of DMIS and exploring advanced systems integration.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a 
                href="https://www.instagram.com/wind_theguy/" 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-black font-bold rounded-full flex items-center justify-center gap-2 hover:bg-cyan-accent transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </motion.a>
              <motion.a 
                href="mailto:sharaffkaran@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border border-white/20 text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all"
              >
                <Mail className="w-4 h-4" /> Email Me
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
          <div>
            <p className="font-display font-bold text-xl tracking-tighter">KARAN SHARAFF</p>
            <p className="text-xs text-white/30 uppercase tracking-[0.3em]">Hardware Innovator</p>
          </div>
          <div className="flex gap-8 text-white/40 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-cyan-accent transition-colors">LinkedIn</a>
            <a href="https://www.instagram.com/wind_theguy/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-accent transition-colors">Instagram</a>
            <a href="mailto:sharaffkaran@gmail.com" className="hover:text-cyan-accent transition-colors">Email</a>
          </div>
          <div>
            <p className="text-sm font-display font-bold text-cyan-accent tracking-widest">WIND</p>
            <p className="text-[10px] text-white/20">© 2026 ALL RIGHTS RESERVED</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
