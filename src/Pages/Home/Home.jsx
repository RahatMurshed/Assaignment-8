import React, { Suspense } from 'react';
import Banner from '../../Components/Banner/Banner';
import TrendingApps from '../../Components/TrendingApps/TrendingApps';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    console.log(data);
    return (
        <div>
            <Banner></Banner>
            <Suspense fallback = {<span className="loading loading-ring loading-xl"></span>}>
                <TrendingApps data = {data}></TrendingApps>
            </Suspense>
        </div>
    );
};

export default Home;