import bannerImg from '../assets/banner.png';
import { useState, useEffect } from 'react';
import {herobanner} from '../api/api';

function Herobanner() {

  const [bannerdata, setbannerdata] = useState([]);

  

  useEffect(() =>{
    herobanner().then(data => { setbannerdata(data)});
  }, []);

  return (
    <div className="w-full h-[60vh] md:h-[75vh] overflow-hidden text-black">
      <img
        src={bannerImg}
        alt="Hero Banner"
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

export default Herobanner;
