import React from 'react';
import errorImg from "../../assets/error-404.png"
import { useNavigate } from 'react-router';
const ErrorPage = () => {
    const nevigate = useNavigate();
    return (
        <div className='flex flex-col justify-center items-center space-y-5 mt-30'>
            <img src={errorImg} alt="" />
            <h1 className='font-bold text-5xl'>Oops, page not found!</h1>
            <p>The page you are looking for is not available.</p>
            <button onClick={()=>{nevigate(-1)}} className="btn border-none text-white bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90">Go Back!</button>
        </div>
    );
};

export default ErrorPage;