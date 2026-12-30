import { About } from './components/About/About'
import { Contact } from './components/Contact/Contact'
import { Education } from './components/Education/Education'
import { Experience } from './components/Experience/Experience'
import { Expertise } from './components/Expertise/Expertise'
import { FeatureCards } from './components/FeatureCards/FeatureCards'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { Navbar } from './components/Navbar/Navbar'
import { Projects } from './components/Projects/Projects'
import { Skills } from './components/Skills/Skills'
import { Statistics } from './components/Statistics/Statistics'
import { CosmicBackground } from './components/ui/CosmicBackground'

export default function App() {
  return (
    <>
      <CosmicBackground />
      <a
        href="#about"
        className="sr-only z-[70] rounded-full bg-cyan px-4 py-2 font-semibold text-midnight focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <FeatureCards />
        <About />
        <Statistics />
        <Expertise />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
