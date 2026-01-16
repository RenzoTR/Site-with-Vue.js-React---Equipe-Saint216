import React, { useEffect } from 'react';
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stars from './components/Stars';
import About from './components/About'

const App = () => {
  useEffect(() => {
    AOS.init({
      duration:1000,
      easing: 'ease-in-out',
      once: false,
      offset:100
    });
  }, [])
  return (
    <div>
      <Stars />
      <Navbar />
      <Hero />
      <About />
    </div>
  )
}

export default App