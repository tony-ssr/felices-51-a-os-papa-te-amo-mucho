import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { SONGS } from '../data/songs';
import type { SongItem } from '../types';
import { assetUrl } from '../utils/assets';

export type RepeatMode = 'off' | 'all' | 'one';

interface AudioContextValue {
  songs: SongItem[];
  currentIndex: number;
  currentSong: SongItem;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  shuffle: boolean;
  repeatMode: RepeatMode;
  bands: number[];
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  selectTrack: (index: number, autoPlay?: boolean) => void;
  seek: (time: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  pauseForVideo: () => void;
}

const AudioPlayerContext = createContext<AudioContextValue | null>(null);

const INITIAL_BANDS = new Array(16).fill(0.14);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(SONGS[0].durationSec);
  const [volume, setVolumeState] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');
  const [bands, setBands] = useState<number[]>(INITIAL_BANDS);

  const shuffleRef = useRef(shuffle);
  const repeatRef = useRef(repeatMode);
  const indexRef = useRef(currentIndex);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    shuffleRef.current = shuffle;
  }, [shuffle]);

  useEffect(() => {
    repeatRef.current = repeatMode;
  }, [repeatMode]);

  useEffect(() => {
    indexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const ensureAudioGraph = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || analyserRef.current) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
    } catch {
      // Fallback: animated bars without Web Audio API
    }
  }, []);

  const loadTrack = useCallback((index: number, shouldPlay: boolean) => {
    const audio = audioRef.current;
    const song = SONGS[index];
    if (!audio || !song) return;
    setCurrentIndex(index);
    setCurrentTime(0);
    setDuration(song.durationSec);
    audio.src = assetUrl(song.src);
    audio.load();
    if (shouldPlay) {
      ensureAudioGraph();
      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: song.title,
          artist: song.artist,
          album: song.album || 'Felices 51 Años, Papá',
          artwork: [{ src: assetUrl(song.cover), sizes: '400x400', type: 'image/webp' }],
        });
      } catch {
        // Ignore
      }
    }
  }, [ensureAudioGraph]);

  const next = useCallback(() => {
    const cur = indexRef.current;
    if (shuffleRef.current && SONGS.length > 1) {
      let rand = cur;
      while (rand === cur) {
        rand = Math.floor(Math.random() * SONGS.length);
      }
      loadTrack(rand, true);
      return;
    }
    const nextIdx = (cur + 1) % SONGS.length;
    loadTrack(nextIdx, true);
  }, [loadTrack]);

  const prev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    const cur = indexRef.current;
    const prevIdx = (cur - 1 + SONGS.length) % SONGS.length;
    loadTrack(prevIdx, true);
  }, [loadTrack]);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.src = assetUrl(SONGS[0].src);
    audio.volume = volume;
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => {
      if (repeatRef.current === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => {});
        return;
      }
      if (repeatRef.current === 'off' && !shuffleRef.current && indexRef.current === SONGS.length - 1) {
        setIsPlaying(false);
        return;
      }
      next();
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMeta);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setBands(INITIAL_BANDS);
      return;
    }
    const data = new Uint8Array(32);
    let phase = 0;
    const tick = () => {
      phase += 0.14;
      if (analyserRef.current) {
        analyserRef.current.getByteFrequencyData(data);
        const hasSignal = data.some((v) => v > 4);
        if (hasSignal) {
          const nextBands = Array.from({ length: 16 }, (_, i) => {
            const val = data[i % 16] / 255;
            return Math.max(0.14, Math.min(1, val * 1.15));
          });
          setBands(nextBands);
        } else {
          setBands(
            Array.from({ length: 16 }, (_, i) =>
              Math.max(0.18, 0.45 + 0.4 * Math.sin(phase + i * 0.65) * Math.cos(phase * 0.5 + i))
            )
          );
        }
      } else {
        setBands(
          Array.from({ length: 16 }, (_, i) =>
            Math.max(0.18, 0.45 + 0.4 * Math.sin(phase + i * 0.65) * Math.cos(phase * 0.5 + i))
          )
        );
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    ensureAudioGraph();
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [ensureAudioGraph]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      pause();
    } else {
      play();
    }
  }, [pause, play]);

  const selectTrack = useCallback(
    (index: number, autoPlay = true) => {
      loadTrack(index, autoPlay);
    },
    [loadTrack]
  );

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      audioRef.current.muted = clamped === 0;
    }
    setIsMuted(clamped === 0);
  }, []);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  }, [isMuted]);

  const toggleShuffle = useCallback(() => setShuffle((s) => !s), []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((m) => (m === 'all' ? 'one' : m === 'one' ? 'off' : 'all'));
  }, []);

  const pauseForVideo = useCallback(() => {
    if (isPlayingRef.current) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  }, []);

  return (
    <AudioPlayerContext.Provider
      value={{
        songs: SONGS,
        currentIndex,
        currentSong: SONGS[currentIndex],
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        shuffle,
        repeatMode,
        bands,
        play,
        pause,
        togglePlay,
        next,
        prev,
        selectTrack,
        seek,
        setVolume,
        toggleMute,
        toggleShuffle,
        cycleRepeat,
        pauseForVideo,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
};

export function useAudioPlayer(): AudioContextValue {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useAudioPlayer debe usarse dentro de AudioProvider');
  }
  return ctx;
}
