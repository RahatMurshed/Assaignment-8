import React from 'react';
import NavBar from '../Components/NavBar/NavBar';
import { Outlet } from 'react-router';
import Home from '../Pages/Home/Home';
import Footer from '../Components/Footer/Footer';
import Apps from '../Pages/Apps/Apps';


const Root = () => {
    return (
        <div className='bg-[#d2d2d234]'>
            <NavBar></NavBar>
            <Outlet>
                <Home></Home>
                <Apps></Apps>
            </Outlet>
            <Footer></Footer>
            
        </div>
    );
};

export default Root;