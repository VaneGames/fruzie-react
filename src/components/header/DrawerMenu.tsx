import React, { useEffect, useRef } from "react";
import styles from "./DrawerMenu.module.css";
import { useMenuContext } from "../../context/MenuContext";
import navigationMenuItems from "../../constants/navigationMenuItems";
import HomeScreenHeaderButton from "./HomeScreenHeaderButton";

const DrawerMenu: React.FC<{ menuHeight: number }> = ({ menuHeight }) => {
  const { isMenuOpen, toggleMenu } = useMenuContext();

  const menuRef = useRef<HTMLDivElement | null>(null);

  // CLICK OUTSIDE TO CLOSE
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        toggleMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen, toggleMenu]);

  return (
    <div
      ref={menuRef}
      className={`${styles.drawer} ${isMenuOpen ? styles.open : ""}`}
      style={{
        top: menuHeight,
      }}
    >
      {navigationMenuItems.map((item, index) => (
        <HomeScreenHeaderButton
          key={index}
          labelKey={item.labelKey}
          href={item.href}
        />
      ))}
    </div>
  );
};

export default DrawerMenu;
