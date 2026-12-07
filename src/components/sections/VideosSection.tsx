import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Film, Users } from 'lucide-react';
import { useAudioPlayer } from '../../context/AudioContext';
import { VIDEOS } from '../../data/videos';
import { assetUrl } from '../../utils/assets';
import { CoffeeFieldCanvas } from '../effects/CoffeeFieldCanvas';

export const VideosSection: React.FC = () => {
  const { pauseForVideo } = useAudioPlayer();

  return (
    <section
      id="videos"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#1c1512_0%,#291c16_50%,#191311_100%)] px-4 py-20 sm:px-6 sm:py-24 text-amber-50"
    >
      <CoffeeFieldCanvas theme="cinema" density={28} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-black/30 px-4 py-1 text-xs sm:text-sm font-semibold text-amber-200">
            <Film className="h-4 w-4 text-amber-300" />
            <span>Cine familiar en casa</span>
          </span>
          <h2
            className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            Momentos en movimiento para volver a vivir
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg text-amber-100/80">
            Tres grabaciones guardadas con el alma: tus 50 años partiendo la torta, el video del Día del Padre de 2020 y aquella tarde inolvidable jugando con Rafa y Gary.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {VIDEOS.map((video, idx) => (
            <motion.article
              key={video.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-amber-200/20 bg-black/45 p-4 shadow-2xl backdrop-blur-md"
            >
              <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-2xl bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={assetUrl(video.poster)}
                  onPlay={pauseForVideo}
                  className="h-full w-full object-contain"
                >
                  <source src={assetUrl(video.src)} type="video/mp4" />
                  Tu navegador no admite reproducción de video HTML5.
                </video>
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-300">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {video.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {video.durationLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-amber-100/80">
                    {video.description}
                  </p>
                  <p className="mt-3 rounded-2xl border border-amber-300/20 bg-amber-400/10 p-3 text-xs sm:text-sm italic leading-relaxed text-amber-100">
                    &ldquo;{video.dedication}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3">
                  <Users className="h-3.5 w-3.5 text-emerald-300" />
                  {video.people.map((person) => (
                    <span
                      key={person}
                      className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200"
                    >
                      {person}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
