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
import { assetUrl, formatTime } from '../../utils/assets';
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
      className="relative overflow-hidden bg-gradient-to-b from-[#E8F8EE] via-[#FFFDF5] to-[#FFF4CC] px-4 py-20 sm:px-6 sm:py-24 text-[#4E2F18]"
    >
      <div className="relative z-20 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415] bg-[#C8EBD4] px-4 py-1 text-xs sm:text-sm font-display font-bold text-[#14532D] shadow-[0_3px_0_#5C3415]">
            <Music2 className="h-4 w-4" />
            <span>Radio Cafetal · 29 dedicatorias con sus portadas</span>
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-[#43240D]">
            Las canciones que hablan por mí 🎧💚
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg font-semibold text-[#5C3A21]">
            Cada una de estas 29 canciones guarda algo de lo mucho que te quiero y de lo orgulloso que me siento de ser tu hijo.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Panel izquierdo: Portada real + vinilo asomando + controles */}
          <div className="min-w-0 w-full lg:col-span-5">
            <div className="campo-card flex h-full flex-col justify-between rounded-[2rem] bg-[#FFFDF5] p-5 sm:p-7">
              <div className="flex flex-col items-center text-center">
                {/* Portada real con vinilo girando detrás */}
                <div className="relative flex items-center justify-center py-2">
                  <div
                    aria-hidden="true"
                    className={`absolute -right-8 flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-full border-2 border-[#5C3415] bg-[#43240D] shadow-md ${
                      isPlaying ? 'animate-vinyl' : 'animate-vinyl-paused'
                    }`}
                  >
                    <div className="h-24 w-24 rounded-full border border-[#FFE07D]/30" />
                    <div
                      className="absolute flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#5C3415]"
                      style={{ backgroundColor: currentSong.accentColor }}
                    >
                      <Disc3 className="h-5 w-5 text-[#43240D]" />
                    </div>
                  </div>

                  <div className="relative z-10 h-44 w-44 sm:h-48 sm:w-48 overflow-hidden rounded-3xl border-[3px] border-[#5C3415] bg-[#FFF5CC] shadow-[0_6px_0_#5C3415]">
                    <img
                      src={assetUrl(currentSong.cover)}
                      alt={`Portada de ${currentSong.title}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Ecualizador colorido en vivo */}
                <div aria-hidden="true" className="mt-5 flex h-9 items-end justify-center gap-1.5">
                  {bands.map((val, idx) => (
                    <span
                      key={idx}
                      className="w-1.5 rounded-full border border-[#5C3415]/40 transition-[height] duration-75"
                      style={{
                        height: `${Math.max(18, Math.round(val * 100))}%`,
                        backgroundColor: idx % 3 === 0 ? '#FFE07D' : idx % 3 === 1 ? '#52B788' : '#F28FA4',
                        opacity: isPlaying ? 1 : 0.45,
                      }}
                    />
                  ))}
                </div>

                <span className="mt-4 rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-3 py-0.5 text-xs font-display font-bold text-[#43240D]">
                  Pista {currentSong.trackNumber} de {songs.length} · {currentSong.genreTag}
                </span>

                <h3 className="mt-2.5 max-w-full break-words font-display text-xl sm:text-2xl font-bold text-[#43240D]">
                  {currentSong.title}
                </h3>
                <p className="text-sm font-bold text-[#8B572A]">
                  {currentSong.artist} {currentSong.year ? `· ${currentSong.year}` : ''}
                </p>

                <div className="mt-4 rounded-2xl border-2 border-[#5C3415]/25 bg-[#FFF9DF] p-3.5 text-sm font-semibold leading-relaxed text-[#5C3A21]">
                  <Heart className="mr-1.5 inline h-4 w-4 fill-[#E11D48] text-[#E11D48]" />
                  {currentSong.dedication}
                </div>
              </div>

              {/* Barra de progreso y botones */}
              <div className="mt-6 w-full min-w-0">
                <div className="flex items-center justify-between text-xs font-bold text-[#8B572A] tabular-nums">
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
                  className="mt-1.5 h-2 w-full cursor-pointer accent-[#8B572A]"
                />

                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={toggleShuffle}
                    aria-label={shuffle ? 'Desactivar aleatorio' : 'Activar aleatorio'}
                    title="Aleatorio"
                    className={`campo-btn flex h-10 w-10 items-center justify-center rounded-full ${
                      shuffle ? 'bg-[#FFE07D] text-[#43240D]' : 'bg-[#FFFDF5] text-[#5C3A21]'
                    }`}
                  >
                    <Shuffle className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Canción anterior"
                    className="campo-btn flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF5] text-[#43240D]"
                  >
                    <SkipBack className="h-5 w-5" />
                  </button>

                  <motion.button
                    type="button"
                    onClick={togglePlay}
                    whileTap={{ scale: 0.92 }}
                    aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
                    className="campo-btn flex h-14 w-14 items-center justify-center rounded-full bg-[#FFE07D] text-[#43240D]"
                  >
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="ml-0.5 h-6 w-6" />}
                  </motion.button>

                  <button
                    type="button"
                    onClick={next}
                    aria-label="Siguiente canción"
                    className="campo-btn flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFDF5] text-[#43240D]"
                  >
                    <SkipForward className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={cycleRepeat}
                    aria-label={`Modo repetición: ${repeatMode}`}
                    title={`Repetición: ${repeatMode === 'all' ? 'Toda la lista' : repeatMode === 'one' ? 'Repetir una' : 'Apagada'}`}
                    className={`campo-btn flex h-10 w-10 items-center justify-center rounded-full ${
                      repeatMode !== 'off' ? 'bg-[#C8EBD4] text-[#14532D]' : 'bg-[#FFFDF5] text-[#5C3A21]'
                    }`}
                  >
                    {repeatMode === 'one' ? <Repeat1 className="h-4 w-4" /> : <Repeat className="h-4 w-4" />}
                  </button>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl border-2 border-[#5C3415]/25 bg-[#FFF5CC] px-3.5 py-2">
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
                    aria-label="Volumen de música"
                    className="h-2 w-full cursor-pointer accent-[#F28FA4]"
                  />
                  <span className="w-9 text-right text-xs font-bold text-[#43240D] tabular-nums">
                    {Math.round((isMuted ? 0 : volume) * 100)}%
                  </span>
                </div>
              </div>

              <div className="mt-5 flex justify-center">
                <DraggableChibi sticker={CHIBI_STICKERS.papaMusica} sizeClass="w-28" />
              </div>
            </div>
          </div>

          {/* Panel derecho: Lista de 29 canciones con portadas reales */}
          <div className="min-w-0 w-full lg:col-span-7">
            <div className="campo-card flex h-full flex-col rounded-[2rem] bg-[#FFFDF5] p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-dashed border-[#C08552]/40 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#43240D]">
                    Disco para Papá ({songs.length} dedicatorias)
                  </h3>
                  <p className="text-xs font-semibold text-[#8B572A]">
                    Toca cualquier portada para escuchar la canción y leer lo que significa para mí.
                  </p>
                </div>

                <div className="relative w-full sm:w-auto">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B572A]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar canción o artista..."
                    aria-label="Buscar canción o artista"
                    className="w-full sm:w-60 rounded-full border-2 border-[#5C3415] bg-[#FFF9DF] py-2 pl-9 pr-4 text-xs sm:text-sm font-bold text-[#43240D] placeholder:text-[#8B572A]/70 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 max-h-[580px] space-y-2.5 overflow-y-auto pr-1">
                {filteredSongs.map((song) => {
                  const realIdx = songs.findIndex((s) => s.id === song.id);
                  const active = realIdx === currentIndex;
                  return (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => selectTrack(realIdx, true)}
                      className={`flex w-full items-start gap-3 rounded-2xl border-2 p-3 text-left transition active:scale-[0.99] ${
                        active
                          ? 'border-[#5C3415] bg-[#FFE07D] shadow-[0_4px_0_#5C3415]'
                          : 'border-[#5C3415]/25 bg-[#FFF9DF] hover:bg-[#FFF5CC]'
                      }`}
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-[#5C3415] bg-[#FFFDF5]">
                        <img
                          src={assetUrl(song.cover)}
                          alt={song.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-0.5 top-0.5 rounded bg-[#43240D]/85 px-1 text-[10px] font-bold text-[#FFE07D]">
                          {song.trackNumber}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="truncate font-display text-sm sm:text-base font-bold text-[#43240D]">
                            {song.title}
                          </h4>
                          <span className="shrink-0 text-xs font-bold text-[#8B572A] tabular-nums">
                            {formatTime(song.durationSec)}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-[#15803D]">
                          {song.artist} · {song.genreTag}
                        </p>
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-[#5C3A21]">
                          {song.dedication}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {filteredSongs.length === 0 && (
                  <p className="py-8 text-center text-sm font-bold text-[#8B572A]">
                    No hay canciones que coincidan con &ldquo;{query}&rdquo;.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
