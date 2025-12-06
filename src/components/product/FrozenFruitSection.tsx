import React from "react";
import styles from "./FrozenFruitSection.module.css";
import ArrowHeart2 from "../../assets/svg/ArrowHeart2";
import { Colors } from "../../theme";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import { useTranslation } from "react-i18next";

const IMAGE_URL =
  "https://finalexpoblob.blob.core.windows.net/fruzie/mixBack_1_1x.webp";

const FrozenFruitSection: React.FC = () => {
  const { isSmallScreen } = useDeviceTypeContext();
  const { t } = useTranslation();

  return (
    <>
      <div className={styles.wrapper}>
        {/* ❤️ ArrowHeart2 üstte */}
        <div className={styles.heartWrapper}>
          <ArrowHeart2
            strokeColor={Colors.headerText}
            width={400}
            height={200}
          />
        </div>

        {/* İçerik */}
        <div className={styles.sectionContainer}>
          <div className={styles.content}>
            <h2 className={styles.gridHeader}>
              {t("frozenFruitSection.frozenFruitCoated")}
            </h2>

            <img
              src={IMAGE_URL}
              alt="Frozen Fruit Background"
              className={styles.bgImage}
              style={{ top: isSmallScreen ? "10px" : "90px" }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default FrozenFruitSection;
