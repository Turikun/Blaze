import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { search } from "../api/api";

function Navbar() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (query.trim() === "") {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      const data = await search(query);
      setSearchResults(data);
    }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  const handlesearch = (e) => {
    setQuery(e.target.value);
  };

  return (
    <nav className="flex h-16 justify-between items-center bg-black px-8 md:px-16 border-b border-neutral-900 text-white">
      <NavLink to="/" className="text-3xl font-extrabold tracking-tight ml-10 hover:text-red-500 transition-colors duration-200">
        Blaze
      </NavLink>

      <div className="flex items-center space-x-8">
        <div className="relative">
          <div className="relative flex items-center">

            <input
              value={query}
              onChange={handlesearch}
              placeholder="Search movies, series..."
              className="w-52 sm:w-64 pl-10 pr-8 py-1.5 text-md bg-neutral-900 text-neutral-100 placeholder:text-neutral-500 rounded-full border border-neutral-800 focus:border-neutral-600 focus:bg-neutral-800/80 focus:w-72 outline-none transition-all duration-200"
              type="text"
            />

            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 text-neutral-400 hover:text-white text-xs font-semibold"
              >
                ✕
              </button>
            )}
          </div>

          {query.trim() !== "" && (
            <div className="absolute top-11 right-0 sm:left-0 w-80 bg-neutral-950/95 backdrop-blur-md rounded-xl shadow-2xl border border-neutral-800/80 overflow-hidden z-50">
              {searchResults.length === 0 ? (
                <div className="p-4 text-xs text-neutral-400 text-center">
                  No results found for "{query}"
                </div>
              ) : (
                <div className="divide-y divide-neutral-900">
                  {searchResults
                    .filter(
                      (movie) =>
                        movie.media_type === "movie" ||
                        movie.media_type === "tv"
                    )
                    .slice(0, 5)
                    .map((movie) => (
                      <NavLink
                        key={`${movie.media_type}-${movie.id}`}
                        to={`/${movie.media_type}/${movie.id}`}
                        onClick={() => {
                          setQuery("");
                          setSearchResults([]);
                        }}
                        className="flex items-center gap-3 p-2.5 hover:bg-neutral-900/80 transition-colors duration-150"
                      >
                        <img
                          src={
                            movie.poster_path
                              ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                              : "/path/to/default-poster.jpg"
                          }
                          alt={movie.title || movie.name}
                          className="w-9 h-12 object-cover rounded bg-neutral-900 flex-shrink-0"
                        />

                        <div className="min-w-0">
                          <p className="text-xs font-medium truncate text-neutral-200 hover:text-white">
                            {movie.title || movie.name}
                          </p>

                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] uppercase font-medium px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800">
                              {movie.media_type === "movie" ? "Movie" : "TV"}
                            </span>
                            <span className="text-[11px] text-neutral-500">
                              {(
                                movie.release_date ||
                                movie.first_air_date ||
                                ""
                              ).split("-")[0]}
                            </span>
                          </div>
                        </div>
                      </NavLink>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>

        <ul className="flex space-x-6 text-sm font-medium text-neutral-400">
          <li>
            <NavLink to="/" className="hover:text-red-500 transition-colors duration-200">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="hover:text-red-500 transition-colors duration-200">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="hover:text-red-500 transition-colors duration-200">
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
