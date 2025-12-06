import React from "react";
import styles from "./HowToEat.module.css";
import ClockFace from "../text/ClockFace";
import { useWindowSize } from "../../hooks/useWindowSize";

const backgroundImage =
  "https://finalexpoblob.blob.core.windows.net/fruzie/plate.webp";

interface HowToEatProps {}

const HowToEat: React.FC<HowToEatProps> = ({}) => {
  const { width } = useWindowSize();
  return (
    <>
      <div className={styles.top}></div>
      <div
        className={styles.wrapper}
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div
          style={{
            position: "absolute",
            alignSelf: "center",
            marginRight: 8000 / width,
          }}
        >
          <ClockFace radius={width / 5} />
        </div>
        <div className={styles.content}>
          <h2 className={styles.title}>How to Enjoy Fruzie</h2>
          <p className={styles.desc}>
            These steps are designed to let you savor the unique texture and
            taste of our product in the best way.
          </p>
        </div>
      </div>
      <div className={styles.bottom}></div>
    </>
  );
};

export default HowToEat;
