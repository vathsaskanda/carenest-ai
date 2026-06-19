import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import ProblemSection from '@/components/ProblemSection'
import HowItWorks from '@/components/HowItWorks'
import LiveSimulation from '@/components/LiveSimulation'
import AIDetectionEngine from '@/components/AIDetectionEngine'
import NurseDashboard from '@/components/NurseDashboard'
import MobileAlert from '@/components/MobileAlert'
import Benefits from '@/components/Benefits'
import Testimonials from '@/components/Testimonials'
import FutureImpact from '@/components/FutureImpact'
import FinalCTA from '@/components/FinalCTA'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <HowItWorks />
      <LiveSimulation />
      <AIDetectionEngine />
      <NurseDashboard />
      <MobileAlert />
      <Benefits />
      <Testimonials />
      <FutureImpact />
      <FinalCTA />
    </main>
  )
}
