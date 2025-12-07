import React from "react";
import styles from "./HowToEat.module.css";
import { useWindowSize } from "../../hooks/useWindowSize";
import TimerIcon from "../../assets/svg/TimerIcon";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import { useTranslation } from "react-i18next";

const backgroundImage =
  "https://finalexpoblob.blob.core.windows.net/fruzie/plate.webp";

// ---- TIME STEPS ----

const HowToEat: React.FC = () => {
  const { width } = useWindowSize();
  const { isSmallScreen } = useDeviceTypeContext();
  const { t } = useTranslation();

  const clockRef = React.useRef<HTMLDivElement | null>(null);

  const [glassOpacity, setGlassOpacity] = React.useState(1);
  const [clockVisible, setClockVisible] = React.useState(false);

  const timeSteps = [
    {
      min: 0,
      text: "",
    },
    {
      min: 5,
      text: `${t("howToEat.asTheChocolateShell")}`,
    },
    {
      min: 10,
      text: `${t("howToEat.asTheChocolateShell")}`,
    },
    {
      min: 15,
      text: `${t("howToEat.asTheChocolateShell")}`,
    },
    {
      min: 20,
      text: `${t("howToEat.asTheChocolateShell")}`,
    },
    {
      min: 25,
      text: `${t("howToEat.asTheChocolateShell")}`,
    },
    {
      min: 30,
      text: `${t("howToEat.patienceIsTheSecret")}`,
    },
    {
      min: 35,
      text: `${t("howToEat.theTextureOfTheFruit")}`,
    },
    {
      min: 40,
      text: `${t("howToEat.onlyAFewMinutes")}`,
    },
    {
      min: 45,
      text: `${t("howToEat.yourSensesAreAwakening")}`,
    },
    {
      min: 50,
      text: `${t("howToEat.inJustAMoment")}`,
    },
    {
      min: 55,
      text: `${t("howToEat.someCallItHappiness")}`,
    },
    {
      min: 60,
      text: `${t("howToEat.nowItsTime")}`,
    },
  ];

  // ---- CLOCKFACE VISIBILITY ----
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setClockVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (clockRef.current) observer.observe(clockRef.current);

    return () => {
      if (clockRef.current) observer.unobserve(clockRef.current);
    };
  }, []);

  // ---- SCROLL EFFECT (START ONLY WHEN CLOCKFACE IS VISIBLE) ----
  React.useEffect(() => {
    if (!clockVisible) return;

    const onScroll = () => {
      const el = clockRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.8;

      const end = windowHeight * 0.2;

      let progress = (rect.top - end) / (start - end);
      progress = Math.max(0, Math.min(progress, 1));

      const opacity = progress; // 1 → 0
      setGlassOpacity(opacity);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, [clockVisible]);

  const activeIndex = Math.floor((1 - glassOpacity) * (timeSteps.length - 1));
  const activeStep = timeSteps[activeIndex];

  return (
    <>
      <div className={styles.top}></div>

      <div
        className={styles.wrapper}
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* CLOCKFACE */}
        <div
          ref={clockRef}
          style={{
            position: "absolute",
            alignSelf: "center",
            marginTop: isSmallScreen ? "6.5%" : "3%",
            marginRight: isSmallScreen ? "1.5%" : "1%",
          }}
        >
          <TimerIcon
            size={Math.max(
              width / 2.5,
              width < 768 ? width / 1.2 : width / 2.5
            )}
            progress={glassOpacity}
          />
        </div>

        {/* CONTENT */}
        <div className={styles.content}>
          <h2 className={styles.title}>{t("howToEat.howToEnjoyFruzie")}</h2>
          <p className={styles.desc}>{t("howToEat.theseSteps")}</p>
          <p className={styles.desc}>
            {t("howToEat.min")} {activeStep.min}
          </p>
          <p className={styles.desc}>{activeStep.text}</p>
        </div>
      </div>

      <div className={styles.bottom}></div>
    </>
  );
};

export default HowToEat;
