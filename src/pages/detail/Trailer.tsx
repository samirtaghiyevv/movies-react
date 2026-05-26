import type { FC } from "react";
import { useTranslation } from "react-i18next";

interface TrailerProps {
  url: any;
}
const Trailer: FC<TrailerProps> = ({ url }) => {
  const { t } = useTranslation();
  return (
    <div className="p-3">
      <h2 className="text-2xl font-extrabold mb-2">{t("trailer")}</h2>
      <div
        style={{ backgroundImage: `url(/images/poster-bg-icon.png)` }}
        className="bg-light-secondary relative dark:bg-dark-secondary aspect-video rounded-xl bg-no-repeat bg-center overflow-hidden"
      >
        <iframe
          title="Trailer"
          className="w-full h-full object-cover rounded-xl"
          src={`https://www.youtube.com/embed/${url}`}
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default Trailer;
