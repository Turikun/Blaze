// import bannerImg from '../assets/banner.png';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { herobanner } from '../api/api';

function Herobanner() {

  const [bannerdata, setbannerdata] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();


  useEffect(() => {
    herobanner().then(data => {
      setbannerdata(data) });
  }, []);

  useEffect(() => {
    if(bannerdata.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        return (prevIndex + 1) % bannerdata.length;
      })
    }, 8000);

    return () => {clearInterval(interval);
    };
  }, [bannerdata]);

  if (bannerdata.length === 0) {
    return null;
  }

  const movie = bannerdata[currentIndex];

  return (
    <div className="w-full h-[80vh] md:h-[75vh] overflow-hidden text-black relative">
      <img
        key={movie.id}
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title || movie.name}
        className="w-full h-full object-cover object-center animate-[fadeIn_1s_ease-in-out]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black"></div>
      <div className="absolute left-14 bottom-10 text-white max-w-2xl ml-10 animate-[fadeIn_0.8s_ease-in-out]">
        <h1 className="text-6xl font-bold uppercase">{movie.title || movie.name}</h1>
        <div className="flex items-center gap-3 mt-3 text-gray-300">
          <span className="text-red-500">★ {movie.vote_average?.toFixed(1)}</span>
          <span>•</span>
          <span>{(movie.release_date || movie.first_air_date)?.split('-')[0]}</span>
          <span>•</span>
          <span>{movie.media_type === "tv" ? "TV Series" : "Movie"}</span>
          </div>
          <p className=" text-gray-300 text-sm font-semibold">
            {movie.overview ? movie.overview.length > 200 ? movie.overview.slice(0, 200) + "..." : movie.overview : "No overview available."}
          </p>
          <p className="mt-4 text-gray-300 text-lg">
          </p>
          <div className="flex gap-4 mt-6">

            <button onClick={() => navigate(`/${movie.media_type}/${movie.id}`)} className="bg-white text-black px-10 rounded-full font-semibold hover:bg-gray-200 transition">
               Play
            </button>

            <button onClick={() => window.open(`https://www.themoviedb.org/${movie.media_type}/${movie.id}`, '_blank')} className="bg-white/10 border border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition">
              ⓘ See More
            </button>

          </div>
        </div>
      </div>
  );
}

export default Herobanner;
