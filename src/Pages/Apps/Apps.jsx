

import { useEffect, useState } from 'react';
import AllAppCard from '../../Components/allAppCard/allAppCard';

import { Link } from 'react-router';
import AppADetails from '../AppADetails/AppADetails';



const Apps = () => {
    const [allApps, setAllApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
 
    

    useEffect(() => {
        const fetchApps = async () => {
            setLoading(true);
            await new Promise(res => setTimeout(res, 500));
            const res = await fetch('/appData2.json');
            const data = await res.json();
            setAllApps(data);
            setLoading(false);
        };
        fetchApps();
    }, []);


    const filteredApps = allApps.filter((app) =>
        app.title.toLowerCase().includes(search.toLowerCase())
    );
    console.log(filteredApps);


    return (
         <div className='max-w-[93.75rem] mx-auto '>
            <div className='text-center my-12 '>
                <h1 className='font-bold text-5xl mb-2'>Our All Applications</h1>
                <p className='font-semibold text-lg'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>
            <div className='flex flex-col md:flex-row justify-between items-center text-2xl font-semibold px-4 lg:px-0'>
                <h3>({allApps.length}) Apps Found</h3>
                <label onChange={(e) => setSearch(e.target.value)} className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" required placeholder="Search" />
                </label>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-6 mt-8 px-4 max-w-[93.75rem] mx-auto mb-10'>


                
 {filteredApps.map((allApp) => <AllAppCard key={allApp.id} allApp={allApp} />)}
                 
  {loading ? (
                    <div className="text-center col-span-4 py-10 text-purple-600  font-bold"><span className="loading loading-ring loading-xl"></span></div>
                ) : <div className={search ? 'hidden' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 col-span-4'}>
                    {(allApps.map(allApp => <AllAppCard key={allApp.id} allApp={allApp}></AllAppCard>))}
                   
                </div>
                }
               

                

            </div>
            {allApps.length > 0 && filteredApps.length === 0 && (
                    <div className="text-center text-purple-500 text-5xl font-medium mb-70 mt-40">
                       <h1> No apps found for "{search}"</h1>
                       
                        <button onClick={ ()=> {setSearch("")}  } className="btn border-none text-white bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 mt-6">Show all apps</button>
                        
                    </div>)}
        </div>
    )
       
    
};


export default Apps;