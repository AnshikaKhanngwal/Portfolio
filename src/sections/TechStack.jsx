import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Terminal, Heart, Sparkles, Box } from "lucide-react";

const skillData = [
  { 
    name: "Technical Skills", 
    icon: <Code2 />, 
    color: "from-blue-500 to-cyan-400", 
    tools: "HTML, CSS, Tailwind CSS, JavaScript, SQL" 
  },
  { 
    name: "Database & Frameworks", 
    icon: <Box />, 
    color: "from-purple-500 to-pink-500", 
    tools: "Firebase, Supabase, React, Express" 
  },
  { 
    name: "Professional Tools", 
    icon: <Terminal />, 
    color: "from-orange-500 to-red-500", 
    tools: "GitHub, VS Code, Postman, Figma" 
  },
  { 
    name: "Soft Skills", 
    icon: <Heart />, 
    color: "from-emerald-400 to-green-600", 
    tools: "Time Management, Creativity, Adaptability" 
  }
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-32 bg-[#050505] overflow-hidden px-6">
      
      {/* BACKGROUND AMBIENCE */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-pink-600/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* SECTION HEADER */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-pink-500 mb-4"
          >
            <Sparkles size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Expertise</span>
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase">
            MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">SKILLS</span>
          </h2>
        </div>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillData.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* GLOWING BORDER EFFECT */}
              <div className={`absolute -inset-[1px] bg-gradient-to-r ${skill.color} rounded-3xl opacity-20 group-hover:opacity-100 transition-opacity duration-500 blur-[1px]`} />
              
              <div className="relative h-full bg-[#0a0a0a] rounded-3xl p-8 border border-white/5 overflow-hidden">
                <div className="flex items-center gap-6 mb-6">
                  {/* ICON BOX */}
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${skill.color} text-white shadow-xl`}>
                    {React.cloneElement(skill.icon, { size: 32 })}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter transition-colors group-hover:text-white">
                    {skill.name}
                  </h3>
                </div>

                {/* SKILLS LIST */}
                <p className="text-gray-400 text-lg font-light leading-relaxed mb-10">
                  {skill.tools}
                </p>

                {/* DECORATIVE PROGRESS BAR */}
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 2, delay: 0.2 }}
                    className={`h-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>

                {/* CORNER GLOW */}
                <div className={`absolute -right-8 -bottom-8 w-32 h-32 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;