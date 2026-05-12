import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import ForVendors from './components/ForVendors'
import Technology from './components/Technology'
import Team from './components/Team'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#0A0E14] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <ForVendors />
        <Technology />
        <Team />
      </main>
      <Footer />
    </div>
  )
}

export default App
