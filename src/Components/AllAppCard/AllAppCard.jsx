import React from 'react';
import { PiDownloadSimpleBold } from "react-icons/pi";
import { MdOutlineStar } from "react-icons/md";
import { Link } from 'react-router';
import AppADetails from '../../Pages/AppADetails/AppADetails';

const AllAppCard = ({allApp}) => {
  
    console.log(allApp);
    const {title, ratingAvg, image, downloads, id} = allApp;
   
    return (
        <div>
             <Link to = {`/apps/${id}`}>
             <div>
                         <div className="card md:max-w-[22.5rem] bg-base-100 shadow-sm md:mx-auto ">
               <figure>
                 <img className='shadow-md p-4 mt-4 rounded-lg max-w-[17rem] md:w-[20rem]  bg-[#d2d2d23b]'
                   src={image}
                   alt="App Logo" />
               </figure>
               <div className="card-body">
                 <h2 className=" text-4xl text-center">{title}</h2>
                 <div className='flex justify-between mt-4 items-center'>
                     <button className='btn text-green-500'><span><PiDownloadSimpleBold /></span>{downloads}</button>
                     <button className='btn text-orange-500'><span><MdOutlineStar /></span> {ratingAvg}</button>
                 </div>
                 
               
               </div>
             </div>
                     </div>
             </Link>
            
        </div>
    );
};

export default AllAppCard;
