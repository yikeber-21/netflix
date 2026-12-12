import React from 'react'
import Banner from '../../Components/Banner/Banner';
import RowList from '../../Components/Row/RowList/RowList';
import request from '../../Utils/request';

const rows = [
  { title: 'Netflix Originals', fetchUrl: request.fetchNetflixOriginals, isLargeRow: true },
  { title: 'Trending Now', fetchUrl: request.fetchTrending },
  { title: 'Top Rated', fetchUrl: request.fetchTopRated },
  { title: 'Action Movies', fetchUrl: request.fetchActionMovies },
  { title: 'Comedy Movies', fetchUrl: request.fetchComedyMovies },
  { title: 'Horror Movies', fetchUrl: request.fetchHorrorMovies },
  { title: 'Romance Movies', fetchUrl: request.fetchRomanceMovies },
  { title: 'Documentaries', fetchUrl: request.fetchDocumentaries },
  { title: 'TV Shows', fetchUrl: request.fetchTvshows },
];

function Home() {
  return (
    <main>
      <Banner />
      {rows.map((row) => (
        <RowList key={row.title} {...row} />
      ))}
    </main>
  )
}

export default Home
