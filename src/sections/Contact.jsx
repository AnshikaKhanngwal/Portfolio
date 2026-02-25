import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight, Figma } from "lucide-react";

const Contact = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const y1 = useTransform(smoothProgress, [0, 1], [150, -150]);
  const y2 = useTransform(smoothProgress, [0, 1], [-150, 150]);
  const rotate = useTransform(smoothProgress, [0, 1], [0, 360]);

  const myEmail = "officialanshikakhanngwal@gmail.com"; 
  const linkedinUrl = "https://www.linkedin.com/in/anshika-58ba8823a/"; // <-- Put your link here
  const githubUrl = "https://github.com/AnshikaKhanngwal";      // <-- Put your link here

  return (
    <section ref={containerRef} id="contact" className="relative py-48 bg-[#050505] px-6 overflow-hidden">
      
      {/* --- FLOATING TECH LOGOS --- */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingLogo y={y1} rotate={rotate} className="top-[10%] left-[10%] text-[#61DAFB]">
          <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-16 h-16">
            <circle cx="0" cy="0" r="2.05" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" /><ellipse rx="11" ry="4.2" transform="rotate(60)" /><ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        </FloatingLogo>

        <FloatingLogo y={y2} rotate={-10} className="top-[40%] right-[15%] text-[#F7DF1E]">
          <div className="w-14 h-14 bg-currentColor rounded-lg flex items-end justify-end p-1 shadow-lg shadow-yellow-500/20">
            <span className="text-black text-2xl font-black leading-none tracking-tighter">JS</span>
          </div>
        </FloatingLogo>

        <FloatingLogo y={y1} rotate={15} className="bottom-[15%] left-[15%] text-[#F24E1E]">
           <Figma size={50} strokeWidth={1.5} />
        </FloatingLogo>

        <FloatingLogo y={y2} rotate={-20} className="top-[20%] right-[25%] text-white">
           <Github size={55} strokeWidth={1.5} />
        </FloatingLogo>

        <FloatingLogo y={y1} rotate={5} className="bottom-[20%] right-[10%] text-[#007ACC]">
          <div className="p-4 border-2 border-currentColor rounded-xl bg-blue-500/10 backdrop-blur-sm shadow-lg shadow-blue-500/20">
            <code className="font-bold text-xl">{"</>"}</code>
          </div>
        </FloatingLogo>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h2 className="text-7xl md:text-9xl font-black text-white tracking-tighter uppercase mb-6">
            HIRE <span className="text-pink-500">ME</span>
          </h2>
          <p className="text-gray-500 font-mono text-xs tracking-[0.5em] mb-16 uppercase">Available for new opportunities</p>
        </motion.div>

        <div className="flex flex-col items-center gap-12">
          <motion.a
            href={`mailto:${myEmail}`}
            whileHover={{ scale: 1.05, backgroundColor: "#ec4899", color: "#fff" }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center gap-4 px-16 py-8 bg-white text-black rounded-full font-black text-3xl transition-all shadow-[0_0_50px_rgba(236,72,153,0.3)] uppercase tracking-tight"
          >
            <Mail size={32} />
            GET IN TOUCH
            <ArrowUpRight size={32} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
          </motion.a>

          {/* SOCIAL LINKS - Now opening in new tabs */}
          <div className="flex gap-10">
            <SocialIcon href={linkedinUrl} icon={<Linkedin size={28} />} color="#0077B5" />
            <SocialIcon href={githubUrl} icon={<Github size={28} />} color="#fff" />
          </div>
        </div>

        <div className="mt-40 pt-8 border-t border-white/5 text-gray-700 font-mono text-[10px] tracking-[0.5em] uppercase">
          © 2026 ANSHIKA.CODE • FULL STACK DESIGNER • ALL RIGHTS RESERVED
        </div>
      </div>
    </section>
  );
};

const FloatingLogo = ({ children, y, rotate, className }) => (
  <motion.div 
    style={{ y, rotate }}
    className={`absolute opacity-60 hover:opacity-100 transition-opacity duration-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)] ${className}`}
  >
    {children}
  </motion.div>
);

// Updated SocialIcon with target="_blank"
const SocialIcon = ({ href, icon, color }) => (
  <motion.a
    href={href}
    target="_blank"           // Opens in new tab
    rel="noopener noreferrer" // Security best practice
    whileHover={{ y: -8, color: color }}
    className="text-gray-600 transition-all"
  >
    {icon}
  </motion.a>
);

export default Contact;