import React from "react";
import { motion } from "framer-motion";
import { projectImg } from "../assets/images";

interface HomeProps {
  id: string;
}

const Projects: React.FC<HomeProps> = ({ id }) => {
  const projects = [
    {
      title: "Restaurant Website",
      desc: "A restaurant website built with Next.js, Tailwind CSS, and TypeScript" ,
      image: projectImg,
      github: "https://github.com/AsadLxJ1802/restaurant3",
      demo: "https://restaurant-demo-ashen.vercel.app/en",
    },
  ];

  return (
    <section id={id} className="pt-30 bg-[#0f172a] text-white">
      <div className="containers">
        <motion.h2 initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center font-bold text-[30px] text-green-500 mb-4">
          Projects
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1}} transition={{ delay: 0.2 }} className="text-center text-[20px] mb-10" >
        A project I created
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.15 }} whileHover={{ scale: 1.05 }} className="bg-[#111827] rounded-xl overflow-hidden border border-green-500/20 hover:shadow-[0_0_30px_rgba(34,197,94,0.2)] transition">
              <img src={project.image} alt={project.title} className="w-full h-45 object-cover"/>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-green-400 mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4">{project.desc}</p>

                <div className="flex gap-3">
                  <a href={project.github} target="_blank" className="px-4 py-2 text-sm border border-green-400 rounded-lg hover:bg-green-400 hover:text-black transition" >
                    GitHub
                  </a>

                  <a href={project.demo} target="_blank" className="px-4 py-2 text-sm bg-green-500 rounded-lg text-black hover:bg-green-400 transition">
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;