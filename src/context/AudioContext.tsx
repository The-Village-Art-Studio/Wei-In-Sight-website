'use client';

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  togglePlay: () => void;
}

const AudioCtx = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasStartedRef = useRef(false);

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || hasStartedRef.current) return;

    try {
      audio.volume = 0.3;
      await audio.play();
      hasStartedRef.current = true;
      setIsPlaying(true);
    } catch {
      // Browser blocked autoplay — user can start via toggle button
    }
  }, []);

  useEffect(() => {
    // Only start ambient music on deliberate user interaction (click/tap),
    // never on passive scroll/mousemove or initial crawl, and clean up immediately.
    const handleFirstInteraction = () => {
      if (!hasStartedRef.current) {
        attemptPlay();
      }
      document.removeEventListener('click', handleFirstInteraction, { capture: true });
      document.removeEventListener('touchstart', handleFirstInteraction, { capture: true });
    };

    document.addEventListener('click', handleFirstInteraction, { capture: true });
    document.addEventListener('touchstart', handleFirstInteraction, { capture: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction, { capture: true });
      document.removeEventListener('touchstart', handleFirstInteraction, { capture: true });
    };
  }, [attemptPlay]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.3;
      audio
        .play()
        .then(() => {
          hasStartedRef.current = true;
          setIsPlaying(true);
        })
        .catch(() => {});
    }
  }, [isPlaying]);

  return (
    <AudioCtx.Provider value={{ isPlaying, togglePlay }}>
      <audio ref={audioRef} src="/frozen-in-time.mp3" loop preload="none" />
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioCtx);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
