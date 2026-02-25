import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Figma, Code2, Sparkles, ArrowDownRight, Terminal } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden pt-20">
      
      {/* 1. ANIMATED BACKGROUND SYSTEM */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Architectural Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        {/* Floating Neon Orbs */}
        <motion.div 
          animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-pink-600/10 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [0, -80, 0], y: [0, -40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full" 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: BRANDING & IDENTITY */}
          <div className="text-center lg:text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
            >
              <Sparkles size={14} className="text-pink-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-300">
                Full Stack Designer
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* CLEAN NAME SIZE: Professional and bold */}
              <h1 className="text-6xl md:text-7xl font-black leading-tight tracking-tighter text-white uppercase">
                ANSHIKA<span className="text-pink-600">.</span><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
                  CODE
                </span>
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 text-lg md:text-xl max-w-md font-light leading-relaxed mx-auto lg:mx-0"
            >
              I bridge the gap between complex logic and beautiful design. Crafting high-performance digital solutions with a focus on UI/UX.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6"
            >
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-black uppercase text-xs tracking-widest rounded-full hover:bg-pink-500 hover:text-white transition-all shadow-xl active:scale-95"
              >
                View Work
                <ArrowDownRight size={18} className="group-hover:rotate-45 transition-transform" />
              </button>
              
              <div className="flex gap-5">
                <a href="https://github.com/AnshikaKhanngwal" className="text-gray-500 hover:text-white transition-colors"><Github size={22} /></a>
                <a href="https://www.linkedin.com/in/anshika-58ba8823a/" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={22} /></a>
                {/* <a href="#" className="text-gray-500 hover:text-white transition-colors"><Figma size={22} /></a> */}
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: THE SKILLS CODE CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 p-1 bg-gradient-to-br from-white/20 to-transparent rounded-[40px]">
              <div className="bg-[#0a0a0a]/95 backdrop-blur-3xl rounded-[38px] p-10 border border-white/5 space-y-8 shadow-2xl">
                
                {/* Card Header */}
                <div className="flex justify-between items-start">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                  </div>
                  <Terminal size={18} className="text-gray-600" />
                </div>

                {/* THE CODE VISUAL (Skills Array) */}
                <div className="font-mono space-y-4">
                  <div className="space-y-1">
                    <p className="text-blue-400 text-sm">const <span className="text-white">skills</span> = [</p>
                    <p className="pl-6 text-pink-500 text-sm">"UI/UX Design",</p>
                    <p className="pl-6 text-pink-500 text-sm">"Full Stack Development",</p>
                    <p className="pl-6 text-pink-500 text-sm">"React / Next.js",</p>
                    <p className="pl-6 text-pink-500 text-sm">"Node Backend"</p>
                    <p className="text-blue-400 text-sm">];</p>
                  </div>

                  <div className="pt-4">
                    <div className="flex justify-between text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">
                      <span>Development Mastery</span>
                      <span>99%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "95%" }}
                        transition={{ delay: 1, duration: 2 }}
                        className="h-full bg-gradient-to-r from-pink-500 to-blue-500 shadow-[0_0_15px_rgba(236,72,153,0.5)]" 
                      />
                    </div>
                  </div>
                </div>

                {/* Decorative Bottom Area */}
                <div className="h-28 w-full rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center relative overflow-hidden">
                   <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute w-20 h-20 border border-dashed border-pink-500/20 rounded-full"
                   />
                   <Code2 size={32} className="text-white/10" />
                </div>
              </div>
            </div>
            
            {/* Background Glow behind card */}
            <div className="absolute -inset-10 bg-pink-500/20 blur-[100px] opacity-40 -z-10" />
          </motion.div>

        </div>
      </div>

      {/* FOOTER SCROLL INDICATOR */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-600 text-[10px] font-bold uppercase tracking-[0.5em] flex flex-col items-center gap-4">
        <span className="rotate-90 h-12 w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
        Scroll
      </div>
    </section>
  );
};

export default Hero;