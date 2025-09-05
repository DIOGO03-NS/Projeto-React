import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'; // Imagem placeholder

  return (
    <div className="movie-card">
      <img src={posterUrl} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</p>
        <Link to={`/movie/${movie.id}`} className="btn-details">Ver Detalhes</Link>
      </div>
    </div>
  );
};

export default MovieCard;