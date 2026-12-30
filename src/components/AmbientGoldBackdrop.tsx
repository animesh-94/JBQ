import { useState } from 'react';

interface AmbientGoldBackdropProps {
  videoSrc?: string;
}

/**
 * Plays the official Jewels by Queenie hero background video (`Trim-Background-Video-hero.mp4`)
 * cleanly across the full viewport behind the scroll choreography and typography.
 */
export function AmbientGoldBackdrop({ videoSrc = '/videos/hero-bg.mp4' }: AmbientGoldBackdropProps) {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
      {/* Official jewelsbyqueenie.com Hero Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          videoReady ? 'opacity-80' : 'opacity-0'
        }`}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Crisp cinematic obsidian scrim so white & gold typography stays razor-legible without any muddy spray */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.28) 45%, rgba(0,0,0,0.72) 100%)',
        }}
      />
    </div>
  );
}
