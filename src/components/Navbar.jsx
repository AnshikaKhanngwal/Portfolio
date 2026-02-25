import { motion } from "framer-motion";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Summary", href: "#summary" },
    { name: "Skills", href: "#skills" },
    { name: "Work", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    
    if (elem) {
      elem.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[999] px-6 py-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <motion.div 
          onClick={(e) => handleScroll(e, "#home")}
          className="text-white font-black text-xl tracking-tighter cursor-pointer pointer-events-auto"
        >
          A<span className="text-pink-500">.</span>
        </motion.div>

        {/* Navigation Menu */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl pointer-events-auto shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={(e) => handleScroll(e, "#contact")}
          className="hidden md:block px-6 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-pink-500 hover:text-white transition-all pointer-events-auto"
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
};

export default Navbar;