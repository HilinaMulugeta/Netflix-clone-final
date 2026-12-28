import React, { useState, useEffect } from "react";
import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/RequestUrls";
import { movies as localMovies } from "../../Data/Data";

const fallbackMovies = {
  trending: localMovies,
  netflixOriginals: [...localMovies].reverse(),
  topRated: localMovies.slice(3).concat(localMovies.slice(0, 3)),
  action: localMovies.filter((m) => m.genres?.includes("Action")).length
    ? localMovies.filter((m) => m.genres?.includes("Action"))
    : localMovies,
};

function DisplayRow() {
  useEffect(() => {
    fetchMovies();
  }, []);

  const [movies, setMovies] = useState(fallbackMovies);

  const fetchMovies = async () => {
    if (!import.meta.env.VITE_TMDB_API_KEY) return;

    try {
      const [
        trendingRes,
        netflixRes,
        topRatedRes,
        actionRes,
        comedyRes,
        horrorRes,
        romanceRes,
        docRes,
      ] = await Promise.all([
        movieInstance.get(requests.fetchTrending),
        movieInstance.get(requests.fetchNetflixOriginals),
        movieInstance.get(requests.fetchTopRatedMovies),
        movieInstance.get(requests.fetchActionMovies),
        movieInstance.get(requests.fetchComedyMovies),
        movieInstance.get(requests.fetchHorrorMovies),
        movieInstance.get(requests.fetchRomanceMovies),
        movieInstance.get(requests.fetchDocumentaries),
      ]);

      setMovies({
        trending: trendingRes.data.results,
        netflixOriginals: netflixRes.data.results,
        topRated: topRatedRes.data.results,
        action: actionRes.data.results,
        comedy: comedyRes.data.results,
        horror: horrorRes.data.results,
        romance: romanceRes.data.results,
        documentaries: docRes.data.results,
      });
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  return (
    <div className={styles.mainWrapper}>
      <SlideShow title="Trending Now" movies={movies.trending} />
      <SlideShow title="Netflix Originals" movies={movies.netflixOriginals} />
      <SlideShow title="Top Rated" movies={movies.topRated} />
      <SlideShow title="Action Movies" movies={movies.action} />
    </div>
  );
}

export default DisplayRow;
