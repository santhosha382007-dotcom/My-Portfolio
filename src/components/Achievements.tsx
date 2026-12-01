import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Trophy,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/achievements';
import { useDialogModal } from '../hooks/useDialogModal';
import { SectionHeading } from './SectionHeading';

export const Achievements: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<AchievementItem | null>(null);
  const dialogTitleId = useId();

  const dialogRef = useDialogModal(selectedItem !== null, () => {
    setSelectedItem(null);
  });

  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-t border-white/6 bg-[#0B0B0D] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[-10rem] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 // ACHIEVEMENTS"
            title="HACKATHON RECOGNITION."
            subtitle="Verified competition recognition and event documentation from my technical journey."
          />

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#D4AF37]/25 bg-[#111111] px-4 py-2 text-xs text-[#CFCBC4] lg:self-auto">
            <Trophy className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Click photo to inspect proof</span>
          </div>
        </div>

        <div className="mt-12 space-y-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                delay: idx * 0.06,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gold-card group overflow-hidden rounded-3xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Proof Image */}
                <div className="relative overflow-hidden bg-[#0A0A0C] lg:col-span-5">
                  {item.proofImage ? (
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      aria-label={`Inspect ${item.title} award photo`}
                      className="relative block h-full w-full cursor-pointer overflow-hidden text-left focus-visible:outline-offset-[-3px]"
                    >
                      <img
                        src={item.proofImage}
                        alt={item.proofImageAlt}
                        width={1024}
                        height={768}
                        loading="lazy"
                        decoding="async"
                        className="motion-scale-img aspect-[4/3] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent"
                      />
                      <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#080808]/85 px-3 py-1.5 text-xs font-medium text-[#F2D68A] backdrop-blur-md">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Proof</span>
                      </span>
                    </button>
                  ) : (
                    <div className="flex aspect-[4/3] h-full items-center justify-center bg-[#121214] p-8 text-center">
                      <Award className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                    </div>
                  )}
                </div>

                {/* Achievement Details */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-3 py-1 text-[11px] font-medium tracking-wider text-[#F2D68A] uppercase">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.category}
                      </span>
                      <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#A6A6A6]">
                        <Calendar className="h-3.5 w-3.5 text-[#E02035]" aria-hidden="true" />
                        {item.date}
                      </span>
                    </div>

                    <h3 className="font-display mt-4 text-2xl font-bold text-[#F5F2ED] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#D4AF37]">
                      {item.issuer}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#D8D4CE] sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/8 pt-4">
                      {item.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-xs text-[#CFCBC4] sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#E02035]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
                    {item.proofImage && (
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-gradient-to-r from-[#A30F20]/85 to-[#7A0B18] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F5F2ED] transition-all duration-200 hover:border-[#F2D68A] hover:from-[#E02035] hover:to-[#A30F20]"
                      >
                        <Maximize2 className="h-3.5 w-3.5 text-[#F2D68A]" aria-hidden="true" />
                        <span>Inspect Event Photo</span>
                      </button>
                    )}

                    {item.verificationUrl && (
                      <a
                        href={item.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2D68A] hover:underline"
                      >
                        <span>Verify Achievement</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Native <dialog> Proof Photo Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="aathiaa-dialog"
      >
        {selectedItem && (
          <div className="glass-panel overflow-hidden rounded-3xl border border-[#D4AF37]/35 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#D4AF37] uppercase">
                  {selectedItem.code} • {selectedItem.category}
                </p>
                <h1
                  id={dialogTitleId}
                  className="font-display mt-1 text-lg font-bold text-[#F5F2ED] sm:text-xl"
                >
                  {selectedItem.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close achievement proof"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#0A0A0C] text-[#F5F2ED] transition-colors hover:border-[#F2D68A] hover:text-[#F2D68A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {selectedItem.proofImage && (
                <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#080808]">
                  <img
                    src={selectedItem.proofImage}
                    alt={selectedItem.proofImageAlt}
                    className="max-h-[60vh] w-full object-contain"
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-[#D8D4CE]">
                {selectedItem.summary}
              </p>

              <div className="mt-6 flex justify-end">
                <form method="dialog">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl border border-white/15 bg-[#121214] px-5 py-2.5 text-sm font-medium text-[#F5F2ED] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F2D68A]"
                  >
                    Close
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
