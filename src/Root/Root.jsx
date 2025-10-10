import React, { Suspense } from 'react';
import NavBar from '../Components/NavBar/NavBar';
import { Outlet } from 'react-router';
import Home from '../Pages/Home/Home';
import Footer from '../Components/Footer/Footer';
import Apps from '../Pages/Apps/Apps';
 import { ToastContainer } from 'react-toastify';

const Root = () => {
    
    return (
        <div className='bg-[#d2d2d234] '>
            <NavBar></NavBar>
          
            
              <div className='min-h-[70vh]'>
                  <Outlet></Outlet>
              </div>
            
           
           
            <Footer></Footer>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default Root;