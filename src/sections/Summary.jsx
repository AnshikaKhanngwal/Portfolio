import { motion } from "framer-motion";
import { ShieldCheck, Zap, Terminal } from "lucide-react";

export default function Summary() {
  return (
    <section id="summary" className="relative pb-20 bg-[#050505] px-6">
      {/* Reduced pt-10 and margin-top to bring it closer to the Hero */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-12 relative">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <Terminal className="text-pink-500" size={16} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Summary</span>
            </div>
            <h2 className="text-3xl font-bold text-white leading-tight">
              Architecting <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Digital Logic.</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10">
              Innovative <span className="text-white font-medium">Full Stack Web Developer</span> focused on building responsive, scalable websites with clean, efficient code. Experienced in full development lifecycle, testing, and deployment. Recognized for strong technical expertise, logical thinking, and commitment to <span className="text-pink-500">quality-driven development.</span>
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10"><ShieldCheck className="text-pink-500" size={20} /></div>
                <div><h4 className="text-white font-bold text-sm">Technical Expertise</h4><p className="text-[11px] text-gray-500">Scalable Solutions</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10"><Zap className="text-purple-500" size={20} /></div>
                <div><h4 className="text-white font-bold text-sm">Efficient Execution</h4><p className="text-[11px] text-gray-500">Clean Performance</p></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}