import { useEffect, useRef } from "react";

export const useLoopingSound = (soundPath: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    
    audioRef.current = new Audio(soundPath);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5; // Set volume to 50% for looping background sound
    hasStarted.current = true;
    
    const playSound = async () => {
      try {
        await audioRef.current?.play();
      } catch (error) {
        console.log("Audio playback failed, trying with user interaction:", error);
        
        // If autoplay fails, try to play on first user interaction
        const handleFirstInteraction = async () => {
          try {
            await audioRef.current?.play();
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('touchstart', handleFirstInteraction);
          } catch (interactionError) {
            console.log("Audio playback failed even with interaction:", interactionError);
          }
        };
        
        document.addEventListener('click', handleFirstInteraction);
        document.addEventListener('touchstart', handleFirstInteraction);
      }
    };

    // Add a small delay to ensure the component is fully mounted
    const timer = setTimeout(() => {
      playSound();
    }, 500);

    return () => {
      clearTimeout(timer);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
      hasStarted.current = false;
    };
  }, [soundPath]);
};
