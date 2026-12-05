import { useEffect, useState } from "react";
import styles from "./NatVoiceReloadAnimation.module.css";

type NatVoiceReloadAnimationProps = {
  /** Total animation duration in milliseconds. Default: 5000 */
  duration?: number;
  /** Path to your exact NatVoice logo inside /public */
  logoSrc?: string;
  /** Set false if you don't want the overlay to block clicks */
  blockInteraction?: boolean;
  /** Called after the animation completes */
  onComplete?: () => void;
};

export default function NatVoiceReloadAnimation({
  duration = 5000,
  logoSrc = "/natvoice-logo.png",
  blockInteraction = true,
  onComplete,
}: NatVoiceReloadAnimationProps) {
  const [visible, setVisible] = useState(true);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFinished(true);

      // Give the final fade a little time before removing the overlay.
      window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 450);
    }, Math.max(0, duration - 450));

    return () => window.clearTimeout(timer);
  }, [duration, onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`${styles.loader} ${finished ? styles.loaderExit : ""}`}
      style={
        {
          "--loader-duration": `${duration}ms`,
          pointerEvents: blockInteraction ? "auto" : "none",
        } as React.CSSProperties
      }
      aria-label="Loading NatVoice"
      role="status"
    >
      <div className={styles.ambientGlow} />

      <div className={styles.center}>
        {/* Stage 1–3: voice waveform */}
        <div className={`${styles.waveStage} ${finished ? styles.waveExit : ""}`}>
          <div className={styles.waveform}>
            {Array.from({ length: 31 }).map((_, i) => (
              <span
                key={i}
                className={styles.bar}
                style={
                  {
                    "--i": i,
                    "--h": `${18 + Math.round(
                      Math.sin((i / 30) * Math.PI) * 62
                    )}px`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className={styles.waveLine} />
        </div>

        {/* Stage 4–5: exact NatVoice logo */}
        <div className={`${styles.logoStage} ${finished ? styles.logoExit : ""}`}>
          <img
            src={logoSrc}
            alt="NatVoice"
            className={styles.logo}
            draggable={false}
          />
          <div className={styles.logoGlow} />
        </div>


        <div className={styles.progressTrack}>
          <div className={styles.progress} />
        </div>
      </div>
    </div>
  );
}
