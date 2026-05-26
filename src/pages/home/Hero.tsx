import { useState, type FC } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import { url } from "../../utils/url";
import { Play, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

import "swiper/css";
import "swiper/css/effect-coverflow";
import { useNavigate } from "react-router-dom";

interface HeroProps {
  data: any;
}

const Hero: FC<HeroProps> = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <div className="relative">
      <div
        style={{ backgroundImage: `url(/images/poster-bg-icon.png)` }}
        className="bg-light-secondary relative dark:bg-dark-secondary aspect-video rounded-xl bg-no-repeat bg-center overflow-hidden"
      >
        {data[activeIndex]?.backdrop_path && (
          <img
            src={url(data[activeIndex]?.backdrop_path)}
            className="w-full h-full object-cover rounded-xl"
            alt="Poster"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-light-background dark:from-dark-background to-transparent z-20" />
      </div>
      <div className="w-[40%] hidden md:flex md:absolute bottom-1 right-0">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          centeredSlides={true}
          slidesPerView={2}
          loop={true}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2,
            slideShadows: true,
          }}
          modules={[EffectCoverflow, Autoplay]}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
        >
          {data?.map((item: any) => (
            <SwiperSlide
              style={{ backgroundImage: `url(/poster-bg-icon.png)` }}
              key={item?.id}
              className="aspect-3/4 overflow-hidden bg-light-secondary dark:bg-dark-secondary rounded-xl bg-no-repeat bg-center"
            >
              <img
                className="rounded-xl aspect-3/4 object-cover"
                src={url(item?.poster_path, "w500")}
                alt={item?.title || item?.name}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="lg:absolute top-5 left-5 z-30 mt-3">
        <h1 className="text-2xl lg:text-4xl font-extrabold dark:text-white  w-[60%]">
          {data[activeIndex]?.title || data[activeIndex]?.name}
        </h1>
        <div className="flex items-center gap-2 mt-2 text-sm font-bold dark:text-white/50 text-black/50">
          <span>
            {
              String(
                data[activeIndex]?.release_date ||
                  data[activeIndex]?.first_air_date,
              ).split("-")[0]
            }
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-black/50 dark:bg-white/50 inline-block" />
          <span className="flex items-center gap-1">
            <Star size={16} fill="yellow" color="yellow" />
            {Number(data[activeIndex]?.vote_average)?.toFixed(1)}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-black/50 dark:bg-white/50 inline-block" />
          <span className="uppercase">
            {data[activeIndex]?.original_language}
          </span>
        </div>
        <p className="mt-4 text-black/50 dark:text-white/50 md:w-[55%] font-medium">
          {data[activeIndex]?.overview.length > 100
            ? data[activeIndex]?.overview.slice(0, 100) + "..."
            : data[activeIndex]?.overview}
        </p>
        <button
          onClick={() =>
            navigate(
              `/${data[activeIndex]?.media_type}/${data[activeIndex]?.id}/${data[activeIndex]?.name || data[activeIndex]?.title}`,
            )
          }
          className="mt-4 cursor-pointer bg-primary hover:bg-primary/70 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-2"
        >
          <Play size={16} fill="white" />
          <span className="text-sm font-bold text-white">{t("watch_now")}</span>
        </button>
      </div>
    </div>
  );
};

export default Hero;
