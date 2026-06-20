import React from 'react'
import { Component } from '../components/Navbar'
import HeaderFooter from '../components/Footer'
import logo from "../assets/logo 2.png"; 

export default function About_me() {
  return (
   <div className="min-h-screen bg-[rgb(0,0,0)] px-6 md:px-16 relative overflow-hidden">
    <Component/>
    <br /><br />
<div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

  {/* IMAGE – LEFT SIDE */}
  <div className="flex items-center gap-4 order-1 md:order-1">
    <img
      className="mask-radial-[100%_100%] mask-radial-from-75% mask-radial-at-left"
      src={logo}
      alt="Profile"
    />
  </div>


  <div className="order-2 md:order-2">
    <span className="inline-block bg-white px-4 py-2 rounded-full text-sm mb-6">
   Welcome to the world of Frontend Developer!
    </span>

    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
      <span className="text-blue-500">I'm Fuzail Raza</span>
      
    
    </h1>

    <p className="text-white mb-8 leading-relaxed">
 I am a passionate Front-End Developer with a strong foundation 
 in React, JavaScript, and Tailwind CSS. As a fresher, I enjoy 
 turning designs into responsive and user-friendly websites while 
 learning best practices to improve performance and usability.
    </p>

    
  </div>

</div>

<br /><br /><br /> 


    <HeaderFooter/>
    </div>
  )
}
