import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';
import {
  JOURNEY_ENTRIES,
  type JourneyCategory,
} from '../data/experience';
import { SectionHeading } from './SectionHeading';

const CATEGORY_FILTERS: Array<'All' | JourneyCategory> = [
  'All',
  'Internship',
  'Education',
];

const CATEGORY_ICONS: Record<
  JourneyCategory,
  React.ComponentType<{ className?: string }>
> = {
  Education: GraduationCap,
  Internship: Briefcase,
};

export const Experience: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | JourneyCategory>('All');

  const filteredEntries =
    selectedCategory === 'All'
      ? JOURNEY_ENTRIES
      : JOURNEY_ENTRIES.filter((entry) => entry.category === selectedCategory);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-white/6 bg-[#080808] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-12rem] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 // EDUCATION & EXPERIENCE"
            title="ACADEMIC &amp; INTERNSHIP TIMELINE."
            subtitle="Concise overview of my internship experience, undergraduate engineering degree, and school education."
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter timeline entries"
          className="mt-10 flex flex-wrap gap-2"
        >
          {CATEGORY_FILTERS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 sm:text-sm ${
                  active
                    ? 'border-[#D4AF37]/70 bg-gradient-to-r from-[#A30F20]/45 to-[#1B1510] text-[#F2D68A] shadow-[0_0_20px_rgba(212,175,55,0.16)]'
                    : 'border-white/10 bg-[#111111]/80 text-[#A6A6A6] hover:border-[#D4AF37]/35 hover:text-[#F5F2ED]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-gradient-to-b from-[#D4AF37] via-[#A30F20]/75 to-white/10 md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-8 md:space-y-10">
            {filteredEntries.map((entry, idx) => {
              const Icon = CATEGORY_ICONS[entry.category];
              const isLeft = idx % 2 === 0;

              return (
                <motion.li
                  key={entry.id}
                  initial={{ opacity: 1, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    delay: idx * 0.05,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
                >
                  {/* Timeline Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-[#F2D68A] bg-gradient-to-br from-[#A30F20] to-[#1A130D] text-[#F2D68A] shadow-[0_0_22px_rgba(212,175,55,0.45)] md:left-1/2"
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Card Container */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-8'
                        : 'md:col-start-2 md:pl-8'
                    }`}
                  >
                    <article className="gold-card group relative overflow-hidden rounded-2xl border-[#D4AF37]/38 p-6 transition-all duration-300 hover:border-[#D4AF37]/65">
                      {/* Institute Background Image for Education Cards */}
                      {entry.backgroundImage && (
                        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                          <img
                            src={entry.backgroundImage}
                            alt=""
                            aria-hidden="true"
                            className="motion-scale-img h-full w-full object-cover object-center opacity-60 brightness-[0.8] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-75"
                            loading="lazy"
                            decoding="async"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-b from-[#080808]/78 via-[#080808]/68 to-[#080808]/88"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-r from-[#080808]/82 via-transparent to-[#080808]/60"
                          />
                        </div>
                      )}

                      <div className="relative z-10 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/12 px-3 py-1 text-[11px] font-medium tracking-wider text-[#F2D68A] uppercase">
                              {entry.category}
                            </span>

                            <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#CFCBC4]">
                              <Calendar className="h-3.5 w-3.5 text-[#E02035]" aria-hidden="true" />
                              {entry.period}
                            </span>
                          </div>

                          <h3 className="font-display mt-4 text-lg font-bold text-[#F5F2ED] sm:text-xl">
                            {entry.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#D4AF37]">
                            {entry.organization}
                          </p>

                          {entry.badge && (
                            <div className="mt-3">
                              <span className="font-mono-tech inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-gradient-to-r from-[#A30F20]/30 to-[#D4AF37]/15 px-3 py-1 text-xs font-semibold text-[#F2D68A]">
                                {entry.badge}
                              </span>
                            </div>
                          )}

                          <p className="mt-3 text-sm leading-relaxed text-[#CFCBC4]">
                            {entry.description}
                          </p>
                        </div>

                        {entry.highlights.length > 0 && (
                          <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                            {entry.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-xs text-[#D8D4CE] sm:text-[13px]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E02035]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
