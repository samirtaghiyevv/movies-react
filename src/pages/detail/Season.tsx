import { useEffect, useState, type FC } from "react";
import { getSeasonDetails } from "../../api/services";
import { useLanguage } from "../../stores/language/hooks";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface SeasonProps {
  data: any[];
  id: any;
}
const Season: FC<SeasonProps> = ({ data, id }) => {
  const [activeSeason, setActiveSeason] = useState(
    data?.[0]?.season_number || null,
  );
  const language = useLanguage();
  const { t } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    getSeasonDetails(id, activeSeason, language).then((res) => {
      setActiveSeason(res);
    });
  }, [id, activeSeason, language]);

  return (
    <div className="p-3">
      <select
        defaultValue={activeSeason}
        onChange={(e) => setActiveSeason(Number(e.target.value))}
        className="appearance-none capitalize outline-0 dark:bg-dark-secondary bg-light-secondary h-8 px-3 rounded-lg text-sm font-bold cursor-pointer"
      >
        {data?.map((season: any) => (
          <option key={season.id} value={season.season_number}>
            {season.name}
          </option>
        ))}
      </select>
      {activeSeason && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {activeSeason?.episodes?.map((episode: any) => (
            <div
              onClick={() =>
                navigate(`/episode/${id}/${activeSeason}`, {
                  state: {
                    episode_number: episode.episode_number,
                    season_number: activeSeason,
                  },
                })
              }
              key={episode.id}
              className="dark:bg-dark-secondary bg-light-secondary h-8 px-3 rounded-lg text-sm font-bold cursor-pointer flex items-center justify-center border border-transparent hover:border-primary transition-all duration-300 hover:text-primary"
            >
              <h3>
                {t("eposide")} {episode.episode_number}
              </h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Season;
