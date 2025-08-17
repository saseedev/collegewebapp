import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Program from './Components/Programs/Program'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campuse from './Components/Campuse/Campuse'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'


const App = () => {



  return (
    <div>
        <Navbar/>
        <Hero/>
        <div className="container">
        <Title subtitle='Our Graduation' title='EDU College'/>
        <Program/>
        <About />
        <Title subtitle='Facility' title='EDU Campus'/>
        <Campuse/>
        <Title subtitle='Testimonials' title='Students'/>
        <Testimonials/>

        <Title subtitle='Contact' title="Let's Talk"/>
        <Contact/>
        <Footer/>
         
        </div>
    
      
    </div>
  )
}

export default App
