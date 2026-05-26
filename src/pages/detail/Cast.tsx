import type { FC } from "react";
import { url } from "../../utils/url";
import { useNavigate } from "react-router-dom";

interface CastProps {
  data: any;
}
const Cast: FC<CastProps> = ({ data }) => {
  const navigate = useNavigate();
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {data?.slice(0, 6)?.map((cast: any) => (
        <div
          onClick={() =>
            navigate(`/person/${cast?.id}/${cast?.name?.toLowerCase()}`)
          }
          key={cast?.id}
          className="flex group shrink-0 items-center gap-3 w-fit bg-light-secondary dark:bg-dark-secondary rounded-xl p-1 cursor-pointer border border-transparent hover:border-primary transition-all duration-300"
        >
          <img
            className="w-16 min-w-16 h-16 rounded-lg object-cover"
            src={
              cast?.profile_path ? url(cast?.profile_path) : "/images/user.png"
            }
            alt={cast?.name}
          />
          <div className="flex flex-col pr-2">
            <h3 className="font-bold whitespace-nowrap group-hover:text-primary transition-colors duration-300">
              {cast?.name}
            </h3>
            <p className="text-sm whitespace-nowrap text-black/50 dark:text-white/50">
              {cast?.character}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cast;
