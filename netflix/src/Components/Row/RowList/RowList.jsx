import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import instance from '../../../Utils/Axios';
import Row from '../Rows/Row';
import './RowList.css';

function RowList({ title, fetchUrl, isLargeRow = false }) {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadMovies() {
      if (!process.env.REACT_APP_API_KEY) {
        setError('Add REACT_APP_API_KEY to your environment to load titles.');
        setIsLoading(false);
        return;
      }

      try {
        const { data } = await instance.get(fetchUrl);
        const results = Array.isArray(data.results) ? data.results : [];

        if (isMounted) {
          setMovies(results.filter((movie) => movie.poster_path || movie.backdrop_path));
        }
      } catch {
        if (isMounted) {
          setError(`Unable to load ${title}. Check your TMDB API key and connection.`);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadMovies();

    return () => {
      isMounted = false;
    };
  }, [fetchUrl, title]);

  return (
    <Box component="section" className="movie-row" aria-label={title}>
      <Typography component="h2" className="movie-row-title">
        {title}
      </Typography>

      {isLoading && (
        <Typography className="movie-row-message" role="status">
          Loading titles…
        </Typography>
      )}

      {error && (
        <Typography className="movie-row-message" role="alert">
          {error}
        </Typography>
      )}

      {!isLoading && !error && movies.length === 0 && (
        <Typography className="movie-row-message">
          No titles are available right now.
        </Typography>
      )}

      {!isLoading && !error && movies.length > 0 && (
        <Box
          className="movie-row-track"
          role="list"
          aria-label={`${title} titles`}
          tabIndex={0}
        >
          {movies.map((movie) => (
            <Row key={movie.id} movie={movie} isLargeRow={isLargeRow} />
          ))}
        </Box>
      )}
    </Box>
  );
}

export default RowList;
