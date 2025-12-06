import React, { useRef, useState, useEffect } from "react";
import styles from "./HeroSection.module.css";
import Wave from "react-wavify";

import { Colors } from "../../theme";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";

import { useTranslation } from "react-i18next";

const HeroSection: React.FC = () => {
  const { t } = useTranslation();

  const { isLargeScreen, width } = useDeviceTypeContext();

  const contentRef = useRef<HTMLDivElement | null>(null);
  const [contentHeight, setContentHeight] = useState(0);

  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolling(true);

      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 100);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.getBoundingClientRect().height);
    }
  }, [isLargeScreen, width]);

  return (
    <div className={styles.wrapper}>
      {/* Wave Background */}

      <div className={styles.waveWrapper}>
        <Wave
          fill={Colors.background3}
          paused={!isScrolling}
          style={{ width: "100%", height: "100%" }}
          options={{
            height: contentHeight / 1.5,
            amplitude: contentHeight / 5,
            speed: 0.25,
            points: isLargeScreen ? 10 : 2,
          }}
        />
      </div>

      {/* Text Content */}
      <div className={styles.content} ref={contentRef}>
        <div className={styles.inner}>
          <h1
            className={styles.title}
            style={{
              fontSize: isLargeScreen ? 60 : 30,
              letterSpacing: isLargeScreen ? 2 : 1,
            }}
          >
            {t("heroSection.tagline")}
          </h1>

          <p
            className={styles.text}
            style={{
              fontSize: isLargeScreen ? 20 : 16,
            }}
          >
            {t("heroSection.welcome")}
          </p>

          <p
            className={styles.text}
            style={{
              fontSize: isLargeScreen ? 20 : 16,
            }}
          >
            {t("heroSection.description")}
          </p>

          <p
            className={styles.text}
            style={{
              fontSize: isLargeScreen ? 20 : 16,
            }}
          >
            {t("heroSection.discover")}
          </p>

          <p
            className={styles.text}
            style={{
              fontSize: isLargeScreen ? 20 : 16,
            }}
          >
            {t("heroSection.crafted")}
          </p>

          <p
            className={styles.textBold}
            style={{
              fontSize: isLargeScreen ? 20 : 16,
            }}
          >
            {t("heroSection.products")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
