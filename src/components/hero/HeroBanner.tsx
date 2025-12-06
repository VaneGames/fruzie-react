import React, { useEffect, useRef, useState } from "react";
import styles from "./HeroBanner.module.css";
import { Colors } from "../../theme";
import { useDeviceTypeContext } from "../../context/DeviceTypeContext";
import PlayIcon from "../../assets/svg/PlayIcon";
import StopIcon from "../../assets/svg/StopIcon";

const VIDEO_URL =
  "https://finalexpoblob.blob.core.windows.net/fruzie/homeVideo.mp4";

const LOW_RES_POSTER =
  "https://finalexpoblob.blob.core.windows.net/fruzie/homeVideo-lowres.webp";

const HeroBanner: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { isLargeScreen } = useDeviceTypeContext();

  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hover, setHover] = useState(false);

  /* -------------------------------------------------------------
   * 1) Lazy-load video when visible
   * ------------------------------------------------------------- */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoadVideo(true);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* -------------------------------------------------------------
   * 2) iOS Autoplay FIX — very robust
   * ------------------------------------------------------------- */
  useEffect(() => {
    if (!shouldLoadVideo) return;

    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    // @ts-ignore
    video.webkitPlaysInline = true;

    let autoplayAttempts = 0;

    const tryAutoplay = () => {
      autoplayAttempts++;

      video
        .play()
        .then(() => {
          console.log("Autoplay SUCCESS");
        })
        .catch(() => {
          console.log("Autoplay failed, retrying...");
          if (autoplayAttempts < 10) {
            setTimeout(tryAutoplay, 300);
          }
        });
    };

    const markLoaded = () => {
      console.log("Video LOADED");
      setIsLoaded(true);
    };

    // Safari iOS autoplay events
    const onPlay = () => {
      console.log("PLAY EVENT");
      setIsPlaying(true);
      setIsLoaded(true); // force poster hide
    };

    const onPause = () => {
      console.log("PAUSE EVENT");
      setIsPlaying(false);
    };

    const onCanPlay = () => {
      console.log("CANPLAY EVENT");
      tryAutoplay();
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("loadeddata", markLoaded);
    video.addEventListener("canplay", onCanPlay);

    // First try:
    setTimeout(tryAutoplay, 100);

    // If still not loaded at 1 sec, force remove blur
    const fallbackTimeout = setTimeout(() => {
      if (!isLoaded) {
        console.log("FORCING POSTER HIDE (iOS fallback)");
        setIsLoaded(true);
      }
    }, 1200);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("loadeddata", markLoaded);
      video.removeEventListener("canplay", onCanPlay);
      clearTimeout(fallbackTimeout);
    };
  }, [shouldLoadVideo]);

  /* -------------------------------------------------------------
   * 3) Play / Pause button
   * ------------------------------------------------------------- */
  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      className={styles.wrapper}
      style={{ height: isLargeScreen ? 480 : 480 }}
    >
      {/* BLUR POSTER */}
      <img
        src={LOW_RES_POSTER}
        className={`${styles.poster} ${isLoaded ? styles.posterHidden : ""}`}
        alt="poster"
      />

      {/* VIDEO */}
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          className={`${styles.video} ${isLoaded ? styles.videoVisible : ""}`}
          src={VIDEO_URL}
          muted
          loop
          playsInline
          preload="auto"
        />
      )}

      {/* BUTTON */}
      <button
        className={`${styles.playPauseButton} ${hover ? styles.hovered : ""}`}
        onClick={handlePlayPause}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {isPlaying ? (
          <StopIcon color={Colors.headerText} size={24} />
        ) : (
          <PlayIcon color={Colors.headerText} size={24} />
        )}
      </button>
    </div>
  );
};

export default HeroBanner;
