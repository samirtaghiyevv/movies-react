import { useEffect, useState } from "react";
import { getGenres } from "../../../api/services";
import { useSidebar } from "../../../stores/sidebar/hooks";
import { useLanguage } from "../../../stores/language/hooks";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { setSidebarOpen } from "../../../stores/sidebar/actions";

const SideBar = () => {
  const [media, setMedia] = useState<"movie" | "tv">("movie");
  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);
  const language = useLanguage();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const isOpen = useSidebar();

  useEffect(() => {
    getGenres(media, language).then((res) => setGenres(res));
  }, [media, language]);

  const clickHandle = (genreId: number, media: "movie" | "tv") => {
    navigate(`/genre/${media}/${genreId}`);
    setSidebarOpen(false);
  };

  return (
    <aside
      className={`py-5 z-200 px-3 w-64 grow-0 md:static absolute overflow-y-auto h-full min-h-0 scroll-none bg-light-background dark:bg-dark-background ${isOpen ? "left-0" : "-left-full"}`}
    >
      <div className="flex gap-5 bg-light-secondary dark:bg-dark-secondary rounded-lg p-1">
        <button
          className={`flex-1 font-bold text-center px-3 py-1 cursor-pointer rounded-md capitalize whitespace-nowrap ${media === "movie" && "bg-light-text dark:bg-dark-text"}`}
          onClick={() => setMedia("movie")}
        >
          {t("movies")}
        </button>
        <button
          className={`flex-1 font-bold text-center px-3 py-1 cursor-pointer rounded-md capitalize whitespace-nowrap ${media === "tv" && "bg-light-text dark:bg-dark-text "}`}
          onClick={() => setMedia("tv")}
        >
          {t("tvShows")}
        </button>
      </div>
      <div className="mt-5">
        <ul className="flex flex-col gap-2">
          {genres.map((genre) => (
            <li
              onClick={() => clickHandle(genre.id, media)}
              key={genre.id}
              className="text-light-text capitalize dark:text-dark-text cursor-pointer font-bold hover:text-black dark:hover:text-white hover:scale-105 transition-all duration-200"
            >
              {genre.name}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default SideBar;
