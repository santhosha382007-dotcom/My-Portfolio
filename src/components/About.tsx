import React from 'react';
import { motion } from 'framer-motion';
import { Compass, GraduationCap } from 'lucide-react';
import aboutPortrait from '../assets/about-portrait.png';
import { JOURNEY_ENTRIES } from '../data/experience';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export const About: React.FC = () => {
  const { about } = PROFILE;
  const educationEntries = JOURNEY_ENTRIES.filter(
    (entry) => entry.category === 'Education',
  );

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/6 bg-[#0B0B0D] py-24 sm:py-28"
    >
      {/* Subtle Crimson Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-10rem] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(163,15,32,0.2)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={about.sectionLabel} title={about.heading} />

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Portrait */}
          <motion.div
            initial={{ opacity: 1, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-transparent p-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-2xl bg-[radial-gradient(circle_at_30%_35%,rgba(163,15,32,0.32)_0%,transparent_58%),radial-gradient(circle_at_75%_25%,rgba(212,175,55,0.22)_0%,transparent_55%)] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-2xl bg-transparent pt-4">
                <img
                  src={aboutPortrait}
                  alt="Santhosh A. dressed in a dark blazer and white shirt"
                  width={526}
                  height={807}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto aspect-[4/5] w-full object-contain object-bottom drop-shadow-[0_18px_32px_rgba(0,0,0,0.55)] drop-shadow-[0_0_24px_rgba(212,175,55,0.16)]"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Short Personal Introduction & Learning Focus */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={{ opacity: 1, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-base leading-relaxed text-[#D8D4CE] sm:text-lg"
            >
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Concise Focus Snapshot */}
            <motion.div
              initial={{ opacity: 1, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="gold-card rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#E02035]" aria-hidden="true" />
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
                  Education &amp; Focus Snapshot
                </h3>
              </div>

              <dl className="divide-y divide-white/8">
                {about.currentFocus.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <dt className="font-mono-tech w-44 shrink-0 text-xs tracking-wider text-[#D4AF37] uppercase">
                      {item.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#D8D4CE]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>

        {/* Horizontal Education Cards (Left to Right: College & School with Institute Background Photos) */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              Academic Education
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {educationEntries.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  delay: idx * 0.05,
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="gold-card group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-2xl border border-[#D4AF37]/35 p-5"
              >
                {edu.backgroundImage && (
                  <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                    <img
                      src={edu.backgroundImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="motion-scale-img h-full w-full object-cover object-center opacity-55 brightness-75 contrast-105 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/78 to-[#080808]/68"
                    />
                  </div>
                )}

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#A30F20]/35 text-[#F2D68A] backdrop-blur-sm">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech rounded-full border border-[#D4AF37]/35 bg-[#080808]/75 px-3 py-1 text-[11px] tracking-wider text-[#F2D68A] uppercase backdrop-blur-sm">
                    {edu.period}
                  </span>
                </div>

                <div className="relative z-10 mt-4">
                  <h4 className="font-display text-sm font-bold leading-snug text-[#F5F2ED] sm:text-base">
                    {edu.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#D8D4CE] sm:text-sm">
                    {edu.organization}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
