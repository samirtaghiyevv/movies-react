import { SearchIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import useMedia from "../../../hooks/use-media";
import { useNavigate } from "react-router-dom";
import { openModal } from "../../../stores/modal/actions";

const Search = () => {
  const { t } = useTranslation();
  const isMobile = useMedia();
  const navigate = useNavigate();

  const clckHandle = () => {
    if (isMobile) {
      navigate("/search");
    } else {
      openModal("search");
    }
  };

  return (
    <div onClick={clckHandle} className="flex justify-end flex-1">
      <div className="md:max-w-96 md:w-full cursor-pointer h-8 dark:bg-dark-secondary bg-light-secondary rounded-lg px-2 flex items-center gap-2 dark:text-dark-text text-light-text">
        <SearchIcon size={18} />
        <span className="text-sm font-bold hidden md:inline-block capitalize">
          {t("placeholder")}
        </span>
      </div>
    </div>
  );
};

export default Search;
