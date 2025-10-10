import React from 'react';
import { Link } from 'react-router';
import errorImg from "../../assets/error-icon-7.png"

const AppNotFound = () => {
    return (
        <div className='block text-center mt-20 space-y-5'>
            <img className='w-40 mx-auto' src={errorImg} alt="" />
            <h1 className='font-bold text-5xl text-center'>App Is Not Found</h1>
            <p className='text-lg'>The app you are looking for does not exist or has been removed</p>
            <Link to = "/">
            <button className='btn '>Back to Home</button>
            </Link>
        </div>
    );
};

export default AppNotFound;