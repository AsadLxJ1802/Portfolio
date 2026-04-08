import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navberList = [
    { id: 1, title: "home" },
    { id: 2, title: "skills" },
    { id: 3, title: "projects" },
    { id: 4, title: "contact" },
  ];

  const navigate = useNavigate();

  const handleScroll = (id: string) => {
    setIsOpen(false); 
    navigate("/");
    setTimeout(() => {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <motion.div  initial={{ y: -50, opacity: 0 }}  animate={{ y: 0, opacity: 1 }}  className="fixed mt-5 top-0 left-0 w-full z-50 px-4">
      <div className="container mx-auto p-2! bg-[#0f172a]/80 backdrop-blur-lg border border-[#0ebc5f]/20 rounded-2xl py-3 px-6 flex justify-between items-center shadow-lg">
        <div className="text-[#0ebc5f] font-bold text-[20px]">
          <Link to="/"> {"< "} <span className="text-white text-[18px]">Portfolio</span> {" />"}</Link>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {navberList.map((item) => (
            <button key={item.id} onClick={() => handleScroll(item.title)}   className="text-gray-300 hover:text-[#0ebc5f] transition-all duration-300 font-medium uppercase text-xs tracking-widest relative group">
              {item.title}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0ebc5f] transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </nav>
        <button className="md:hidden text-[#0ebc5f] text-3xl"onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[-1] h-screen"/>
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed top-0 right-0 h-screen w-[70%] bg-[#0f172a] border-l border-[#0ebc5f]/20 p-10 z-50 flex flex-col gap-8 shadow-2xl">
              <button onClick={() => setIsOpen(false)} className="self-end text-[#0ebc5f] text-3xl">
                <HiX />
              </button>

              <div className="flex flex-col gap-6 mt-10">
                {navberList.map((item) => (
                  <button key={item.id} onClick={() => handleScroll(item.title)} className="text-left text-2xl font-semibold text-white hover:text-[#0ebc5f] transition-colors">
                    {item.title.charAt(0).toUpperCase() + item.title.slice(1)}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Navbar;