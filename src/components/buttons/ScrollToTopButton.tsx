import React, { useEffect, useState } from "react";
import styles from "./ScrollToTopButton.module.css";
import ArrowUpIcon from "../../assets/svg/ArrowUpIcon";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";

const ScrollToTopButton: React.FC = () => {
  const { isLargeScreen } = useDeviceTypeContext();
  const [visible, setVisible] = useState(false);

  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      className={`${styles.button} ${visible ? styles.visible : ""}`}
      onClick={scrollToTop}
      style={{
        bottom: isLargeScreen ? "50px" : "32px",
        right: isLargeScreen ? "50px" : "32px",
      }}
    >
      <ArrowUpIcon size={24} color="white" />
    </button>
  );
};

export default ScrollToTopButton;
