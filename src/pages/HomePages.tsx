import Contact from "../components/Contact"
import Home from "../components/home"
import Navbar from "../modules/Navbar"
import Projects from "../components/Projects"
import Skills from "../components/Skills"

const HomePage = () => {
  return (
    <>
      <Navbar />
        <Home id="home" />
        <Skills id="skills"/>
        <Projects id="projects"/>
        <Contact id="contact"/>
    </>
  )
}

export default HomePage