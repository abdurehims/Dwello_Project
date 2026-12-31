
import Hero from './Component/Hero'
import DreamHome from './Component/DreamHome';
import Houses from './Component/Houses';
import './App.css'
import Navbar from './Component/Navbar';
import PropertyCard from './Component/PropertyCard';
function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Houses/>
      <DreamHome/>
      <PropertyCard />
    </div>
  )
}

export default App
