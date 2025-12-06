import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import styles from "./MainLayout.module.css";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import { HEADER_HEIGHT } from "../../constants/layout";
import ScrollToTopButton from "../../components/buttons/ScrollToTopButton";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { isLargeScreen } = useDeviceTypeContext();

  const paddingTop = isLargeScreen ? HEADER_HEIGHT.large : HEADER_HEIGHT.small;
  return (
    <div className={styles["main-layout"]} style={{ paddingTop: paddingTop }}>
      <Header />

      <main className={styles["main-content"]}>
        <div className={styles.container}>{children}</div>
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default MainLayout;
