import { useCallback, useEffect, useRef, useState } from 'react';
import type { MotionValue } from 'motion/react';

interface UseHeroScrollAudioOptions {
  scrollYProgress: MotionValue<number>;
  src?: string;
  maxVolume?: number;
}

/**
 * Luxury landing-stage ambient audio controller:
 * - Plays a soft, warm Western felt-piano nocturne while exploring the hero animation slowly.
 * - Suppresses playback completely if the visitor slides/scrolls quickly past the opening stage.
 * - Cleverly fades out along a smooth exponential outro curve as the 3D screen fills the viewport.
 */
export function useHeroScrollAudio({
  scrollYProgress,
  src = '/audio/landing-nocturne.mp3',
  maxVolume = 0.21,
}: UseHeroScrollAudioOptions) {
  const [isMuted, setIsMuted] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [isAudible, setIsAudible] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const unlockedRef = useRef(false);
  const mutedRef = useRef(false);
  const progressRef = useRef(0);

  // Scroll-velocity & calm-exploration tracking
  const lastScrollYRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const emaSpeedRef = useRef(0);
  const fastSuppressedUntilRef = useRef(0);
  const calmDwellMsRef = useRef(0);
  const currentVolRef = useRef(0);

  mutedRef.current = isMuted;

  const ensurePlaying = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio
      .play()
      .then(() => {
        unlockedRef.current = true;
        setNeedsGesture(false);
      })
      .catch(() => {
        setNeedsGesture(true);
      });
  }, []);

  // Track scroll speed on passive window scroll listener
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    lastScrollTimeRef.current = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dtSec = Math.max(0.012, (now - lastScrollTimeRef.current) / 1000);
      const dy = Math.abs(y - lastScrollYRef.current);
      const instantSpeed = dy / dtSec;

      // Exponential moving average of scroll speed (px/s)
      emaSpeedRef.current = emaSpeedRef.current * 0.65 + instantSpeed * 0.35;

      // Fast slide / flick detected -> suppress music cleanly so fast scrollers never hear it
      if (instantSpeed > 920 || emaSpeedRef.current > 720) {
        fastSuppressedUntilRef.current = now + 1300;
        calmDwellMsRef.current = 0;
      }

      lastScrollYRef.current = y;
      lastScrollTimeRef.current = now;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync latest MotionValue progress
  useEffect(() => {
    progressRef.current = scrollYProgress.get();
    return scrollYProgress.on('change', (latest) => {
      progressRef.current = latest;
    });
  }, [scrollYProgress]);

  // Main audio lifecycle + 60/120Hz frame-rate-independent envelope engine
  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    // Attempt quiet initial unlock (succeeds if browser autoplay policy allows)
    audio
      .play()
      .then(() => {
        unlockedRef.current = true;
        setNeedsGesture(false);
      })
      .catch(() => {
        unlockedRef.current = false;
        setNeedsGesture(true);
      });

    // Silently unlock on first real user gesture while still inside the hero stage
    const handleFirstGesture = () => {
      if (unlockedRef.current) return;
      if (progressRef.current >= 0.88 || mutedRef.current) return;
      audio
        .play()
        .then(() => {
          unlockedRef.current = true;
          setNeedsGesture(false);
        })
        .catch(() => undefined);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    let rafId = 0;
    let lastFrame = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(80, Math.max(4, now - lastFrame));
      const dtSec = dtMs / 1000;
      lastFrame = now;

      // Decay EMA scroll speed naturally when user pauses or slows down
      const sinceLastScroll = now - lastScrollTimeRef.current;
      if (sinceLastScroll > 90) {
        emaSpeedRef.current *= Math.exp(-dtSec * 6);
      }

      const p = progressRef.current;
      const isFastSuppressed = now < fastSuppressedUntilRef.current;
      const isInsideHero = p < 0.92;

      // Accumulate calm exploration time only when exploring slowly inside the hero
      if (isInsideHero && !isFastSuppressed && emaSpeedRef.current < 560) {
        calmDwellMsRef.current = Math.min(2000, calmDwellMsRef.current + dtMs);
      } else if (isFastSuppressed || !isInsideHero) {
        calmDwellMsRef.current = 0;
      }

      // Clever outro envelope: full mild tone until 0.58, then gracefully fades to true silence by 0.92
      let progressEnvelope = 1;
      if (p >= 0.92) {
        progressEnvelope = 0;
      } else if (p > 0.58) {
        const t = (p - 0.58) / (0.92 - 0.58);
        progressEnvelope = Math.pow(1 - t, 2.35);
      }

      const slowExplorerReady = calmDwellMsRef.current >= 460;
      const shouldPlay =
        unlockedRef.current &&
        !mutedRef.current &&
        isInsideHero &&
        !isFastSuppressed &&
        slowExplorerReady &&
        progressEnvelope > 0.002;

      const targetVol = shouldPlay ? maxVolume * progressEnvelope : 0;

      if (shouldPlay && audio.paused) {
        ensurePlaying();
      }

      // Frame-rate-independent velvet smoothing:
      // - Gentle bloom in (~1.8s)
      // - Clever silky outro fade as animation finishes
      // - Fast ducking if user suddenly starts scrolling quickly
      const rate =
        targetVol > currentVolRef.current
          ? 1.5
          : isFastSuppressed
            ? 10.5
            : 4.2;

      const blend = 1 - Math.exp(-rate * dtSec);
      currentVolRef.current += (targetVol - currentVolRef.current) * blend;

      if (currentVolRef.current < 0.0015 && targetVol === 0) {
        currentVolRef.current = 0;
        if (!audio.paused && unlockedRef.current) {
          audio.pause();
        }
      }

      audio.volume = Math.max(0, Math.min(1, currentVolRef.current));

      const audibleNow = currentVolRef.current > 0.015;
      setIsAudible((prev) => (prev === audibleNow ? prev : audibleNow));

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      audio.pause();
      audio.src = '';
    };
  }, [src, maxVolume, ensurePlaying]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!unlockedRef.current && audio) {
      mutedRef.current = false;
      setIsMuted(false);
      calmDwellMsRef.current = 600;
      fastSuppressedUntilRef.current = 0;
      audio
        .play()
        .then(() => {
          unlockedRef.current = true;
          setNeedsGesture(false);
        })
        .catch(() => undefined);
      return;
    }

    setIsMuted((prev) => {
      const next = !prev;
      mutedRef.current = next;
      if (!next) {
        calmDwellMsRef.current = 600;
        fastSuppressedUntilRef.current = 0;
        ensurePlaying();
      }
      return next;
    });
  }, [ensurePlaying]);

  return {
    isMuted,
    needsGesture,
    isAudible,
    toggleMute,
  };
}
