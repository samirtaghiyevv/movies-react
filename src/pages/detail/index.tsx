import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useLanguage } from "../../stores/language/hooks";
import {
  getDetailEpisodes,
  getDetails,
  getPersonDetails,
} from "../../api/services";
import Header from "./Header";
import { Helmet } from "react-helmet";
import Trailer from "./Trailer";
import MovieList from "../../components/MovieList";
import { useTranslation } from "react-i18next";
import { Watch } from "react-loader-spinner";

const Detail = () => {
  const [data, setData] = useState<any>(null);
  const params = useParams();
  const { state } = useLocation();
  const language = useLanguage();
  const { t } = useTranslation();

  useEffect(() => {
    if (params?.media_type === "episode") {
      getDetailEpisodes(
        state?.season_number,
        state?.episode_number,
        params?.id as any,
        language,
        ["images", "videos"],
      ).then((res) => {
        setData(res);
      });
    } else if (params?.media_type === "person") {
      getPersonDetails(params?.id as any, language, [
        "images",
        "movie_credits",
        "tv_credits",
      ]).then((res) => {
        setData(res);
      });
    } else {
      getDetails(params?.media_type as any, params?.id as any, language, [
        "images",
        "videos",
        "credits",
        "similar",
      ]).then((res) => {
        setData(res);
      });
    }
  }, [params?.id, params?.media_type, language]);

  useEffect(() => {
    document.querySelector("main")?.scrollTo({
      top: 0,
    });
  }, [params?.id]);

  return (
    <>
      {data ? (
        <>
          <Helmet>
            <title> Movies | {data?.title || data?.name}</title>
          </Helmet>
          <div className="">
            <Header data={data} />

            {data?.videos?.results?.length > 0 && (
              <Trailer url={data?.videos?.results[0]?.key} />
            )}
            {data?.similar?.results?.length > 0 && (
              <MovieList title={t("similar")} list={data?.similar?.results} />
            )}
            {data?.movie_credits?.cast?.length > 0 && (
              <MovieList title={t("movies")} list={data?.movie_credits?.cast} />
            )}
            {data?.tv_credits?.cast?.length > 0 && (
              <MovieList title={t("tvShows")} list={data?.tv_credits?.cast} />
            )}
          </div>
        </>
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

export default Detail;
