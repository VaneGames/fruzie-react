import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import { useMenuContext } from "../../context/MenuContext";
import navigationMenuItems from "../../constants/navigationMenuItems";
import HomeScreenHeaderButton from "../../components/header/HomeScreenHeaderButton";
import HomeScreenLogo from "../../components/header/HomeScreenLogo";
import HomeScreenMenuButton from "../../components/header/HomeScreenMenuButton";
import DrawerMenu from "../../components/header/DrawerMenu";
import { HEADER_HEIGHT } from "../../constants/layout";
import LanguageSwitcher from "../../components/header/LanguageSwitcher";

type HeaderProps = {};
const Header: React.FC<HeaderProps> = ({}) => {
  const { isLargeScreen } = useDeviceTypeContext();
  const { isMenuOpen } = useMenuContext();
  const [scrollY, setScrollY] = useState(0);

  if (isLargeScreen === undefined || isLargeScreen === null) return null;

  const menuHeight = isLargeScreen ? HEADER_HEIGHT.large : HEADER_HEIGHT.small;
  const backgroundOpacity = Math.min(0.4 + scrollY / 100, 1);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={styles.container}
        style={{
          height: menuHeight,
          backgroundColor: `rgba(255,255,255,${
            isMenuOpen ? 1 : backgroundOpacity
          })`,
        }}
      >
        <div
          className={styles.content}
          style={{ flexDirection: isLargeScreen ? "column" : "row" }}
        >
          <div
            style={{
              position: !isLargeScreen ? "absolute" : "relative",
              zIndex: 150,
            }}
          >
            <HomeScreenLogo />
          </div>

          <div
            className={
              isLargeScreen
                ? styles.buttonContainerLarge
                : styles.buttonContainerSmall
            }
          >
            {!isLargeScreen ? (
              <HomeScreenMenuButton />
            ) : (
              navigationMenuItems.map((item, index) => (
                <HomeScreenHeaderButton
                  key={index}
                  labelKey={item.labelKey}
                  href={item.href}
                />
              ))
            )}
          </div>
          <div className={styles.rightSide}>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {!isLargeScreen && <DrawerMenu menuHeight={menuHeight} />}
    </>
  );
};

export default Header;
