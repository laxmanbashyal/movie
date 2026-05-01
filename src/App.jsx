import { useState } from "react";

import React, { useEffect } from "react";
import Discription from "./Discription";

const API_KEY = "af6825a2cd49df6046cb9a29c76f4ede";

function Home() {
  const [movies, setMovies] = useState([]);
  const [dis, setDis] = useState("");

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovies(data.results))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Popular Movies</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {movies.map((movie) => (
          <div key={movie.id} style={{ width: "200px", margin: "10px" }}>
            {/* <img
              src={`eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZjY4MjVhMmNkNDlkZjYwNDZjYjlhMjljNzZmNGVkZSIsIm5iZiI6MTc3NzYxODE2Ny41MzUsInN1YiI6IjY5ZjQ0Y2Y3NDZiNDE4MTMzZWZiZDdkNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Xz6R_-8JlJBPEIzo2zfOR4nF5AVeK_PcF25a0hSNiu8`}
              alt={movie.title}
              width="100%"
            /> */}{" "}
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              width="100%"
            />
            <h4>{movie.title}</h4>
            <button
              onClick={() => {
                console.log(`Overview: ${movie.overview}`);
                setDis(movie.overview);
              }}
            >
              discription
            </button>
          </div>
        ))}
      </div>

      {dis && <Discription value={dis} />}
    </div>
  );
}

export default Home;
