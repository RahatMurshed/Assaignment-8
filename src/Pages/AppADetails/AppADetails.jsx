import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import AppDetailsDesign from '../../Components/AppDetailsDesign/AppDetailsDesign';

import AppNotFound from '../../Components/AppNotFound/AppNotFound';


const AppADetails = () => {
    
    
   const data = useLoaderData();
    console.log(data);
    const {id} = useParams();
    
    const details =  data.filter(apps => apps.id == id )
    console.log(details);
    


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