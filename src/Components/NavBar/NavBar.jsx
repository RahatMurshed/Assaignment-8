import React from 'react';
import logo from "../../assets/logo.png"
import { Link, NavLink } from 'react-router';
import "../../App.css"
import { FaGithub } from "react-icons/fa";

const NavBar = () => {
    return (
        <div className='mb-4 '>
          <div className="navbar bg-white shadow-sm">
      
      <div className="navbar-start">
        
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>

          
          <ul
            tabIndex={0}
            className="menu  menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-white rounded-box w-52"
          >
            <NavLink to = "/" >
                <li><a className='text-lg'>Home</a></li>
            </NavLink>
            <NavLink to = "/apps" >
            <li><a className='text-lg'>Apps</a></li>
            </NavLink>
            <NavLink to = "/">
                <li><a className='text-lg'>Installation</a></li>
            </NavLink>
          </ul>
        </div>

        <Link to = "/">
        <a  className="btn btn-ghost normal-case text-xl font-semibold">
            <img className='w-8' src={logo} alt="" />
          <span className="text-[#4F46E5]">HERO.</span>
          <span className="text-[#8B5CF6]">IO</span>
        </a>
        </Link>
        
      </div>

      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-gray-700 font-medium">
          <NavLink to = "/"  >
            <li><a className="hover:text-[#7C3AED] text-lg">Home</a></li>
          </NavLink>
          <NavLink to = "/apps" >
             <li><a className="hover:text-[#7C3AED] text-lg">Apps</a></li>
          </NavLink>
          <NavLink to ="/installation">
            <li><a className="hover:text-[#7C3AED] text-lg">Installation</a></li>
          </NavLink>
         
          
        </ul>
      </div>

      
      <div className="navbar-end">
        <Link to = "https://github.com/RahatMurshed" target='_blank'>
         <a className="btn border-none text-white bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90">
          <span><FaGithub /></span>
          Contribute
        </a>
        </Link>
       
      </div>
    </div>
    
        </div>
    );
};

export default NavBar;