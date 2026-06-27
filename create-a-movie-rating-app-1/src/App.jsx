import { ALL_MOVIES } from "./data/movies";
import { StarIcon } from "@heroicons/react/24/solid";

/*
 This is an Icon that you can use to represent the stars if you like.
 Otherwise, you could use a simple ⭐️ emoji, or * character.
*/
// import { StarIcon } from "@heroicons/react/24/solid";

export default function App() {
  const movies = ALL_MOVIES.items;
  const moviesList = movies.map((favMovies) => (
    <li key={favMovies.id} className="movie-item">
      <img
        className="movie-item-image-wrapper"
        src={favMovies.image}
        alt={favMovies.name}
      />
      <div className="movie-item-content-wrapper">
        <div className="movie-item-title-wrapper ">
          <h2 className="movie-item-title">{favMovies.name}</h2>
        </div>
        <div className="movie-item-genres-wrapper">
          {favMovies.genres.map((genreList) => (
            <span className="movie-item-genre-tag">{genreList}</span>
          ))}
        </div>
        <div className="movie-item-description-wrapper">
          <p className="movie-item-description">{favMovies.description}</p>
        </div>
        <div className="movie-item-rating-wrapper">
          <span className="movie-item-rating-text">
            Rating : {favMovies.rating}/5
          </span>
          <div className="movie-item-star-icon-wrapper"></div>
        </div>
      </div>
    </li>
  ));
  return (
    <div className="app">
      <ul className="movie-list">{moviesList}</ul>
    </div>
  );
}
