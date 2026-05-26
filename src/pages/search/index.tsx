import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../stores/language/hooks";
import { Oval } from "react-loader-spinner";
import SearchCard from "../../components/SearchCard";
import { closeModal } from "../../stores/modal/actions";
import { searchMovie } from "../../api/services";
import { useNavigate } from "react-router-dom";

const Search = () => {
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
      searchMovie("multi", query, language)
        .then((res) => setData(res))
        .finally(() => setLoading(false));
    } else {
      setData(null);
    }
  }, [query]);

  return (
    <div className="p-3">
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
        <div className="dark:bg-dark-background mt-3 bg-light-background">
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
