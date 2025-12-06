import React from "react";
import styles from "./Footer.module.css";
import { FOOTER_HEIGHT } from "../../constants/layout";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";

const Footer: React.FC = () => {
  const { isLargeScreen } = useDeviceTypeContext();

  const footerHeight = isLargeScreen
    ? FOOTER_HEIGHT.large
    : FOOTER_HEIGHT.small;
  return (
    <footer
      className={styles["app-footer"]}
      style={{
        height: footerHeight,
      }}
    >
      <p>&copy; {new Date().getFullYear()} Fruzie. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
