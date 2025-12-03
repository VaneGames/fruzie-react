import React from "react";
import { Link } from "react-router-dom";
import styles from "./HomeScreenLogo.module.css";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import logo from "../../assets/FruzieLogo.png";

const HomeScreenLogo: React.FC = () => {
  const { isLargeScreen } = useDeviceTypeContext();

  return (
    <div className={styles.logoContainer}>
      <Link to="/" target="_parent">
        <img
          src={logo}
          className={`${styles.logo}`}
          style={{
            width: isLargeScreen ? 200 : 150,
            height: isLargeScreen ? 70 : 53,
          }}
        />
      </Link>
    </div>
  );
};

export default HomeScreenLogo;
