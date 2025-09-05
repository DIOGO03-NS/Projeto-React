import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import useFavorites from '../hooks/useFavorites'; // 1. IMPORTAÇÃO

const DetailPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 2. UTILIZAÇÃO DO HOOK
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const fetchMovieDetails = async () => {
      // ... lógica para buscar o filme da API ...
      try {
        const response = await api.get(`/movie/${id}`);
        setMovie(response.data);
      } catch (err) {
        setError('Falha ao carregar detalhes.');
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetails();
  }, [id]);

  // 3. VERIFICAÇÃO DO STATUS
  // Esta verificação acontece em cada renderização do componente
  const isFav = isFavorite(movie?.id);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;
  if (!movie) return null;

  return (
    <div className="detail-page">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
      <div className="details-info">
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>
        
        {/* 4. O BOTÃO INTELIGENTE */}
        <button className="btn-favorite" onClick={() => isFav ? removeFavorite(movie.id) : addFavorite(movie)}>
          {isFav ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
        </button>

      </div>
    </div>
  );
};

export default DetailPage;