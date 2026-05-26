import type { FC } from "react";
import { url } from "../../utils/url";
import { Star } from "lucide-react";
import Cast from "./Cast";
import Images from "./Images";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  data: any;
}

const Header: FC<HeaderProps> = ({ data }) => {
  const { t } = useTranslation();
  return (
    <div
      style={{
        backgroundImage: `url(${url(data?.backdrop_path || data?.still_path || data?.profile_path)})`,
      }}
      className="flex lg:flex-row flex-col gap-5 relative bg-cover bg-center p-3"
    >
      <div className="absolute inset-0 bg-linear-to-t from-light-background dark:from-dark-background to-light-background/90 dark:to-dark-background/90" />
      <div className="sm:w-96 sm:min-w-96 z-10 ">
        <img
          className="aspect-3/4 rounded-xl object-cover sticky top-3"
          src={url(data?.poster_path || data?.still_path || data?.profile_path)}
          alt={data?.title || data?.name}
        />
      </div>
      <div className="flex-1 z-10 py-5 flex flex-col">
        <h1 className="text-4xl font-extrabold">{data?.title || data?.name}</h1>
        {data?.release_date ||
          data?.first_air_date ||
          (data?.air_date && (
            <div className="flex items-center gap-2 mt-2 text-sm font-bold dark:text-white/50 text-black/50">
              <span>
                {
                  String(
                    data?.release_date ||
                      data?.first_air_date ||
                      data?.air_date,
                  ).split("-")[0]
                }
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-black/50 dark:bg-white/50 inline-block" />
              <span className="flex items-center gap-1">
                <Star size={16} fill="yellow" color="yellow" />
                {Number(data?.vote_average)?.toFixed(1)}
              </span>
              {data?.original_language && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-black/50 dark:bg-white/50 inline-block" />
                  <span className="uppercase">{data?.original_language}</span>
                </>
              )}
            </div>
          ))}
        {data?.birthday && (
          <span className="text-sm font-bold dark:text-white/50 text-black/50">
            {t("birthday")}: {data?.birthday}
          </span>
        )}
        {data?.genres && (
          <div className="mt-4">
            {data?.genres?.map((genre: any) => (
              <span
                key={genre?.id}
                className="font-medium text-black/50 dark:text-white/50 mr-2"
              >
                {genre?.name}
              </span>
            ))}
          </div>
        )}
        <p className="mt-4 text-black/50 dark:text-white/50 leading-relaxed">
          {data?.overview || data?.biography || data?.known_for_department}
        </p>
        {data?.homepage && (
          <a
            href={data?.homepage}
            target="_blank"
            className="mt-4 cursor-pointer bg-primary hover:bg-primary/70 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2 justify-center"
          >
            <span className="text-sm font-bold text-white">
              {t("visit_to_homepage")}
            </span>
          </a>
        )}
        {data?.credits || data?.guest_stars ? (
          <Cast data={data?.credits?.cast || data?.guest_stars} />
        ) : null}
        {(data?.images?.backdrops?.length > 0 ||
          data?.images?.stills?.length > 0 ||
          data?.images?.profiles?.length > 0) && (
          <Images
            images={
              data?.images?.backdrops ||
              data?.images?.stills ||
              data?.images?.profiles
            }
          />
        )}
      </div>
    </div>
  );
};

export default Header;
