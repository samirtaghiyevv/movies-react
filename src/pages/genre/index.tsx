import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import { getMovieFromGenre } from "../../api/services";
import { useLanguage } from "../../stores/language/hooks";
import MovieCard from "../../components/MovieCard";
import { useTranslation } from "react-i18next";
import { Oval, Watch } from "react-loader-spinner";

const Genre = () => {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const params = useParams();
  const language = useLanguage();
  const { t } = useTranslation();

  useEffect(() => {
    document.querySelector("main")?.scrollTo({
      top: 0,
    });
    getMovieFromGenre(
      params.id!,
      params.media as "movie" | "tv",
      language,
      page,
    ).then((res) => setData(res.results));
    setPage(1);
  }, [params.id]);

  useEffect(() => {
    if (page === 100) return;
    setLoading(true);
    getMovieFromGenre(
      params.id!,
      params.media as "movie" | "tv",
      language,
      page,
    ).then((res) => {
      setData((prev: any[]) => [...prev, ...res.results]);
      setLoading(false);
    });
  }, [page]);

  return (
    <>
      <Helmet>
        <title>Movies</title>
      </Helmet>
      {data.length > 0 ? (
        <div className="p-3 flex flex-col items-center">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 justify-center">
            {data.map((item: any, index: number) => (
              <MovieCard key={index} item={item} />
            ))}
          </div>
          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="mt-4 cursor-pointer bg-primary hover:bg-primary/70 text-white font-bold py-2 px-4 h-10 rounded-xl flex items-center gap-2"
          >
            {loading ? (
              <Oval
                visible={true}
                height="20"
                width="20"
                color="white"
                secondaryColor="transparent"
                strokeWidth={6}
                ariaLabel="oval-loading"
              />
            ) : (
              t("load_more")
            )}
          </button>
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

export default Genre;
