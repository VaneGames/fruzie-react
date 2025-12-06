import React, { useRef } from "react";
import styles from "./ProductShowcase.module.css";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import { useTranslation } from "react-i18next";

interface ProductShowcaseProps {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  borderRadiusPosition?: "top-left" | "bottom-right";
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  title,
  description,
  image,
  reverse = false,
}) => {
  const { t } = useTranslation();
  const { isSmallScreen, isLargeScreen } = useDeviceTypeContext();

  const containerRef = useRef<HTMLDivElement | null>(null);

  // title word-break (RN version)
  const formattedTitle = title.split(" ").join(isLargeScreen ? "\n" : " ");

  return (
    <div className={styles.showcaseWrapper}>
      {/* This is where width is measured */}
      <div className={styles.container} ref={containerRef}>
        {/* LAYOUT */}
        <div
          className={`${styles.content} ${
            reverse ? styles.rowReverse : styles.row
          }`}
        >
          {/* TEXT AREA */}
          <div
            className={`${styles.square} ${styles.textArea} ${
              isSmallScreen ? styles.textBg : ""
            }`}
          >
            <div className={styles.textWrapper}>
              <h2 className={styles.title}>{formattedTitle}</h2>

              <p className={styles.description}>{description}</p>

              <button className={styles.button}>
                {t("productShowcase.learnMore")}
              </button>
            </div>
          </div>

          {/* IMAGE AREA */}
          <div className={`${styles.square} ${styles.imageArea}`}>
            <img src={image} className={styles.image} alt={title} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductShowcase;
