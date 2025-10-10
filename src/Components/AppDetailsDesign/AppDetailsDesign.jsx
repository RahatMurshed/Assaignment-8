import React, { useState } from 'react';
import { FaDownload } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { MdRateReview } from "react-icons/md";
import RatingChart from '../RatingChart/RatingChart';
import { toast } from 'react-toastify';
import Installation from '../../Pages/Installation/Installation';
import { useNavigate } from 'react-router';




const AppDetailsDesign = ({ app }) => {
  const navigate = useNavigate();
  const { title, ratingAvg, image, downloads,description, reviews, size, companyName, ratings } = app;
  console.log(app);
  const [install, setInstall] = useState(false)
  const [isDisabled, setIsDisabled] = useState(false);
  const [installedApp, setInstalledApp] = useState([]);


  const handleInstallBtn = ()=>{
    setInstall(true);
    setIsDisabled(true);
    setInstalledApp([...installedApp,app])
     toast(`${title} is installed successfully`);
    
  };

  navigate("/installation",{state: installedApp});

  
  return (
    <div className='max-w-[93.75rem]  mx-auto my-12 p-4'>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-20">
        <div >

          <img
            src={image}
            alt={title}
            className="w-28 h-28 md:w-70 md:h-70 object-contain rounded-lg  shadow-sm"
          />

        </div>
        <div className='space-y-4'>
          <div className='space-y-2'>
          <h1 className='font-bold text-6xl'>{title}</h1>
          <h2 className='font-medium mt-4 text-2xl'>Developed by <span className='text-purple-500'>{companyName}</span></h2>

        </div>
        <div className='flex gap-4 space-x-40'>
          <div className='block space-y-2 mt-5 '>
            <span className='text-green-500 text-4xl flex '><FaDownload /></span>
            <h3 className='mt-2 text-lg font-medium'>Downloads</h3>
            <h1 className='font-bold text-4xl'>{downloads}</h1>
          </div>
          <div className='block mt-5  space-y-2'>
            <span className='text-orange-500 text-4xl flex '><FaStar /></span>
            <h3 className='mt-2 text-lg font-medium'>Average Ratings</h3>
            <h1 className='font-bold text-4xl'>{ratingAvg}</h1>
          </div>
          <div className='block  mt-5  space-y-2 '>
            <span className='text-purple-500 text-4xl flex '><MdRateReview /></span>
            <h3 className='mt-2 text-lg font-medium'>Total Reviews</h3>
            <h1 className='font-bold text-4xl '>{reviews}</h1>
          </div>

        </div>
        <button disabled = {isDisabled} onClick={()=>{handleInstallBtn()}} className='mt-6 btn bg-[#00D390] text-white text-lg rounded-lg'>{install? 'Installed':`Install Now (${size} MB)`}</button>
      </div>
        </div>

        <div>
          <h1>Ratings</h1>
          <div>
            <RatingChart ratings={ratings}></RatingChart>
          </div>
        </div>

        <div>
          <h1 className='font-semibold text-4xl mb-5'>Description</h1>
          <p className='text-xl font-600 text-gray-600'>{description}</p>
        </div>

      
    </div>
  );
};

export default AppDetailsDesign;