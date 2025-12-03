import React from "react";
import styles from "./Footer.module.css";

const Footer: React.FC = () => {
  return (
    <footer className={styles["app-footer"]}>
      <p>&copy; {new Date().getFullYear()} Fruzie. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
