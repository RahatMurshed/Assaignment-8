import React from 'react';
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';


const RatingChart = ({ratings}) => {

    
    return (
        <div className='ml-15 mt-10'>
           <BarChart width={1000} height={500} data={ratings} >
            
            <XAxis dataKey="name"></XAxis>
             <YAxis ></YAxis>

                <Bar dataKey="count" stroke='green' barSize={50} fill='green'>
            </Bar>
             
             <Tooltip></Tooltip>
             <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
             
           </BarChart>
        </div>
    );
};

export default RatingChart;