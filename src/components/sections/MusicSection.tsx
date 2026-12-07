import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Disc3,
  Heart,
  Music2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAudioPlayer } from '../../context/AudioContext';
import { CHIBI_STICKERS } from '../../data/family';
import { formatTime } from '../../utils/assets';
import { CoffeeFieldCanvas } from '../effects/CoffeeFieldCanvas';
import { DraggableChibi } from '../effects/DraggableChibi';

export const MusicSection: React.FC = () => {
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
    repeatMode,
    bands,
    togglePlay,
    next,
    prev,
    selectTrack,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
  } = useAudioPlayer();

  const [query, setQuery] = useState('');

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return songs;
    return songs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.genreTag.toLowerCase().includes(q)
    );
  }, [songs, query]);

  return (
    <section
      id="musica"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#1a1326_0%,#251835_50%,#14111c_100%)] px-4 py-20 sm:px-6 sm:py-24 text-amber-50"
    >
      <CoffeeFieldCanvas theme="twilight" density={34} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/35 bg-black/30 px-4 py-1 text-xs sm:text-sm font-semibold text-violet-200">
            <Music2 className="h-4 w-4 text-amber-300" />
            <span>29 canciones elegidas con el corazón</span>
          </span>
          <h2
            className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            La banda sonora de nuestro orgullo
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-violet-100/80">
            Cada canción de esta lista habla de ti, papá. Reprodúcela desde aquí en grande o llévala sonando en el reproductor pequeño abajo a la izquierda mientras recorres toda la página.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Panel izquierdo: Tocadiscos 3D, ecualizador y controles completos */}
          <div className="min-w-0 w-full lg:col-span-5 flex flex-col justify-between rounded-3xl border border-white/15 bg-black/45 p-5 sm:p-7 shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="flex flex-col items-center text-center">
              {/* Disco de vinilo giratorio */}
              <div className="relative flex h-48 w-48 items-center justify-center">
                <div
                  className={`relative flex h-44 w-44 items-center justify-center rounded-full border-4 border-amber-300/40 bg-[radial-gradient(circle,#262626_0%,#111_55%,#000_100%)] shadow-[0_16px_45px_rgba(0,0,0,0.65)] ${
                    isPlaying ? 'animate-vinyl' : 'animate-vinyl-paused'
                  }`}
                >
                  <div className="absolute inset-3 rounded-full border border-white/10" />
                  <div className="absolute inset-7 rounded-full border border-white/10" />
                  <div className="absolute inset-11 rounded-full border border-white/10" />
                  <div
                    className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-amber-200/70 text-stone-950 shadow-inner"
                    style={{ backgroundColor: currentSong.accentColor }}
                  >
                    <span className="font-display text-base font-extrabold">51</span>
                    <span className="text-[9px] font-bold uppercase">Papá</span>
                  </div>
                </div>
                <Disc3 className="absolute -right-2 -top-2 h-7 w-7 text-amber-300/70" />
              </div>

              {/* Barras del ecualizador */}
              <div
                aria-hidden="true"
                className="mt-5 flex h-10 items-end justify-center gap-1.5"
              >
                {bands.map((val, idx) => (
                  <span
                    key={idx}
                    className="w-1.5 rounded-full transition-[height] duration-75"
                    style={{
                      height: `${Math.max(16, Math.round(val * 100))}%`,
                      backgroundColor: currentSong.accentColor,
                      opacity: isPlaying ? 0.95 : 0.4,
                    }}
                  />
                ))}
              </div>

              <span className="mt-4 rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-amber-200">
                Pista {currentSong.trackNumber} de {songs.length} · {currentSong.genreTag}
              </span>

              <h3 className="mt-2 max-w-full break-words font-display text-xl sm:text-2xl font-bold text-white">
                {currentSong.title}
              </h3>
              <p className="text-sm font-medium text-violet-200/90">
                {currentSong.artist} {currentSong.year ? `· ${currentSong.year}` : ''}
              </p>

              <p className="mt-4 rounded-2xl border border-amber-300/20 bg-amber-400/10 p-3.5 text-sm leading-relaxed text-amber-100">
                <Heart className="mr-1.5 inline h-4 w-4 fill-rose-400 text-rose-400" />
                {currentSong.dedication}
              </p>
            </div>

            {/* Barra de progreso y botones */}
            <div className="mt-6 w-full min-w-0">
              <div className="flex items-center justify-between text-xs font-medium text-violet-200/80 tabular-nums">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.max(1, duration)}
                value={Math.min(currentTime, duration)}
                onChange={(e) => seek(Number(e.target.value))}
                aria-label="Progreso de la canción"
                className="mt-1.5 h-2 w-full cursor-pointer accent-amber-400"
              />

              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={toggleShuffle}
                  aria-label={shuffle ? 'Desactivar aleatorio' : 'Activar aleatorio'}
                  title="Aleatorio"
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition active:scale-95 ${
                    shuffle ? 'bg-amber-400 text-stone-950' : 'bg-white/10 text-violet-100 hover:bg-white/20'
                  }`}
                >
                  <Shuffle className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={prev}
                  aria-label="Canción anterior"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 active:scale-95"
                >
                  <SkipBack className="h-5 w-5" />
                </button>

                <motion.button
                  type="button"
                  onClick={togglePlay}
                  whileTap={{ scale: 0.92 }}
                  aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-stone-950 shadow-xl transition hover:brightness-105"
                >
                  {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="ml-0.5 h-6 w-6" />}
                </motion.button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Siguiente canción"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 active:scale-95"
                >
                  <SkipForward className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={cycleRepeat}
                  aria-label={`Modo repetición: ${repeatMode}`}
                  title={`Repetición: ${repeatMode === 'all' ? 'Toda la lista' : repeatMode === 'one' ? 'Repetir una' : 'Apagada'}`}
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition active:scale-95 ${
                    repeatMode !== 'off'
                      ? 'bg-emerald-400 text-stone-950'
                      : 'bg-white/10 text-violet-100 hover:bg-white/20'
                  }`}
                >
                  {repeatMode === 'one' ? <Repeat1 className="h-4 w-4" /> : <Repeat className="h-4 w-4" />}
                </button>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                  className="text-amber-300 transition hover:text-amber-200"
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
                  aria-label="Volumen de música"
                  className="h-1.5 w-full cursor-pointer accent-emerald-400"
                />
                <span className="w-9 text-right text-xs text-violet-200/80 tabular-nums">
                  {Math.round((isMuted ? 0 : volume) * 100)}%
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <DraggableChibi sticker={CHIBI_STICKERS.papaMusica} sizeClass="w-28" />
            </div>
          </div>

          {/* Panel derecho: Lista completa de las 29 dedicatorias */}
          <div className="min-w-0 w-full lg:col-span-7 flex flex-col rounded-3xl border border-white/15 bg-black/45 p-4 sm:p-6 shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Lista completa ({songs.length} dedicatorias)
                </h3>
                <p className="text-xs text-violet-200/75">
                  Toca cualquier canción para escucharla y leer por qué te la dedico.
                </p>
              </div>

              <div className="relative w-full sm:w-auto">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-200/60" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar canción o artista..."
                  aria-label="Buscar canción o artista"
                  className="w-full sm:w-60 rounded-full border border-white/15 bg-white/10 py-2 pl-9 pr-4 text-xs sm:text-sm text-white placeholder:text-violet-200/50 focus:border-amber-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 max-h-[540px] space-y-2 overflow-y-auto pr-1">
              {filteredSongs.map((song) => {
                const realIdx = songs.findIndex((s) => s.id === song.id);
                const active = realIdx === currentIndex;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => selectTrack(realIdx, true)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] ${
                      active
                        ? 'border-amber-300/60 bg-gradient-to-r from-amber-400/20 to-violet-500/20 shadow-md'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                        active ? 'bg-amber-400 text-stone-950' : 'bg-white/10 text-amber-200'
                      }`}
                    >
                      {active && isPlaying ? <Pause className="h-3.5 w-3.5" /> : song.trackNumber}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate font-semibold text-sm sm:text-base text-white">
                          {song.title}
                        </h4>
                        <span className="shrink-0 text-xs text-violet-200/75 tabular-nums">
                          {formatTime(song.durationSec)}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-amber-200/90">
                        {song.artist} · {song.genreTag}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-violet-100/75">
                        {song.dedication}
                      </p>
                    </div>
                  </button>
                );
              })}

              {filteredSongs.length === 0 && (
                <p className="py-8 text-center text-sm text-violet-200/75">
                  No hay canciones que coincidan con &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
