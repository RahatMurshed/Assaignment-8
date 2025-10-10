import React from 'react';
import AppCard from '../AppCard/AppCard';
import { Link } from 'react-router';

const TrendingApps = ({data}) => {
    return (
        <div className='text-center my-12'>
            <h1 className='font-bold text-4xl mb-2'>Trending Apps</h1>
            <p className='text-[18px] text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>

            <div className='grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-6 mt-8 px-4  lg:max-w-[93.75rem] mx-auto'>

          {
            data.map(app => <AppCard key={app.id} app = {app}></AppCard>)
          }
                
            </div>
            <Link to = "/apps">
            <button className="btn border-none text-white bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 mt-10 py-5 px-15">Show All</button>
            </Link>
            
        </div>
    );
};

export default TrendingApps;