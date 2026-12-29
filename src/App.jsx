import './App.css'
import Hero from './Component/Hero'
import Navbar from './Component/Navbar'

function App() {
  return (
    <div className="bg-[#FAF4EE]">
      <Navbar />
      <Hero />
      {/* spacer for the floating search box */}
      <div className="h-20" />
    </div>
  )
}

export default App
