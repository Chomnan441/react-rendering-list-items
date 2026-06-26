import MovieCard from "./MovieCard";
import "./MovieList.css";

function MovieList({ movies }) {
  return (
    <section className="movie-list">
      <header>
        <h1 className="movie-list__title">Movie List Section</h1>
      </header>
      <ul className="movie-list__items">
        {movies.map((movie) => (
          <li key={movie.title}>
            <MovieCard movie={movie} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MovieList;
