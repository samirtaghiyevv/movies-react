import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import Hero from "./Hero";
import { getMovies, getTrending } from "../../api/services";
import { useLanguage } from "../../stores/language/hooks";
import { useTranslation } from "react-i18next";
import MovieList from "../../components/MovieList";
import { Watch } from "react-loader-spinner";

const Home = () => {
  const [trending, setTrending] = useState<any[]>([]);
  const [data, setData] = useState<any>({});
  const language = useLanguage();
  const { t } = useTranslation();

  useEffect(() => {
    getTrending(language).then((data) => setTrending(data));
  }, [language]);

  useEffect(() => {
    getMovies("movie", language, "now_playing").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), nowPlaying: res })),
    );
    getMovies("movie", language, "popular").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), popular: res })),
    );
    getMovies("movie", language, "top_rated").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), topRated: res })),
    );
    getMovies("movie", language, "upcoming").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), upcoming: res })),
    );
    getMovies("tv", language, "airing_today").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), airingToday: res })),
    );
    getMovies("tv", language, "on_the_air").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), onTheAir: res })),
    );
    getMovies("tv", language, "popular").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), popularTv: res })),
    );
    getMovies("tv", language, "top_rated").then((res) =>
      setData((prev: any) => ({ ...(prev || {}), topRatedTv: res })),
    );
  }, [language]);

  return (
    <>
      <Helmet>
        <title>Movies | Home</title>
      </Helmet>
      {trending.length ? (
        <div className="p-3">
          <Hero data={trending} />
          <div>
            {data?.nowPlaying?.length > 0 && (
              <MovieList title={t("now_playing")} list={data?.nowPlaying} />
            )}
            {data?.airingToday?.length > 0 && (
              <MovieList title={t("airing_today")} list={data?.airingToday} />
            )}
            {data?.popular?.length > 0 && (
              <MovieList title={t("popular")} list={data?.popular} />
            )}
            {data?.onTheAir?.length > 0 && (
              <MovieList title={t("on_the_air")} list={data?.onTheAir} />
            )}
            {data?.topRated?.length > 0 && (
              <MovieList title={t("top_rated")} list={data?.topRated} />
            )}
            {data?.popularTv?.length > 0 && (
              <MovieList title={t("popular")} list={data?.popularTv} />
            )}
            {data?.upcoming?.length > 0 && (
              <MovieList title={t("upcoming")} list={data?.upcoming} />
            )}
            {data?.topRatedTv?.length > 0 && (
              <MovieList title={t("top_rated")} list={data?.topRatedTv} />
            )}
          </div>
        </div>
      ) : (
        <div className="h-full flex items-center justify-center">
          <Watch
            visible={true}
            height="80"
            width="80"
            radius="48"
            ariaLabel="watch-loading"
            color="#fff"
          />
        </div>
      )}
    </>
  );
};

export default Home;
