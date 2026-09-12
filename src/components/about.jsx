function About() {
  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-16 py-28">

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          About Blaze
        </h1>

        <p className="text-gray-400 text-lg leading-relaxed mb-12">
          Blaze is a movie and TV series discovery and streaming-style
          web application created as a personal development project.
          It was built to explore modern web development concepts such
          as React, API integration, routing, responsive UI design,
          and dynamic content.
        </p>


        {/* Project */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            About the Project
          </h2>

          <p className="text-gray-400 leading-relaxed">
            The project uses publicly available movie and television
            metadata to create a modern browsing experience. Users can
            explore movies and TV series, view information about them,
            and navigate through different sections of the application.
          </p>
        </section>


        {/* Purpose */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            Purpose
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Blaze was created strictly for educational and portfolio
            purposes. The primary goal is to learn and demonstrate
            frontend development, API consumption, component-based
            architecture, routing, and user interface development.
          </p>
        </section>


        {/* Disclaimer */}
        <section className="mb-12 border border-white/10 rounded-2xl p-6 bg-white/5">
          <h2 className="text-2xl font-semibold mb-4">
            Disclaimer
          </h2>

          <p className="text-gray-400 leading-relaxed mb-4">
            Blaze is a personal software project and is not intended
            for commercial use or public distribution.
          </p>

          <p className="text-gray-400 leading-relaxed mb-4">
            This project does not claim ownership of movies, television
            shows, artwork, trademarks, or other third-party content
            displayed through external services or APIs.
          </p>

          <p className="text-gray-400 leading-relaxed">
            The project is intended solely as a demonstration of
            software development skills. It is not intended to
            facilitate copyright infringement, unauthorized
            redistribution, or misuse of third-party content or
            services.
          </p>
        </section>


        {/* TMDB */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            Data & Attribution
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Movie and TV metadata is provided through The Movie Database
            (TMDB) API. Blaze is not endorsed or certified by TMDB.
          </p>

          <p className="text-gray-500 text-sm mt-4">
            This product uses the TMDB API but is not endorsed or
            certified by TMDB.
          </p>
        </section>


        {/* Developer */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Built With
          </h2>

          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 rounded-full bg-white/10 text-gray-300">
              React
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10 text-gray-300">
              JavaScript
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10 text-gray-300">
              Tailwind CSS
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10 text-gray-300">
              React Router
            </span>

            <span className="px-4 py-2 rounded-full bg-white/10 text-gray-300">
              TMDB API
            </span>
          </div>
        </section>

      </div>
    </div>
  );
}

export default About;
