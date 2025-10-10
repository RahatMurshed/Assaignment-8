import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import AppDetailsDesign from '../../Components/AppDetailsDesign/AppDetailsDesign';


const AppADetails = () => {
    
    
   const data = useLoaderData();
    console.log(data);
    const {id} = useParams();
    console.log(id);
    const details =  data.filter(apps => apps.id == id )

    return (
    <div>
        {
          details.map(app => <AppDetailsDesign
            key={app.id}
            app={app}
          ></AppDetailsDesign>)
           
        }
    </div>  
    );
};

export default AppADetails;