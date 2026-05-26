import type { FC } from "react";
import { url } from "../utils/url";

interface SearchCardProps {
  item: any;
  onClick: () => void;
}

const SearchCard: FC<SearchCardProps> = ({ item, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-light-secondary/50 dark:bg-dark-secondary/50 hover:bg-light-secondary dark:hover:bg-dark-secondary p-1 rounded-lg flex gap-3"
    >
      <img
        className="aspect-3/4 h-20 rounded-md object-cover  "
        src={
          item?.poster_path || item?.profile_path
            ? url(item?.poster_path || item?.profile_path, "w500")
            : "images/user.png"
        }
        alt="poster"
      />
      <div className="flex flex-col">
        <span className="font-medium">
          {item?.name || item?.title || item?.original_name}
        </span>

        <span className="capitalize text-light-text dark:text-dark-text">
          {item?.media_type}
        </span>
      </div>
    </div>
  );
};

export default SearchCard;
