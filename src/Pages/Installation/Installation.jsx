
import { useLocation } from 'react-router';

const Installation = () => {
    const location = useLocation();
    const installedData = location.state;
    console.log(installedData)
   
    return (
        <div>
            <h1>
                {installedData.title}
            </h1>
        </div>
    );
};

export default Installation;