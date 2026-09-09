import {useEffect, useState} from "react";
import { useParams} from "react-router-dom";
import {getmoviedetails, getseriesdetails} from '../api/api';


function CardsDetails() {
  const {type, id } = useParams();
  const [details, setdetails] = useState(null);

  useEffect(() =>{
    if(type === 'movie'){
      getmoviesdetails(id).then(data => {
        setdetails(data);
        console.log(data);
      });
    }
    else{
      getseriesdetails(id).then(data => {
        setdetails(data);
        console.log(data);
      });
    }
  }, [type, id]);

  return (
    <div className="text-white">
      <h1>Movie Details Page</h1>
    </div>
  );
}

export default CardsDetails;
