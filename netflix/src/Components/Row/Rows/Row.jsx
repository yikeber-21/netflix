import { Box, Typography } from '@mui/material';
import './Row.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

function Row({ movie, isLargeRow = false }) {
  const title = movie.name || movie.title || 'Untitled';
  const imagePath = isLargeRow
    ? movie.poster_path || movie.backdrop_path
    : movie.backdrop_path || movie.poster_path;

  if (!imagePath) {
    return null;
  }

  const imageSize = isLargeRow
    ? 'w342'
    : movie.backdrop_path
      ? 'w780'
      : 'w500';

  return (
    <Box className={`movie-card${isLargeRow ? ' movie-card-large' : ''}`} role="listitem">
      <img
        className="movie-card-image"
        src={`${IMAGE_BASE_URL}/${imageSize}${imagePath}`}
        alt=""
        loading="lazy"
      />
      <Typography className="movie-card-title">{title}</Typography>
    </Box>
  );
}

export default Row;
