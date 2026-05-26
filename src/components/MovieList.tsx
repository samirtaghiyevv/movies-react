import { useRef, type FC } from "react";
import { useTranslation } from "react-i18next";
import MovieCard from "./MovieCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MovieListProps {
  list: any[];
  title: string;
}
const MovieList: FC<MovieListProps> = ({ list, title }) => {
  const { t } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const clickHandler = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount =
        direction === "left" ? -container.clientWidth : container.clientWidth;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };
  return (
    <div className="mt-8 px-3">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-2xl font-extrabold">{t(title)}</h2>
        <div className="md:flex gap-2 hidden">
          <button
            onClick={() => clickHandler("left")}
            className="w-8 h-8 rounded-full bg-light-secondary dark:bg-dark-secondary flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => clickHandler("right")}
            className="w-8 h-8 rounded-full bg-light-secondary dark:bg-dark-secondary flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-auto scroll-none snap-mandatory snap-x my-3 scroll-container"
      >
        {list?.map((item) => (
          <MovieCard width="140" key={item?.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
