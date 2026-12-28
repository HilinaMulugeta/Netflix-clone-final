import React, { useRef } from "react";
import styles from "./SlideShow.module.css";
import MovieCard from "../MovieCard/MovieCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

function SlideShow({ title, movies }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.Row}>
        <button
          ref={prevRef}
          className={styles.prevButton}
          aria-label={`Previous ${title} movies`}
        >
          &#10094;
        </button>

        <button
          ref={nextRef}
          className={styles.nextButton}
          aria-label={`Next ${title} movies`}
        >
          &#10095;
        </button>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          spaceBetween={15}
          slidesPerView={5.8}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 10 },
            480: { slidesPerView: 2.5, spaceBetween: 12 },
            768: { slidesPerView: 3.5, spaceBetween: 15 },
            1024: { slidesPerView: 4.5, spaceBetween: 15 },
            1280: { slidesPerView: 5.8, spaceBetween: 15 },
          }}
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideShow;
