import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const API_KEY = "af6825a2cd49df6046cb9a29c76f4ede";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleViewDescription = (movie) => {
    navigate(`/movie/${movie.id}`, { state: { movie } });
  };

  return (
    <>
      <Header />
      <div className="home-container">
        <div className="movies-grid">
          {loading ? (
            <p className="loading-text">Loading movies...</p>
          ) : (
            movies.map((movie) => (
              <div
                key={movie.id}
                className="movie-card"
                onMouseEnter={() => setHoveredId(movie.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div
                  className="movie-image-container"
                  onClick={() => handleViewDescription(movie)}
                >
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="movie-image"
                  />
                  <div
                    className={`movie-overlay ${
                      hoveredId === movie.id ? "visible" : ""
                    }`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDescription(movie);
                      }}
                      className="view-button"
                    >
                      View Details
                    </button>
                  </div>
                </div>
                <div className="movie-info">
                  <h4 className="movie-title">{movie.title}</h4>
                  <div className="rating-container">
                    <span className="movie-rating">
                      ⭐ {movie.vote_average.toFixed(1)}/10
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Home;
