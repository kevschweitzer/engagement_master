import Hero from './components/Hero'
import Features from './components/Features'
import WhyDifferent from './components/WhyDifferent'
import WhyItMatters from './components/WhyItMatters'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <WhyDifferent />
      <WhyItMatters />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App

