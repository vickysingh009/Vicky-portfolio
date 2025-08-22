import { useState, useEffect } from 'react'
import './App.css'
import WelcomeScreen from './Pages/WelcomeScreen'
import Home from './Pages/Home'
import Navbar from './Component/Navbar'   // ✅ using your path
import About from './Pages/About'
import FullWidthTabs from './Pages/Portofolio'
import EducationShowcase from './Pages/Education'
import ContactMe from './Pages/ContactMe'

function App() {
  const [showWelcome, setShowWelcome] = useState(true)

  // Auto-hide welcome screen after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false)
    }, 3000)

    return () => clearTimeout(timer) // cleanup
  }, [])

  return (
    <>
      {showWelcome ? (
        <WelcomeScreen />
      ) : (
        <>
          <Navbar />
          <Home />
          <hr  className='bg-white'/>
          <About></About>
          <hr  className='bg-white'/>
          <FullWidthTabs></FullWidthTabs>
          <hr  className='bg-white'/>
          <EducationShowcase></EducationShowcase>
          <hr  className='bg-white'/>
          <ContactMe></ContactMe>
          
        </>
      )}
    </>
  )
}

export default App
