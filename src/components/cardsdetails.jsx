import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getmoviedetails, getseriesdetails } from "../api/api";

function CardsDetails() {
  const { type, id } = useParams();
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = type === "movie" ? getmoviedetails : getseriesdetails;
    fetchDetails(id).then((data) => {
      setDetails(data);
    });
  }, [type, id]);

  const releaseYear = (
    details?.release_date ||
    details?.first_air_date ||
    ""
  ).split("-")[0];

  const runtimeOrSeasons =
    type === "movie"
      ? details?.runtime
        ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
        : null
      : details?.number_of_seasons
      ? `${details.number_of_seasons} Season${details.number_of_seasons > 1 ? "s" : ""}`
      : null;

  return (
    <div className="bg-black min-h-screen text-white pt-10">
      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold mb-3">
          {details?.title || details?.name}
        </h1>

        {/* Essential Meta (Year, Rating, Runtime/Seasons, Status) */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-400 mb-4">
          {releaseYear && <span>{releaseYear}</span>}
          {details?.vote_average > 0 && (
            <>
              <span>•</span>
              <span className="text-yellow-400 font-medium">
                ★ {details.vote_average.toFixed(1)}
              </span>
            </>
          )}
          {runtimeOrSeasons && (
            <>
              <span>•</span>
              <span>{runtimeOrSeasons}</span>
            </>
          )}
          {details?.status && (
            <>
              <span>•</span>
              <span>{details.status}</span>
            </>
          )}
          {details?.original_language && (
            <>
              <span>•</span>
              <span className="uppercase">{details.original_language}</span>
            </>
          )}
        </div>

        {/* Video Player */}
        <div className="w-full aspect-video rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800">
          <iframe
            src={
              type === "movie" ? `https://watch.embed-api.stream/embed/movie/${id}?color=e50914&autoplay=true&nextEpisode=true&episodeSelector=true`
              : `https://watch.embed-api.stream/embed/tv/${id}/1/1?color=e50914&autoplay=true&nextEpisode=true&episodeSelector=true`}
            className="w-full h-full"
            frameBorder="0"
            allowFullScreen
            title="Video Player"
          />
        </div>

        {/* Genres */}
        {details?.genres?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {details.genres.map((g) => (
              <span
                key={g.id}
                className="text-xs text-neutral-300 bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded"
              >
                {g.name}
              </span>
            ))}
          </div>
        )}

        {/* Overview */}
        {details?.overview && (
          <div className="mt-5">
            <h2 className="text-base font-semibold text-neutral-200 mb-1.5">Overview</h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              {details.overview}
            </p>
          </div>
        )}

        {/* Secondary Info Grid */}
        <div className="mt-6 pt-6 border-t border-neutral-900 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-neutral-400">
          {details?.first_air_date || details?.release_date ? (
            <div>
              <span className="text-neutral-500 block">Release Date</span>
              <span className="text-neutral-300">{details.release_date || details.first_air_date}</span>
            </div>
          ) : null}

          {type === "tv" && details?.number_of_episodes ? (
            <div>
              <span className="text-neutral-500 block">Total Episodes</span>
              <span className="text-neutral-300">{details.number_of_episodes}</span>
            </div>
          ) : null}

          {details?.production_countries?.length > 0 && (
            <div>
              <span className="text-neutral-500 block">Country</span>
              <span className="text-neutral-300">
                {details.production_countries.map((c) => c.name).join(", ")}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CardsDetails;
