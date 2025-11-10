import { useEffect, useRef, useState } from "react";

export const useSoundManager = (soundPath: string, loop: boolean = false) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const audio = new Audio(soundPath);
    audio.loop = loop;
    audio.volume = loop ? 0.5 : 0.7; // Lower volume for looping sounds
    
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [soundPath, loop]);

  const play = async () => {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setIsPlaying(true);
      setHasStarted(true);
    } catch (error) {
      console.log("Audio playback failed:", error);
      
      // Try to play on first user interaction
      const handleFirstInteraction = async () => {
        try {
          if (audioRef.current) {
            await audioRef.current.play();
            setIsPlaying(true);
            setHasStarted(true);
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('touchstart', handleFirstInteraction);
          }
        } catch (interactionError) {
          console.log("Audio playback failed even with interaction:", interactionError);
        }
      };
      
      document.addEventListener('click', handleFirstInteraction);
      document.addEventListener('touchstart', handleFirstInteraction);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  // Auto-play on mount with delay
  useEffect(() => {
    if (!hasStarted) {
      const timer = setTimeout(() => {
        play();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [hasStarted]);

  return {
    play,
    pause,
    toggle,
    isPlaying,
    hasStarted
  };
};