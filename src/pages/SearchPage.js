import React, { useState } from 'react';
import api from '../services/api';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import '../App.css'; // Certifique-se de que o CSS está importado se você o usa

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // Esta função é a que busca os filmes na API
  const handleSearch = async (page = 1) => {
    // ----> ADICIONE ESTE CONSOLE.LOG PARA TESTAR <----
    console.log(`Buscando por: "${query}" na página ${page}`);

    if (!query) {
      setError('Por favor, digite um termo para buscar.');
      return;
    }
    setLoading(true);
    setError('');
    setMovies([]); // Limpa os resultados anteriores antes de uma nova busca

    try {
      const response = await api.get('/search/movie', {
        params: { query, page },
      });

      if (response.data.results.length === 0) {
        setError('Nenhum filme encontrado com este termo.');
      } else {
        setError(''); // Limpa o erro se encontrar filmes
      }

      setMovies(response.data.results);
      setCurrentPage(response.data.page);
      setTotalPages(response.data.total_pages);
    } catch (err) {
      setError('Falha ao buscar filmes. Verifique sua chave de API e conexão.');
      console.error(err); // Mostra o erro detalhado no console
    } finally {
      setLoading(false);
    }
  };

  // Esta função gerencia o envio do formulário
  const handleSubmit = (e) => {
    e.preventDefault(); // ESSENCIAL: Impede que a página recarregue
    handleSearch(1); // Chama a busca para a primeira página
  };

  return (
    <div className="search-page">
      <h1>Busque por um Filme</h1>

      {/* VERIFIQUE ESTE FORMULÁRIO COM MUITA ATENÇÃO */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ex: Vingadores, Star Wars..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {/* O resto do código exibe os resultados, loading ou erros */}
      {loading && <p className="loading">Carregando...</p>}
      {error && <p className="error">{error}</p>}

      <div className="movies-grid">
        {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
      </div>

      {movies.length > 0 && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handleSearch}
        />
      )}
    </div>
  );
};

export default SearchPage;