import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Layers, Code2, Globe } from "lucide-react";

const projects = [
  {
    title: "Daily Time Tracker",
    category: "Web Productivity Tool",
    description: "Developed a real-time tracking application enabling users to manage tasks, update status, and monitor productivity with 30-day visual analytics and performance trends.",
    tags: ["Firebase", "JavaScript", "HTML/CSS", "Lovable", "VS Code"],
    color: "from-orange-500 to-red-600",
    github: "#", 
    link: "#" 
  },
  {
    title: "SkillSwap",
    category: "Full Stack Exchange Platform",
    description: "Built a robust peer-to-peer skill exchange platform featuring Supabase Auth, JWT session handling, and RLS policies for secure, user-specific data management. Includes dynamic dashboards for requests and discovery.",
    tags: ["React.js", "Node.js", "Express", "Supabase", "PostgreSQL", "Postman"],
    color: "from-blue-500 to-emerald-500",
    github: "#",
    link: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-32 bg-[#050505] px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADING */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-pink-500 mb-4"
          >
            <Layers size={20} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Selected Works</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase">
            PROJECTS<span className="text-pink-600">.</span>
          </h2>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    className="group relative"
  >
    {/* Dynamic Background Glow */}
    <div className={`absolute -inset-2 bg-gradient-to-r ${project.color} rounded-[32px] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
    
    <div className="relative h-full bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-[30px] p-8 overflow-hidden flex flex-col justify-between min-h-[450px]">
      
      <div>
        <div className="flex justify-between items-start mb-6">
          <span className="text-[10px] font-bold text-white uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full border border-white/10">
            {project.category}
          </span>
          <div className="flex gap-4 text-gray-400">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <Github size={22} />
            </a>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <ExternalLink size={22} />
            </a>
          </div>
        </div>

        <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-white transition-colors uppercase tracking-tight">
          {project.title}
        </h3>
        
        <p className="text-gray-400 font-light leading-relaxed mb-8 text-sm md:text-base">
          {project.description}
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span key={i} className="text-[9px] font-mono text-gray-400 border border-white/5 px-2 py-1 rounded-md bg-white/[0.02]">
              {tag}
            </span>
          ))}
        </div>
        
        {/* Animated Hover Line */}
        <div className={`h-1 w-0 bg-gradient-to-r ${project.color} group-hover:w-full transition-all duration-700 rounded-full`} />
      </div>
    </div>
  </motion.div>
);

export default Projects;