import React, { useState } from "react";
import styles from "./ProductCard.module.css";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";

interface ProductCardProps {
  mainImage: string | { uri: string };
  hoverImage: string | { uri: string };
  name: string;
  link: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  mainImage,
  hoverImage,
  name,
  link,
}) => {
  const { isSmallScreen, isMediumScreen } = useDeviceTypeContext();
  const [hovered, setHovered] = useState(false);

  const mainSrc = typeof mainImage === "string" ? mainImage : mainImage.uri;
  const hoverSrc = typeof hoverImage === "string" ? hoverImage : hoverImage.uri;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      style={{
        width: isSmallScreen ? "90%" : isMediumScreen ? "40%" : "27%",
      }}
      onMouseEnter={!isSmallScreen ? () => setHovered(true) : undefined}
      onMouseLeave={!isSmallScreen ? () => setHovered(false) : undefined}
    >
      <div className={styles.imageWrapper}>
        <img
          src={mainSrc}
          className={`${styles.image} ${hovered ? styles.hidden : ""}`}
          alt={name}
        />

        {!isSmallScreen && (
          <img
            src={hoverSrc}
            className={`${styles.image} ${styles.hoverImage} ${
              hovered ? styles.visible : ""
            }`}
            alt={name + " hover"}
          />
        )}
      </div>

      <div className={styles.textWrapper}>
        <p className={styles.title}>{name}</p>
      </div>
    </a>
  );
};

export default ProductCard;
