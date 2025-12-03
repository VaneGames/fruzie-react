import React from "react";
import { Link } from "react-router-dom";
import styles from "./HomeScreenHeaderButton.module.css";
import { useTranslation } from "react-i18next";

type HeaderButtonProps = {
  labelKey: string;
  href: string;
};

const HomeScreenHeaderButton: React.FC<HeaderButtonProps> = ({
  labelKey,
  href,
}) => {
  const { t } = useTranslation();
  return (
    <Link to={href} className={styles.button} target="_parent">
      <span className={styles.text}>{t(labelKey)}</span>
    </Link>
  );
};

export default HomeScreenHeaderButton;
