import { SearchIcon, X } from "lucide-react";
import { closeModal } from "../../stores/modal/actions";
import { Oval } from "react-loader-spinner";
import { useEffect, useState } from "react";
import { useLanguage } from "../../stores/language/hooks";
import { useTranslation } from "react-i18next";
import { searchMovie } from "../../api/services";
import SearchCard from "../SearchCard";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [media, setMedia] = useState<"movie" | "tv" | "person" | "multi">(
    "multi",
  );
  const [query, setQuery] = useState("");
  const [data, setData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const language = useLanguage();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const clickHandle = (item: any) => {
    navigate(
      `/${item?.media_type}/${item?.id}/${item?.name || item?.title || item?.original_name}`,
    );
    setQuery("");
    closeModal();
  };

  useEffect(() => {
    if (query) {
      setLoading(true);
      searchMovie(media, query, language)
        .then((res) => setData(res))
        .finally(() => setLoading(false));
    } else {
      setData(null);
    }
  }, [query]);

  return (
    <div className="w-full max-w-sm dark:text-white text-black flex flex-col gap-2">
      <div className="flex items-center justify-between w-full">
        <h2 className="text-xl font-bold capitalize">{t("search")}</h2>
        <div className="flex items-center gap-2">
          <select
            defaultValue={media}
            onChange={(e) =>
              setMedia(e.target.value as "movie" | "tv" | "person" | "multi")
            }
            className="appearance-none outline-0 capitalize dark:bg-dark-background bg-light-background border-2 dark:border-dark-secondary border-light-secondary rounded-lg px-3 h-9"
          >
            <option value="multi">{t("all")}</option>
            <option value="movie">{t("movies")}</option>
            <option value="tv">{t("tv")}</option>
            <option value="person">{t("person")}</option>
          </select>
          <button
            onClick={() => closeModal()}
            className="flex items-center justify-center dark:bg-dark-background bg-light-background border-2 dark:border-dark-secondary border-light-secondary rounded-lg w-9 h-9 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 dark:bg-dark-background bg-light-background border-2 dark:border-dark-secondary border-light-secondary rounded-lg px-3 py-2">
        <SearchIcon size={20} className="text-light-text dark:text-dark-text" />
        <input
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          className="outline-0 w-full text-md capitalize"
          placeholder={t("search_palceholder")}
        />
      </div>
      {query && (
        <div className="dark:bg-dark-background bg-light-background border-2 dark:border-dark-secondary border-light-secondary rounded-lg p-3 overflow-y-auto scroll-none max-h-96">
          {loading && (
            <div className="flex items-center justify-center">
              <Oval
                visible={true}
                height="30"
                width="30"
                color="#4f39f6"
                secondaryColor="transparent"
                strokeWidth={6}
                ariaLabel="oval-loading"
              />
            </div>
          )}
          {data && (
            <div className="flex flex-col gap-2">
              {data.map((item: any, index: number) => (
                <SearchCard
                  onClick={() => clickHandle(item)}
                  key={index}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
