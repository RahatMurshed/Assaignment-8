import React from 'react';
import playStoreLogo from "../../assets/playStore.png";
import appStoreLogo from "../../assets/appStore.png";
import mockupPhone from "../../assets/hero.png";
import { Link } from 'react-router';


const Banner = () => {
    return (
        <div >
            <section className="w-full bg-white pt-16 px-6 lg:px-8 flex flex-col items-center text-center">
      
      <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
        We Build <br />
        <span className="bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] bg-clip-text text-transparent">
          Productive
        </span>{" "}
         Apps
      </h1>

    
      <p className="mt-4 text-gray-500 max-w-2xl md:text-[16px]">
        At <span className="font-semibold">HERO.IO</span>, we craft innovative apps designed to make
        everyday life simpler, smarter, and more exciting. Our goal is to turn your
        ideas into digital experiences that truly make an impact.
      </p>

      
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button className="btn bg-white border border-gray-300 hover:border-gray-400 flex items-center gap-2 shadow-sm">
          <Link to = "https://play.google.com/store/games?hl=en" target='_blank' className='flex items-center gap-2'>
          <img src={playStoreLogo} alt="Google Play" className="w-5 h-5" />
          <span className="font-medium text-gray-700">Google Play</span>
          </Link>
        </button>

        <button className="btn bg-white border border-gray-300 hover:border-gray-400 flex items-center gap-2 shadow-sm">
          <Link to = "https://www.apple.com/app-store/" target='_blank' className='flex items-center gap-2 '>
           <img src={appStoreLogo} alt="App Store" className="w-8 h-5" />
          <span className="font-medium text-gray-700">App Store</span>
          </Link>
         
        </button>
      </div>

        <div className="mt-12 max-w-sm md:max-w-lg lg:max-w-2xl relative">
        <img
          src={mockupPhone}
          alt="App Mockup"
          className="w-full h-auto drop-shadow-2xl"
        />
        </div>

 
    </section> 
      <section className="w-full bg-gradient-to-r from-[#7646e5] to-[#7C3AED] text-white py-16 px-6 lg:px-8 text-center">
      
      <h2 className="text-2xl md:text-3xl font-semibold mb-10">
        Trusted By Millions, Built For You
      </h2>

      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl mx-auto">
       
        <div className='space-y-2'>
          <p className="opacity-90 text-sm mt-1">Total Downloads</p>
          <p className="text-4xl font-bold">29.6M</p>
          <p className="text-xs opacity-70 mt-1">
            21% More Than Last Month
          </p>
        </div>

        
        <div className='space-y-2'>
          <p className="opacity-90 text-sm mt-1">Total Reviews</p>
          <p className="text-4xl font-bold">906K</p>
          <p className="text-xs opacity-70 mt-1">
            46% More Than Last Month
          </p>
        </div>

        
        <div className='space-y-2'>
          <p className="opacity-90 text-sm mt-1">Active Apps</p>
          <p className="text-4xl font-bold">132+</p>   
          <p className="text-xs opacity-70 mt-1">
            31 More Will Launch
          </p>
        </div>
      </div>
    </section>
        </div>
    );
};

export default Banner;