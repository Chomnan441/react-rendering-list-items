import "./MovieCard.css";

function MovieCard({ movie }) {
  const { title, year, runtime, image, genres, imdbRating, imdbVotes } = movie;

  return (
    <article className="movie-card">
      <img
        className="movie-card__image"
        src={image}
        alt={`${title} poster`}
      />
      <div className="movie-card__details">
        <p>
          <span className="movie-card__label">Title:</span> {title}
        </p>
        <p>
          <span className="movie-card__label">Year:</span> {year}
        </p>
        <p>
          <span className="movie-card__label">Runtime:</span> {runtime}
        </p>
        <p className="movie-card__genres">
          <span className="movie-card__label">Genres:</span>
          {genres.map((genre) => (
            <span key={genre} className="movie-card__genre-tag">
              {genre}
            </span>
          ))}
        </p>
        <p>
          <span className="movie-card__label">IMDB Ratings:</span> {imdbRating}
        </p>
        <p>
          <span className="movie-card__label">IMDB Votes:</span> {imdbVotes}
        </p>
      </div>
    </article>
  );
}

export default MovieCard;
