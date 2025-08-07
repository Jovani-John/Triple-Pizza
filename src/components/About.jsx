import React from 'react'
import Partners from './Partners'
import Testimonial from './Testimonial'
import Navbar from '../components/Navbar'
import Footer from './Footer'
import KeyFeatures from './KeyFeatures'

const About = () => {
  return (
    <div>
      <Navbar/>
      <KeyFeatures/>
      <Partners/>
      <Testimonial/>
      <Footer className="bg-white"/>
    </div>
  )
}

export default About
