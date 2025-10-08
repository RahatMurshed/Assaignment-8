import React from "react";
import logo from "../../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        <div className="flex items-center mb-4 md:mb-0 text-xl font-bold">
            <img className="w-8" src={logo} alt="" />
         <h1 className="ml-2"> Hero. IO</h1>
        </div>

      
        <ul className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 text-center">
          <li><a href="#home" className="hover:text-gray-400">Home</a></li>
          <li><a href="#about" className="hover:text-gray-400">About</a></li>
          <li><a href="#services" className="hover:text-gray-400">Services</a></li>
          <li><a href="#contact" className="hover:text-gray-400">Contact</a></li>
        </ul>

     
      
      </div>
        <div className="mt-4 md:mt-6 text-sm text-gray-400 text-center">
          &copy; 2025 MyCompany. All rights reserved.
        </div>
    </footer>
  );
}
