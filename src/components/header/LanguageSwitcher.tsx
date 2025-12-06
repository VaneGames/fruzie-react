import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import styles from "./LanguageSwitcher.module.css";

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentLang = i18n.language || "en";

  const toggle = () => setOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const changeLang = (lang: string) => {
    localStorage.setItem("lang", lang);
    i18n.changeLanguage(lang).then(() => {
      window.location.reload();
    });
    setOpen(false);
  };

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button className={styles.trigger} onClick={toggle}>
        {currentLang.toUpperCase()} ▾
      </button>

      {open && (
        <div className={styles.dropdown}>
          <button className={styles.option} onClick={() => changeLang("en")}>
            EN
          </button>
          <button className={styles.option} onClick={() => changeLang("ru")}>
            RU
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
