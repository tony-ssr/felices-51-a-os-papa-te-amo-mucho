import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  ListMusic,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAudioPlayer } from '../../context/AudioContext';
import { formatTime } from '../../utils/assets';

export const MiniMusicPlayer: React.FC = () => {
  const {
    songs,
    currentIndex,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    shuffle,
    togglePlay,
    next,
    prev,
    selectTrack,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
  } = useAudioPlayer();

  const [listOpen, setListOpen] = useState(false);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);

  return (
    <div className="fixed bottom-4 left-3 sm:bottom-6 sm:left-5 z-40 max-w-[calc(100vw-5.2rem)] sm:max-w-sm">
      {/* Panel emergente de lista de 29 canciones */}
      <AnimatePresence>
        {listOpen && !minimized && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="mb-2.5 w-72 sm:w-80 overflow-hidden rounded-2xl border border-amber-300/30 bg-stone-950/92 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2.5">
              <span className="text-xs font-bold text-amber-200">
                Playlist para Papá ({songs.length})
              </span>
              <button
                type="button"
                onClick={() => setListOpen(false)}
                aria-label="Cerrar lista rápida"
                className="rounded-lg p-1 text-amber-100/75 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-60 space-y-1 overflow-y-auto p-2">
              {songs.map((song, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => {
                      selectTrack(idx, true);
                      setListOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                      active
                        ? 'bg-amber-400 text-stone-950 font-bold'
                        : 'text-amber-50 hover:bg-white/10'
                    }`}
                  >
                    <span className="w-5 shrink-0 text-center opacity-80">
                      {song.trackNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate">{song.title}</p>
                      <p className={`truncate text-[10px] ${active ? 'text-stone-800' : 'text-amber-200/70'}`}>
                        {song.artist}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Control de volumen flotante */}
      <AnimatePresence>
        {volumeOpen && !minimized && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mb-2 flex items-center gap-2 rounded-2xl border border-amber-300/30 bg-stone-950/92 px-3 py-2 shadow-xl backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
              className="text-amber-300"
            >
              {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volumen del mini reproductor"
              className="h-1.5 w-32 cursor-pointer accent-amber-400"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {minimized ? (
        <motion.div
          key="mini-collapsed"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-2 rounded-full border border-amber-300/35 bg-stone-950/90 p-1.5 pr-3 text-amber-50 shadow-2xl backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow active:scale-95"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMinimized(false)}
            aria-label="Expandir reproductor"
            className="flex items-center gap-1.5 py-1 text-left"
          >
            <span className="max-w-[120px] truncate text-xs font-semibold">
              {currentSong.title}
            </span>
            <ChevronUp className="h-4 w-4 shrink-0 text-amber-300" />
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="mini-expanded"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-amber-300/30 bg-stone-950/88 p-3 text-amber-50 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-amber-300/50 bg-stone-900 ${
                isPlaying ? 'animate-vinyl' : 'animate-vinyl-paused'
              }`}
            >
              <span
                className="h-4 w-4 rounded-full"
                style={{ backgroundColor: currentSong.accentColor }}
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs sm:text-sm font-bold text-white">
                {currentSong.title}
              </p>
              <p className="truncate text-[11px] text-amber-200/80">
                {currentSong.artist}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimizar reproductor"
              title="Minimizar"
              className="rounded-lg p-1 text-amber-200/70 hover:bg-white/10"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <span className="text-[10px] text-amber-200/70 tabular-nums">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(1, duration)}
              value={Math.min(currentTime, duration)}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Adelantar o retroceder canción"
              className="h-1 flex-1 cursor-pointer accent-amber-400"
            />
            <span className="text-[10px] text-amber-200/70 tabular-nums">
              {formatTime(duration)}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between gap-1">
            <button
              type="button"
              onClick={toggleShuffle}
              aria-label="Aleatorio"
              title="Aleatorio"
              className={`flex h-8 w-8 items-center justify-center rounded-xl transition active:scale-95 ${
                shuffle ? 'bg-amber-400 text-stone-950' : 'text-amber-100/80 hover:bg-white/10'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={prev}
              aria-label="Anterior"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-white hover:bg-white/10 active:scale-95"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-md transition hover:bg-amber-300 active:scale-95"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Siguiente"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-white hover:bg-white/10 active:scale-95"
            >
              <SkipForward className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setVolumeOpen((v) => !v)}
              aria-label="Volumen"
              title="Control de volumen"
              className={`flex h-8 w-8 items-center justify-center rounded-xl transition active:scale-95 ${
                volumeOpen ? 'bg-white/20 text-amber-300' : 'text-amber-100/80 hover:bg-white/10'
              }`}
            >
              {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setListOpen((v) => !v)}
              aria-label="Abrir lista de canciones"
              title="Elegir canción"
              className={`flex h-8 w-8 items-center justify-center rounded-xl transition active:scale-95 ${
                listOpen ? 'bg-emerald-400 text-stone-950' : 'text-amber-100/80 hover:bg-white/10'
              }`}
            >
              <ListMusic className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
