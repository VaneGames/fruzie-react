import React from "react";
import styles from "./HeroBannerImage.module.css";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";

const IMAGE_URL =
  "https://finalexpoblob.blob.core.windows.net/fruzie/chocolate-banner-clear.webp";

const HeroBannerImage: React.FC = () => {
  const { width } = useDeviceTypeContext();

  // Native’deki: height = width / (1920/552)
  const height = width / (1920 / 552);

  return (
    <div className={styles.wrapper}>
      <img
        src={IMAGE_URL}
        alt="Chocolate Banner"
        className={styles.image}
        style={{
          height,
          transform: "scale(1.3)",
        }}
      />
    </div>
  );
};

export default HeroBannerImage;
