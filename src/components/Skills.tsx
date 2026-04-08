import { JavaScripts, React as ReactLogo, TailwindCss, TypeScripts, Vite } from "../assets/images";
import { motion } from "framer-motion";

interface HomeProps {
  id: string;
}

const Skills: React.FC<HomeProps> = ({ id }) => {
  const skillsList = [
    { id: 1, title: "TypeScript", img: TypeScripts },
    { id: 2, title: "JavaScript", img: JavaScripts }, 
    { id: 3, title: "Vite", img: Vite },
    { id: 4, title: "React", img: ReactLogo },
    { id: 5, title: "Tailwind CSS", img: TailwindCss }, 
  ];

 

  return (
    <section id={id} className="py-32 bg-[#0f172a] text-white">
      <div className="containers">
        <motion.h2 initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center text-4xl font-bold text-green-500 mb-3">
          My Skills
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-center text-lg text-gray-300 mb-12">
          Technologies I work with
        </motion.p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skillsList.map((item, index) => {
            return (
              <motion.li key={item.id} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.05 }} className="p-6 rounded-2xl bg-[#111827] border border-green-500/10 hover:border-green-400 transition shadow-md hover:shadow-[0_0_25px_rgba(34,197,94,0.2)]">
                <div className="flex items-center gap-4 ">
                  <div className="p-2 bg-slate-800 rounded-lg">
                    <img src={item.img} alt={item.title} className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>

              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Skills;