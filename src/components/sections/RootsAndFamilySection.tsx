import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, Heart, Mountain, PawPrint, Quote, Users } from 'lucide-react';
import { useLightbox, type LightboxImageItem } from '../../context/LightboxContext';
import { CHIBI_STICKERS, FAMILY_MEMBERS, TIMELINE_CHAPTERS } from '../../data/family';
import { assetUrl } from '../../utils/assets';
import { DraggableChibi } from '../effects/DraggableChibi';
import { KawaiiAnimatedSticker } from '../effects/KawaiiAnimatedSticker';

export const RootsAndFamilySection: React.FC = () => {
  const { openLightbox } = useLightbox();
  const [filter, setFilter] = useState<'all' | 'human' | 'pet'>('all');

  const visibleMembers = FAMILY_MEMBERS.filter((m) =>
    filter === 'all' ? true : m.kind === filter
  );

  const memberLightboxItems: LightboxImageItem[] = visibleMembers.map((m) => ({
    id: `member-${m.id}`,
    src: m.photoFull,
    title: m.name,
    dateLabel: m.tag,
    message: m.note,
    people: [m.name],
  }));

  return (
    <section
      id="raices"
      className="bg-stripes-cafetal relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 text-[#4E2F18]"
    >
      <div className="relative z-20 mx-auto max-w-6xl">
        {/* Encabezado de Historia */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#5C3415] bg-[#D8F3DC] px-4 py-1 text-xs sm:text-sm font-display font-bold text-[#14532D] shadow-[0_3px_0_#5C3415]">
            <Mountain className="h-4 w-4" />
            <span>Tu historia desde el Sur de Nariño</span>
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-[#43240D]">
            Cómo te admiro, papá
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base sm:text-lg font-semibold leading-relaxed text-[#5C3A21]">
            Creciste en el campo trabajando con tus propias manos. Solo cursaste hasta la primaria, pero nos diste más sabiduría, valores y cariño que cualquier universidad.
          </p>
        </div>

        {/* Línea de tiempo Storybook vertical */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          {/* Eje vertical dorado */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-4 bottom-4 w-1.5 rounded-full bg-[#F4C95D] border border-[#5C3415]/40 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {TIMELINE_CHAPTERS.map((chap, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={chap.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Nodo numerado */}
                  <div className="absolute left-1 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border-[2.5px] border-[#5C3415] bg-[#FFE07D] font-display text-sm font-bold text-[#43240D] shadow-[0_3px_0_#5C3415] md:left-1/2 md:-translate-x-1/2">
                    {chap.step}
                  </div>

                  <div className={`ml-14 md:ml-0 md:w-[46%] ${isLeft ? 'md:pr-6' : 'md:pl-6'}`}>
                    <div className={`campo-card rounded-[2rem] p-5 sm:p-6 ${chap.cardBg}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-block rounded-full border-2 border-[#5C3415] bg-[#FFFDF5] px-3 py-0.5 text-xs font-display font-bold text-[#5C3A21]">
                            {chap.badge}
                          </span>
                          <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-[#43240D]">
                            {chap.title}
                          </h3>
                        </div>
                        <img
                          src={assetUrl(chap.sticker)}
                          alt={chap.stickerAlt}
                          loading="lazy"
                          className="sticker-shadow h-16 w-16 sm:h-20 sm:w-20 shrink-0 object-contain"
                        />
                      </div>

                      <p className="mt-3 text-sm sm:text-base font-semibold leading-relaxed text-[#5C3A21]">
                        {chap.body}
                      </p>

                      <div className="mt-4 rounded-2xl border-2 border-[#5C3415]/25 bg-[#FFFDF5]/90 px-4 py-3">
                        <p className="font-hand text-xl font-bold leading-snug text-[#43240D]">
                          <Quote className="mr-1.5 inline h-4 w-4 text-[#D97706]" />
                          &ldquo;{chap.quote}&rdquo;
                        </p>
                        <p className="mt-1 text-right text-xs font-bold text-[#8B572A]">
                          {chap.quoteAuthor}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Franja interactiva de chibis y stickers animados */}
        <div className="campo-card mt-16 flex flex-wrap items-center justify-center gap-6 rounded-[2rem] bg-[#FFF9DF] px-6 py-6">
          <DraggableChibi sticker={CHIBI_STICKERS.mamaSara} sizeClass="w-32 sm:w-36" />
          <div className="max-w-md text-center">
            <div className="mb-2 flex justify-center gap-3">
              <KawaiiAnimatedSticker kind="motoCampo" className="h-12 w-16" />
              <KawaiiAnimatedSticker kind="florCafeto" className="h-12 w-12" />
            </div>
            <p className="font-hand text-3xl font-bold text-[#43240D]">
              ¡Toda nuestra casa festeja contigo!
            </p>
            <p className="mt-1 text-sm font-semibold text-[#5C3A21]">
              Toca o arrastra a mi mamá, a Sara o a nuestros cuatro animalitos para ver su saludo.
            </p>
          </div>
          <DraggableChibi sticker={CHIBI_STICKERS.mascotas} sizeClass="w-32 sm:w-36" />
        </div>

        {/* Nuestra Familia y Nuestros Animalitos */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#43240D]">
                Nuestra familia y nuestros peluditos
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#5C3A21]">
                Toca cualquier foto para abrirla en grande y leer por qué somos tan felices contigo.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-2 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5] p-1.5 shadow-[0_4px_0_#5C3415]">
              {[
                { id: 'all', label: 'Todos', icon: Heart },
                { id: 'human', label: 'Familia', icon: Users },
                { id: 'pet', label: 'Animalitos', icon: PawPrint },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as 'all' | 'human' | 'pet')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-display font-bold transition ${
                      active
                        ? 'bg-[#FFE07D] text-[#43240D] border-2 border-[#5C3415]'
                        : 'text-[#5C3A21] hover:bg-[#FFF5CC]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleMembers.map((member, idx) => (
              <motion.button
                key={member.id}
                type="button"
                onClick={() => openLightbox(memberLightboxItems, idx)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`polaroid-card group relative flex flex-col rounded-3xl p-3.5 text-left transition ${member.cardBg}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-sm border border-[#5C3415]/25 ${member.tapeColor}`}
                />
                <div className="relative h-52 w-full overflow-hidden rounded-2xl border-2 border-[#5C3415] bg-[#FFFDF5]">
                  <img
                    src={assetUrl(member.photoThumb)}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded-full border-2 border-[#5C3415] bg-[#FFFDF5]/95 px-2.5 py-0.5 text-[10px] font-display font-bold text-[#43240D]">
                    {member.tag}
                  </span>
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border-2 border-[#5C3415] bg-[#FFE07D] px-2 py-0.5 text-[10px] font-bold text-[#43240D]">
                    <Expand className="h-3 w-3" />
                    Ver
                  </span>
                </div>
                <h4 className="mt-3.5 font-display text-lg font-bold text-[#43240D]">
                  {member.name}
                </h4>
                <p className="text-xs font-bold text-[#15803D]">{member.role}</p>
                <p className="mt-2 text-xs sm:text-sm font-semibold leading-relaxed text-[#5C3A21]">
                  {member.note}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
