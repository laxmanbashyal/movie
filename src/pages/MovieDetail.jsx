import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";

function MovieDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const movie = location.state?.movie;

  if (!movie) {
    return (
      <>
        <Header />
        <div style={styles.container}>
          <div style={styles.notFoundContainer}>
            <h2>Movie not found</h2>
            <button onClick={() => navigate("/")} style={styles.backButton}>
              ← Back to Movies
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div style={styles.container}>
        <button onClick={() => navigate("/")} style={styles.backButton}>
          ← Back to Movies
        </button>

        <div style={styles.detailContainer}>
          <div style={styles.posterSection}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              style={styles.poster}
            />
          </div>

          <div style={styles.contentSection}>
            <h1 style={styles.title}>{movie.title}</h1>

            <div style={styles.metaInfo}>
              <div style={styles.metaItem}>
                <label style={styles.metaLabel}>Rating</label>
                <p style={styles.metaValue}>
                  ⭐ {movie.vote_average.toFixed(1)}/10
                </p>
              </div>

              <div style={styles.metaItem}>
                <label style={styles.metaLabel}>Release Date</label>
                <p style={styles.metaValue}>
                  {new Date(movie.release_date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              <div style={styles.metaItem}>
                <label style={styles.metaLabel}>Popularity</label>
                <p style={styles.metaValue}>{movie.popularity.toFixed(0)}</p>
              </div>
            </div>

            <div style={styles.descriptionSection}>
              <h3 style={styles.descriptionTitle}>Overview</h3>
              <p style={styles.descriptionText}>{movie.overview}</p>
            </div>

            {movie.genres && (
              <div style={styles.genresSection}>
                <h3 style={styles.descriptionTitle}>Genres</h3>
                <div style={styles.genresList}>
                  {movie.genres.map((genre) => (
                    <span key={genre.id} style={styles.genreTag}>
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 20px",
  },
  backButton: {
    marginBottom: "30px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "10px 24px",
    fontSize: "14px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
  },
  detailContainer: {
    background: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
    display: "grid",
    gridTemplateColumns: "300px 1fr",
    gap: "40px",
    padding: "40px",
  },
  posterSection: {
    display: "flex",
    justifyContent: "center",
  },
  poster: {
    width: "100%",
    maxWidth: "300px",
    borderRadius: "12px",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
  },
  contentSection: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#1a202c",
  },
  metaInfo: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "30px",
    paddingBottom: "30px",
    borderBottom: "1px solid #e2e8f0",
  },
  metaItem: {
    background: "#f7fafc",
    padding: "16px",
    borderRadius: "8px",
  },
  metaLabel: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#667eea",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    display: "block",
    marginBottom: "8px",
  },
  metaValue: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1a202c",
    margin: "0",
  },
  descriptionSection: {
    marginBottom: "30px",
  },
  descriptionTitle: {
    fontSize: "20px",
    marginBottom: "12px",
    color: "#1a202c",
  },
  descriptionText: {
    fontSize: "16px",
    lineHeight: "1.8",
    color: "#4a5568",
    margin: "0",
  },
  genresSection: {
    marginTop: "30px",
  },
  genresList: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  genreTag: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "600",
  },
  notFoundContainer: {
    background: "white",
    borderRadius: "12px",
    padding: "40px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
  },
};

export default MovieDetail;
