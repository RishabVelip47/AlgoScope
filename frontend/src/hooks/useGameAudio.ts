
import { useCallback, useEffect, useRef, useState } from "react";

type SoundEffect = "click" | "portal" | "questComplete";

const SOUND_PATHS: Record<SoundEffect, string> = {
  click: "/audio/sfx/ui-click.mp3",
  portal: "/audio/sfx/portal-open.mp3",
  questComplete: "/audio/sfx/quest-complete.mp3",
};

export function useGameAudio() {
  const musicRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const [musicVolume, setMusicVolume] = useState(0.35);
  const [sfxVolume, setSfxVolume] = useState(0.65);

  // Create the background music player once.
  useEffect(() => {
    const music = new Audio("/audio/music/fantasy-exploration.mp3");

    music.loop = true;
    music.preload = "auto";
    music.volume = musicVolume;

    musicRef.current = music;

    return () => {
      music.pause();
      music.currentTime = 0;
      musicRef.current = null;
    };
    // Initial audio setup only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update background music volume.
  useEffect(() => {
    if (musicRef.current) {
      musicRef.current.volume = isMuted ? 0 : musicVolume;
    }
  }, [musicVolume, isMuted]);

  const toggleMusic = useCallback(async () => {
    const music = musicRef.current;

    if (!music) return;

    if (isPlaying) {
      music.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await music.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Could not start background music:", error);
      setIsPlaying(false);
    }
  }, [isPlaying]);

  const playSound = useCallback(
    (sound: SoundEffect) => {
      if (isMuted || sfxVolume === 0) return;

      const audio = new Audio(SOUND_PATHS[sound]);

      audio.volume = sfxVolume;

      audio.play().catch((error) => {
        console.warn("Could not play sound effect:", error);
      });
    },
    [isMuted, sfxVolume]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((previous) => !previous);
  }, []);

  return {
    isPlaying,
    isMuted,
    musicVolume,
    sfxVolume,
    setMusicVolume,
    setSfxVolume,
    toggleMusic,
    toggleMute,
    playSound,
  };
}
