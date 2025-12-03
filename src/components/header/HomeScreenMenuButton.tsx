import React from "react";
import styles from "./HomeScreenMenuButton.module.css";
import { useMenuContext } from "../../context/MenuContext";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import MenuIcon from "../../assets/svg/MenuIcon";
import CloseIcon from "../../assets/svg/CloseIcon";
import { Colors } from "../../theme";

const HomeScreenMenuButton: React.FC = () => {
  const { isMenuOpen, toggleMenu } = useMenuContext();
  const { isSmallScreen } = useDeviceTypeContext();

  return (
    <button className={styles.button} onClick={toggleMenu}>
      {isMenuOpen ? (
        <CloseIcon color={Colors.primary} size={isSmallScreen ? 32 : 40} />
      ) : (
        <MenuIcon color={Colors.primary} size={isSmallScreen ? 32 : 40} />
      )}
    </button>
  );
};

export default HomeScreenMenuButton;
