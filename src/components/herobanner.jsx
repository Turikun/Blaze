import bannerImg from '../assets/banner.png';
import { useState, useEffect } from 'react';
import { herobanner } from '../api/api';

function Herobanner() {

  const [bannerdata, setbannerdata] = useState([]);



  useEffect(() => {
    herobanner().then(data => { setbannerdata(data) });
  }, []);

  return (
    <div className="w-full h-[60vh] md:h-[75vh] overflow-hidden text-black relative">
      <img
        src={bannerImg}
        alt="Hero Banner"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black"></div>
      <div className="absolute left-16 bottom-20 text-white max-w-2xl ml-10">
        <h1 className="text-5xl font-bold">Breaking Bad</h1>
        <div className="flex items-center gap-3 mt-4 text-gray-300">
          <span className="text-red-500">★ 5.2</span>
          <span>•</span>
          <span>2026</span>
          <span>•</span>
          <span>Comedy</span>
          <span>•</span>
          <span>Drama</span>
          </div>
          <p className="mt-4 text-gray-300 text-lg">
            Five years after ASK Agency closed, debut director reunites
            with her old team for better or worse.
          </p>
          <div className="flex gap-4 mt-6">

            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
               Play
            </button>

            <button className="bg-white/10 border border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition">
              ⓘ See More
            </button>

          </div>
        </div>
      </div>
  );
}

export default Herobanner;
