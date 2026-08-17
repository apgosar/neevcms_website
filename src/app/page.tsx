import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ProblemSolution from '@/components/ProblemSolution'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import Stats from '@/components/Stats'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import DemoForm from '@/components/DemoForm'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import StickyDemoCTA from '@/components/StickyDemoCTA'

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <StickyDemoCTA />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <ProblemSolution />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <DemoForm />
      </main>
      <Footer />
    </>
  )
}
