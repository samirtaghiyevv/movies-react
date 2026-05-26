import type { FC } from "react";
import { url } from "../utils/url";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface MovieCardProps {
  item: any;
  width?: string;
}
const MovieCard: FC<MovieCardProps> = ({ item, width = "auto" }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <div
      onClick={() =>
        navigate(
          `/${item?.name ? "tv" : "movie"}/${item?.id}/${item?.name || item?.title}`,
        )
      }
      style={{ width: `${width}px` }}
      className={`shrink-0 overflow-hidden cursor-pointer snap-start group`}
    >
      <div className="overflow-hidden rounded-xl">
        <img
          className="aspect-3/4 object-cover rounded-xl hover:scale-105 transition-transform duration-300"
          src={url(item?.poster_path, "w500")}
          alt={item?.title || item?.name}
        />
      </div>
      <h3 className="text-sm font-bold mt-2 truncate group-hover:text-primary transition-colors duration-300">
        {item?.title || item?.name}
      </h3>
      <div className="text-xs text-gray-500 flex items-center justify-between font-bold mt-1">
        <span>{item?.name ? t("tvShows") : t("movies")}</span>
        <span>
          {String(item?.release_date ?? item?.first_air_date)?.slice(0, 4)}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;
