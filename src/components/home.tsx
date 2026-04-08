import { TypeAnimation } from "react-type-animation"
import { HomeImage } from "../assets/images"
import { GitHubIcon, InstagramIcon, TelegramIcon } from "../assets/icons"
import { motion } from "framer-motion"

interface HomeProps {
  id: string
}

const Home: React.FC<HomeProps> = ({ id }) => {
  return (
    <section id={id} className="pt-32 md:pt-40 lg:pt-60 pb-20">
      <div className="containers flex flex-col-reverse lg:flex-row items-center justify-between gap-10">

        <motion.div initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9 }} className="text-center lg:text-left">
          <div className="flex justify-center lg:justify-start gap-4 text-green-500 mb-5">
            <a href="https://t.me/Asad_LxJ">
              <TelegramIcon className="w-8 md:w-10 hover:text-blue-400 duration-300" />
            </a>
            <a href="https://instagram.com/asadlxj">
              <InstagramIcon className="w-8 md:w-10 hover:text-red-500 duration-300" />
            </a>
            <a href="https://github.com/AsadLxJ1802">
              <GitHubIcon className="w-8 md:w-10 hover:text-black duration-300" />
            </a>
          </div>

          <div className="flex items-start gap-3x justify-center lg:justify-start">
            <span className="hidden lg:block h-60 bg-green-500 w-1"></span>
            <div className="max-w-xl">
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-snug">
                I create{" "}
                <span className="text-green-500">
                  <TypeAnimation
                    sequence={[
                      "TypeScript", 2000,
                      "React", 2000,
                      "Tailwind CSS", 2000,
                      "JavaScript", 2000,
                    ]}
                    speed={50}
                    repeat={Infinity}
                  />
                </span>
                <br />
                modern web interfaces.
              </h1>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ x: 200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9 }} className="relative w-52 h-52 md:w-80 md:h-80 lg:w-125 lg:h-125">
          <svg className="absolute w-full h-full" style={{ animation: "spin 6s linear infinite" }} viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="59.5" stroke="green" strokeWidth="1" fill="transparent" strokeDasharray="150 280" strokeLinecap="round"/>
          </svg>
          <img className="rounded-full w-full h-full object-cover" src={HomeImage} alt="Home"/>
        </motion.div>
      </div>
    </section>
  )
}

export default Home