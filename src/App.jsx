import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {movies.map((movie) => {
          const movieId = `${movie.title}-${movie.year}`;

          return (
            <article key={movieId} className="movie-card">
              <img
                key={`${movie.title}-poster`}
                src={movie.image}
                alt={movie.title}
                className="movie-poster"
              />

              <div className="movie-detail">
                <h2 key={`${movie.title}-title`}>Title:{movie.title}</h2>
                <p>Year: {movie.year}</p>
                <p>Runtime: {movie.runtime}</p>
                <p className="sr-only">Director: {movie.director}</p>

                <div className="movie-genres">
                  <span className="movie-label">Genres:</span>
                  <div className="genre-list">
                    {movie.genres.map((genre) => {
                      const genreId = `${movie.title}-${genre}`;

                      return (
                        <span key={genreId} className="genre-tag">
                          {genre}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <p>IMDB Ratings: {movie.imdbRating}</p>
                <p>IMDB Votes: {movie.imdbVotes}</p>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default App;
