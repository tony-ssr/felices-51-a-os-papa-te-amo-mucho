import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Heart, Mountain, PawPrint, Users } from 'lucide-react';
import { CHIBI_STICKERS, FAMILY_MEMBERS, RURAL_PILLARS } from '../../data/family';
import { assetUrl } from '../../utils/assets';
import { CoffeeFieldCanvas } from '../effects/CoffeeFieldCanvas';
import { DraggableChibi } from '../effects/DraggableChibi';
import { Tilt3DCard } from '../effects/Tilt3DCard';

export const RootsAndFamilySection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'human' | 'pet'>('all');

  const visibleMembers = FAMILY_MEMBERS.filter((m) =>
    filter === 'all' ? true : m.kind === filter
  );

  return (
    <section
      id="raices"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#12291c_0%,#1b3c28_55%,#142a1d_100%)] px-4 py-20 sm:px-6 sm:py-24 text-emerald-50"
    >
      <CoffeeFieldCanvas theme="forest" density={34} />

      {/* Silueta sutil de cordillera sur nariñense */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-25">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0,90 C240,10 420,130 680,65 C940,5 1180,120 1440,50 L1440,0 L0,0 Z"
            fill="#0b1910"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-black/25 px-4 py-1 text-xs sm:text-sm font-semibold text-emerald-200">
            <Mountain className="h-4 w-4 text-amber-300" />
            <span>Raíces del Sur de Nariño</span>
          </span>
          <h2
            className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            La escuela del campo y el corazón de nuestra casa
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-emerald-100/85">
            Naciste entre montañas, café y trabajo honesto. Aunque la escuela te alcanzó solo hasta la primaria, la vida entera te graduó de hombre sabio, justo y trabajador.
          </p>
        </div>

        {/* Pilares de vida del papá en tarjetas 3D */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RURAL_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Tilt3DCard className="h-full" maxTilt={7}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-emerald-300/25 bg-stone-950/50 p-6 backdrop-blur-md">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-200">
                      <Coffee className="h-3.5 w-3.5" />
                      {pillar.badge}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/80">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* Chibis interactivos de la familia y mascotas */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-8 rounded-3xl border border-white/15 bg-black/25 px-6 py-6 backdrop-blur-md">
          <DraggableChibi sticker={CHIBI_STICKERS.mamaSara} sizeClass="w-32 sm:w-40" />
          <div className="max-w-md text-center">
            <p className="font-hand text-2xl sm:text-3xl text-amber-300">
              ¡Toda la casa celebra contigo!
            </p>
            <p className="mt-1 text-sm text-emerald-100/80">
              Toca o arrastra a mamá, a Sara o a nuestros cuatro animalitos para ver qué te dicen hoy.
            </p>
          </div>
          <DraggableChibi sticker={CHIBI_STICKERS.mascotas} sizeClass="w-32 sm:w-40" />
        </div>

        {/* Galería de integrantes y mascotas */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Nuestra familia y nuestros animalitos
              </h3>
              <p className="mt-1 text-sm text-emerald-100/75">
                Las personas y compañeros de cuatro patas que llenan de vida nuestra casa.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-white/15 bg-black/30 p-1 backdrop-blur-md">
              {[
                { id: 'all', label: 'Todos', icon: Heart },
                { id: 'human', label: 'Familia', icon: Users },
                { id: 'pet', label: 'Mascotas', icon: PawPrint },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as 'all' | 'human' | 'pet')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition ${
                      active
                        ? 'bg-amber-400 text-stone-950'
                        : 'text-emerald-100 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleMembers.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35 }}
                className={`group overflow-hidden rounded-3xl border bg-gradient-to-br p-4 backdrop-blur-md transition hover:-translate-y-1 ${member.accent}`}
              >
                <div className="relative h-52 overflow-hidden rounded-2xl bg-black/30">
                  <img
                    src={assetUrl(member.photoThumb)}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200 backdrop-blur-sm">
                    {member.tag}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-white leading-snug">
                  {member.name}
                </h4>
                <p className="text-xs font-semibold text-amber-300">{member.role}</p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-emerald-50/85">
                  {member.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
