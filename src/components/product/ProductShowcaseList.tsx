import React from "react";
import ProductShowcase from "./ProductShowcase";
import styles from "./ProductShowcaseList.module.css";
import { useTranslation } from "react-i18next";

type ShowcaseItem = {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
};

const ProductShowcaseList: React.FC = () => {
  const { t } = useTranslation();
  const showcaseData: ShowcaseItem[] = [
    {
      title: t("productShowcaseList.berryTitle"),
      description: t("productShowcaseList.berryDesc"),
      image:
        "https://finalexpoblob.blob.core.windows.net/fruzie/box-berry-blend.webp",
      reverse: false,
    },
    {
      title: t("productShowcaseList.blueberryTitle"),
      description: t("productShowcaseList.blueberryDesc"),
      image:
        "https://finalexpoblob.blob.core.windows.net/fruzie/box-blueberry.webp",
      reverse: true,
    },
  ];
  return (
    <div className={styles.wrapper}>
      {showcaseData.map((item, index) => (
        <ProductShowcase key={index} {...item} />
      ))}
    </div>
  );
};

export default ProductShowcaseList;
