import React from "react";
import { useState, useEffect } from "react";
import NetflixBannerLogo from "../../assets/image/logo.png";
import bannerFallback from "../../assets/image/banner.jpeg";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/RequestUrls.js";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
  const [bannerImage, setBannerImage] = useState({});

  useEffect(() => {
    if (!import.meta.env.VITE_TMDB_API_KEY) return;

    async function fetchBannerImage() {
      try {
        const request = await movieInstance.get(requests.fetchNetflixOriginals);
        const results = request.data?.results || [];

        if (results.length > 0) {
          setBannerImage(results[Math.floor(Math.random() * results.length)]);
        }
      } catch (error) {
        console.error("Error fetching banner image:", error);
      }
    }

    fetchBannerImage();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        backgroundImage: bannerImage?.backdrop_path
          ? `url("${BANNER_BASE}${bannerImage.backdrop_path}")`
          : `url("${bannerFallback}")`,
      }}
    >
      <div className={styles.contents}>
        {/* netflix image */}
        <img
          className={styles.logoImg}
          src={NetflixBannerLogo}
          alt="Netflix logo"
        />
        {/* title */}
        <h1 className={styles.title}>{bannerImage?.original_name}</h1>
        {/* description */}
        <h1 className={styles.description}>
          {truncate(bannerImage?.overview, 120)}
        </h1>
        {/* button */}

        <div className={styles.buttonContainer}>
          <button className={styles.button}>
            <Play size={30} />
            Play
          </button>
          <button className={styles.button}>
            <Info size={30} />
            My List
          </button>
        </div>
        {/* fading */}
        <div className={styles.fadeBottom}></div>
      </div>
    </div>
  );
}

export default Banner;
