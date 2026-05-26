import type { FC } from "react";
import { url } from "../../utils/url";
import { useTranslation } from "react-i18next";

interface Props {
  images: any[];
}
const Images: FC<Props> = ({ images }) => {
  const { t } = useTranslation();
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-extrabold mb-2">{t("images")}</h2>
      <div className="flex overflow-auto scroll-none gap-2 snap-mandatory snap-x rounded-xl h-80">
        {images?.map((image) => (
          <img
            key={image?.file_path}
            src={url(image?.file_path)}
            alt="Image"
            className=" rounded-xl mb-4 snap-start shrink-0 object-cover"
          />
        ))}
      </div>
    </div>
  );
};

export default Images;
