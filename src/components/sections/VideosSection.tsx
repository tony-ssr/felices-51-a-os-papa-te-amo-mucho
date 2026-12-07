import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Film, Users } from 'lucide-react';
import { useAudioPlayer } from '../../context/AudioContext';
import { VIDEOS } from '../../data/videos';
import { assetUrl } from '../../utils/assets';
import { NarinoHillsScenery } from '../effects/NatureScenery';

const CARD_TINTS = ['bg-[#FFFDF5]', 'bg-[#FFF9DF]', 'bg-[#EDF9F1]'];

export const VideosSection: React.FC = () => {
  const { pauseForVideo } = useAudioPlayer();

  return (
    <section
      id="videos"
      className="bg-stripes-atardecer relative overflow-hidden px-4 pb-32 pt-20 sm:px-6 sm:pb-40 sm:pt-24 text-[#4E2F18]"
    >
      <NarinoHillsScenery variant="warm" />

      <div className="relative z-20 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-4 py-1 text-xs sm:text-sm font-display font-bold text-[#43240D] shadow-[0_3px_0_#5C3415]">
            <Film className="h-4 w-4" />
            <span>Nuestros videos en casa</span>
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-[#43240D]">
            Momentos vivos para volver a ver 🎬
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg font-semibold text-[#5C3A21]">
            Tres grabaciones que guardo con el alma: tus 50 años partiendo la torta, el video que te hice en 2020 y aquella tarde contigo y mi mamá grabando a Rafa y a Gary.
          </p>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {VIDEOS.map((video, idx) => (
            <motion.article
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`campo-card flex flex-col rounded-[2rem] p-4 ${CARD_TINTS[idx % CARD_TINTS.length]}`}
            >
              <div className="relative flex h-76 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#5C3415] bg-[#43240D]">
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
                  <div className="flex flex-wrap items-center gap-2 text-xs font-display font-bold text-[#43240D]">
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-2.5 py-0.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {video.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#5C3415] bg-[#FAD0D8] px-2.5 py-0.5">
                      <Clock className="h-3.5 w-3.5" />
                      {video.durationLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[#43240D]">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C3A21]">
                    {video.description}
                  </p>
                  <p className="mt-3 rounded-2xl border-2 border-[#5C3415]/25 bg-[#FFFDF5] p-3 font-hand text-xl font-bold leading-snug text-[#43240D]">
                    &ldquo;{video.dedication}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t-2 border-dashed border-[#C08552]/40 pt-3">
                  <Users className="h-4 w-4 text-[#15803D]" />
                  {video.people.map((person) => (
                    <span
                      key={person}
                      className="rounded-full border border-[#5C3415]/30 bg-[#EDF9F1] px-2.5 py-0.5 text-[11px] font-bold text-[#14532D]"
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
