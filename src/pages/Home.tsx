import Hero from '../components/Hero'
import LoveSection from '../components/home/LoveSection'
import PortfolioSection from '../components/home/PortfolioSection'
import AboutTeaser from '../components/home/AboutTeaser'
import Experience from '../components/Experience'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <LoveSection />
      <PortfolioSection />
      <AboutTeaser />
      <Experience compact />
      <Contact />
    </>
  )
}
