import React from "react";
import styles from "./TeaserCard.module.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const TeaserCard: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.wrapper}>
      {/* LEFT — IMAGE */}
      <div className={styles.imageWrapper}>
        <img
          src="https://finalexpoblob.blob.core.windows.net/fruzie/ourLeadership.webp"
          alt="Our Leadership"
          className={styles.image}
          loading="lazy"
        />
      </div>

      {/* RIGHT — CONTENT */}
      <div className={styles.content}>
        <div className={styles.title}>{t("teaserCard.ourLeadership")}</div>

        <p className={styles.description}>{t("teaserCard.ledBy")}</p>

        <Link to="/en/our-leadership.html" className={styles.cta}>
          {t("teaserCard.learnMore")}
        </Link>
      </div>
    </div>
  );
};

export default TeaserCard;
