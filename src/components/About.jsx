

import React from "react";
import img1991 from "../assets/img1991.jpeg"


const About = () => {
  return (
    <div className="bg-black text-white py-20" id="about">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-8">About Me</h2>
        <div className="flex flex-col md:flex-row items-center md:space-x-12">
        <div className="flex flex-col gap-2">
          <img
            src={img1991}
            alt=""
            className=" relative -top-5 w-[400px] h-[650px] rounded object-cover mb-1 md:mb-0 ransition-all duration-1000 ease-in-out
             hover:scale-110 hover:shadow-[0_0_40px_10px_rgba(59,130,246,0.7)]"
          />
           
          </div>
          <div className="flex-1">
            <p className="text-lg mt-20 bg-gradient-to-r from-blue-400 to-cyan-300 text-transparent bg-clip-text">
              I am a Web Developer with experience in modern frontend technologies and Python-based backend development.
Currently, I am expanding my knowledge in Linux systems, SQL, networking fundamentals, and web security.
I enjoy building clean, functional, and secure web applications while continuously improving my technical and problem-solving skills.
           </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                 Python
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-10/12"
                  ></div>
                </div>
              </div>
                 <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  Linux
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-8/12"
                  ></div>
                </div>
              </div>
                  <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  SQL
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-8/12"
                  ></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                    Nmap/ Networking
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-9/12"
                  ></div>
                </div>
              </div>
                 <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                Flask / Backend
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-11/12"
                  ></div>
                </div>
              </div>
                 <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                  React
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-11/12"
                  ></div>
                </div>
              </div>
              <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                 Js
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-9/12"
                  ></div>
                </div>
              </div>
               <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                 Html / Css
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-10/12"
                  ></div>
                </div>
              </div>
                 <div className="flex items-center">
                <label htmlFor="htmlandcss" className="w-2/12">
                 Git/ Github
                </label>
                <div className="grow bg-gray-800 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full 
                    transform transition-transform duration-300 hover:scale-105 w-9/12"
                  ></div>
                </div>
              </div>
            </div>
            <div className="mt-12 flex justify-between text-center">
                <div>
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                bg-gradient-to-r from-green-400 to-blue-500">
                        ~3
                    </h3>
                    <p>Years of coding experience</p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                bg-gradient-to-r from-green-400 to-blue-500">
                        50+
                    </h3>
                    <p>Projects Completed</p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-transparent bg-clip-text 
                bg-gradient-to-r from-green-400 to-blue-500">
                        100%
                    </h3>
                    <p>Always Learning & Improving</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;