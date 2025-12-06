import React from "react";
import styles from "./NotFound.module.css";
import MainLayout from "../../layouts/MainLayout/MainLayout";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import RightArrow from "../../assets/svg/RightArrow";

const NotFound: React.FC = () => {
  const { t } = useTranslation();
  return (
    <MainLayout>
      <div className={styles.wrapper}>
        <div className={styles.textBlock}>
          <h1>{t("notFound.pageNotFound")}</h1>
          <p>{t("notFound.noLongerAvailable")}</p>
        </div>

        <div className={styles.buttonWrapper}>
          <Link to="/" className={styles.button}>
            {t("notFound.goBack")}
            <RightArrow size={32} />
          </Link>
        </div>
      </div>
    </MainLayout>
  );
};

export default NotFound;
