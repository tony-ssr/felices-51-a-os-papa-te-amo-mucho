import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  ListMusic,
  Music,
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
import { assetUrl, formatTime } from '../../utils/assets';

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

  const [expanded, setExpanded] = useState(false);
  const [listOpen, setListOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-3 sm:bottom-6 sm:left-5 z-50 max-w-[calc(100vw-5.4rem)] sm:max-w-[340px]">
      {/* Lista emergente rápida con mini portadas reales */}
      <AnimatePresence>
        {listOpen && expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            className="campo-card mb-2.5 w-72 sm:w-80 overflow-hidden rounded-3xl bg-[#FFFDF5]"
          >
            <div className="flex items-center justify-between border-b-2 border-[#5C3415] bg-[#FFE07D] px-3.5 py-2">
              <span className="font-display text-xs font-bold text-[#43240D]">
                Playlist para Papá ({songs.length})
              </span>
              <button
                type="button"
                onClick={() => setListOpen(false)}
                aria-label="Cerrar lista rápida"
                className="rounded-full p-1 text-[#43240D] hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-56 space-y-1.5 overflow-y-auto p-2">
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
                    className={`flex w-full items-center gap-2.5 rounded-2xl border-2 px-2.5 py-1.5 text-left text-xs transition ${
                      active
                        ? 'border-[#5C3415] bg-[#FFE07D] font-bold text-[#43240D]'
                        : 'border-transparent bg-[#FFF9DF] text-[#5C3A21] hover:border-[#5C3415]/30'
                    }`}
                  >
                    <img
                      src={assetUrl(song.cover)}
                      alt=""
                      className="h-8 w-8 shrink-0 rounded-lg border border-[#5C3415] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold">{song.title}</p>
                      <p className="truncate text-[10px] opacity-80">{song.artist}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!expanded ? (
        /* Estado minimizado estilo pastilla alegre con disco de portada real + botón amarillo separado */
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expandir reproductor Radio Cafetal"
            className="campo-card flex items-center gap-2.5 rounded-full bg-[#FFFDF5]/95 p-1.5 pr-4 text-left transition hover:-translate-y-0.5"
          >
            <div className="relative h-10 w-10 shrink-0">
              <img
                src={assetUrl(currentSong.cover)}
                alt={currentSong.title}
                className={`h-10 w-10 rounded-full border-2 border-[#5C3415] object-cover ${
                  isPlaying ? 'animate-vinyl' : 'animate-vinyl-paused'
                }`}
              />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-[#5C3415] bg-[#FAD0D8]">
                <Music className="h-2.5 w-2.5 text-[#43240D]" />
              </span>
            </div>

            <div className="min-w-0 max-w-[125px] sm:max-w-[155px]">
              <p className="truncate font-display text-xs sm:text-sm font-bold text-[#43240D]">
                {currentSong.title}
              </p>
              <p className="flex items-center gap-1 text-[10px] font-bold text-[#8B572A]">
                <span>{isPlaying ? 'Sonando ahora ♫' : 'En pausa'}</span>
                <ChevronUp className="h-3 w-3 shrink-0" />
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
            className="campo-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFE07D] text-[#43240D]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>
        </div>
      ) : (
        /* Estado expandido completo estilo Radio Cafetal 51 */
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="campo-card w-76 sm:w-[335px] overflow-hidden rounded-3xl bg-[#FFFDF5]"
        >
          <div className="flex items-center justify-between border-b-2 border-[#5C3415] bg-[#FFE07D] px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wide text-[#43240D]">
              <Music className="h-3.5 w-3.5" />
              RADIO CAFETAL 51
            </span>
            <button
              type="button"
              onClick={() => {
                setListOpen(false);
                setExpanded(false);
              }}
              aria-label="Minimizar reproductor"
              className="rounded-full p-1 text-[#43240D] hover:bg-black/10"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <div className="p-3.5">
            {/* Tarjeta interna amarilla con la portada real */}
            <div className="flex items-center gap-3 rounded-2xl border-2 border-[#F4C95D] bg-[#FFF8DC] p-2.5">
              <img
                src={assetUrl(currentSong.cover)}
                alt={currentSong.title}
                className="h-14 w-14 shrink-0 rounded-xl border-2 border-[#5C3415] object-cover shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold text-[#43240D]">
                  {currentSong.title}
                </p>
                <p className="truncate text-xs font-bold text-[#8B572A]">
                  {currentSong.artist}
                </p>
                <p className="truncate font-hand text-sm font-bold text-[#15803D]">
                  {currentSong.dedication}
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <span className="text-[10px] font-bold text-[#8B572A] tabular-nums">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(1, duration)}
                value={Math.min(currentTime, duration)}
                onChange={(e) => seek(Number(e.target.value))}
                aria-label="Progreso de la canción"
                className="h-1.5 flex-1 cursor-pointer accent-[#8B572A]"
              />
              <span className="text-[10px] font-bold text-[#8B572A] tabular-nums">
                {formatTime(duration)}
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-1">
              <button
                type="button"
                onClick={toggleShuffle}
                aria-label="Aleatorio"
                className={`campo-btn flex h-8 w-8 items-center justify-center rounded-full ${
                  shuffle ? 'bg-[#FFE07D] text-[#43240D]' : 'bg-[#FFFDF5] text-[#5C3A21]'
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={prev}
                aria-label="Anterior"
                className="campo-btn flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF5] text-[#43240D]"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                className="campo-btn flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE07D] text-[#43240D]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Siguiente"
                className="campo-btn flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF5] text-[#43240D]"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setListOpen((v) => !v)}
                aria-label="Abrir lista de canciones"
                className={`campo-btn flex h-8 w-8 items-center justify-center rounded-full ${
                  listOpen ? 'bg-[#C8EBD4] text-[#14532D]' : 'bg-[#FFFDF5] text-[#5C3A21]'
                }`}
              >
                <ListMusic className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2.5 border-t border-dashed border-[#C08552]/40 pt-2.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                className="text-[#5C3415]"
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
                className="h-1.5 flex-1 cursor-pointer accent-[#F28FA4]"
              />
              <span className="w-8 text-right text-[11px] font-bold text-[#5C3A21] tabular-nums">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
