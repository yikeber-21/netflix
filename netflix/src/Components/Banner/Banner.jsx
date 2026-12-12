import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import instance from '../../Utils/Axios';
import request from '../../Utils/request';
import './Banner.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

function Banner() {
  const [featuredTitle, setFeaturedTitle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadFeaturedTitle() {
      if (!process.env.REACT_APP_API_KEY) {
        setError('Add REACT_APP_API_KEY to your environment to load the featured title.');
        return;
      }

      try {
        const { data } = await instance.get(request.fetchNetflixOriginals);
        const titles = (data.results || []).filter(
          (title) => title.backdrop_path && (title.name || title.title)
        );

        if (titles.length === 0) {
          throw new Error('No featured titles with backdrop images were returned.');
        }

        const title = titles[Math.floor(Math.random() * titles.length)];

        if (isMounted) {
          setFeaturedTitle(title);
        }
      } catch {
        if (isMounted) {
          setError('The featured title could not be loaded. Check your TMDB API key and connection.');
        }
      }
    }

    loadFeaturedTitle();

    return () => {
      isMounted = false;
    };
  }, []);

  const title = featuredTitle?.name || featuredTitle?.title;
  const backdrop = featuredTitle
    ? `linear-gradient(90deg, rgba(20, 20, 20, 0.96) 0%, rgba(20, 20, 20, 0.55) 48%, rgba(20, 20, 20, 0.12) 100%), linear-gradient(0deg, #141414 0%, transparent 42%), url("${IMAGE_BASE_URL}${featuredTitle.backdrop_path}")`
    : undefined;

  return (
    <Box
      component="section"
      className="netflix-banner"
      style={backdrop ? { backgroundImage: backdrop } : undefined}
      aria-label="Featured title"
      aria-busy={!featuredTitle && !error}
    >
      <Box className="banner-content">
        {featuredTitle && (
          <>
            <Typography className="banner-eyebrow">NETFLIX ORIGINAL</Typography>
            <Typography component="h1" className="banner-title">
              {title}
            </Typography>
            {featuredTitle.overview && (
              <Typography className="banner-description">
                {featuredTitle.overview}
              </Typography>
            )}
          </>
        )}

        {error && (
          <Typography className="banner-error" role="alert">
            {error}
          </Typography>
        )}

        {!featuredTitle && !error && (
          <Typography className="banner-loading" role="status">
            Loading featured title…
          </Typography>
        )}
      </Box>
    </Box>
  );
}

export default Banner;
