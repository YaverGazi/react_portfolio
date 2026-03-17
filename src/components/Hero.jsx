

import React from 'react'
// #import { useRef } from 'react';
import Heroimg from "../assets/img80.png"

function Hero() {

  
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      console.log("Contact section not found")
    }
  }

  return (
    <div className='bg-black text-white text-center py-16'>
      <img
        src={Heroimg}
        alt="Yaver"
        // 
         className="mx-auto mb-8 w-56 h-64  rounded-full object-cover 
             transition-all duration-1000 ease-in-out
             hover:scale-110 hover:shadow-[0_0_40px_10px_rgba(59,130,246,0.7)]"
        // onMouseEnter={playHoverSound}
      />

      <h1 className='text-4xl font-bold'>
         Hi, I'm {''}
        <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 '>
          Yaver Gazi ,
        </span>
      
      </h1>
<h1 className='text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 text-lg mb-2 mt-2'> a Web Developer transitioning into Cybersecurity with a focus on secure development.</h1>
      <p className=' text-sm text-gray-300'>
         <span className='text-green-400 font-semibold'>I build modern web applications while exploring Cybersecurity fundamentals and practicing basic security techniques with Linux, Nmap, SQL, and test environments.</span>  
   
      </p>
      

      <div className='mt-8 space-x-4'>
        <button
          onClick={scrollToContact}
          className='bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full'
        >
          Contact with Me
        </button>
<a
  href="/Yaver_Gazi_Cv.pdf"
  download="Yaver_Gazi_Cv.pdf"
  className="bg-gradient-to-r from-pink-500 to-yellow-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full"
>
  Resume
</a>

      </div>
    </div>
  )
}

export default Hero
