"use client";

import { useEffect, useRef } from "react";

const soundtrackUrl = "/audio/beo-dat-may-troi.mp3";
const targetVolume = 0.10;

/**
 * Starts the supplied full-length soundtrack when the site loads.
 * No visible play/pause control is rendered. Browsers may still block
 * audible autoplay until the visitor has interacted with the site.
 */
export function PianoMusicControl() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let fadeTimer: ReturnType<typeof setInterval> | undefined;
    let cancelled = false;
    let started = false;

    const removeGestureFallback = () => {
      document.removeEventListener("pointerdown", onFirstGesture);
      document.removeEventListener("keydown", onFirstGesture);
    };

    const startSoundtrack = async (): Promise<boolean> => {
      if (cancelled || started) return started;
      started = true;
      audio.volume = 0;
      try {
        await audio.play();
        if (cancelled) {
          audio.pause();
          return false;
        }

        let step = 0;
        const steps = 24;
        fadeTimer = setInterval(() => {
          if (cancelled) {
            if (fadeTimer) clearInterval(fadeTimer);
            return;
          }
          step += 1;
          audio.volume = Math.min(targetVolume, (targetVolume * step) / steps);
          if (step >= steps && fadeTimer) clearInterval(fadeTimer);
        }, 100);
        removeGestureFallback();
        return true;
      } catch {
        started = false;
        return false;
      }
    };

    const onFirstGesture = () => {
      // A silent fallback for browsers that refuse audible autoplay.
      // No button or playback toggle is displayed.
      void startSoundtrack();
    };

    audio.volume = 0;
    void startSoundtrack().then((played) => {
      if (!played && !cancelled) {
        document.addEventListener("pointerdown", onFirstGesture);
        document.addEventListener("keydown", onFirstGesture);
      }
    });

    return () => {
      cancelled = true;
      removeGestureFallback();
      if (fadeTimer) clearInterval(fadeTimer);
      audio.pause();
    };
  }, []);

  return (
    <audio
      ref={(element) => {
        audioRef.current = element;
        if (element) element.volume = 0;
      }}
      src={soundtrackUrl}
      autoPlay
      preload="auto"
      loop={false}
      aria-hidden="true"
    />
  );
}
