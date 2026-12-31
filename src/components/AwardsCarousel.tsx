import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronDown, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  type CertificateItem,
} from '../data/portfolioData';

interface AwardsCarouselProps {
  onPreview: (cert: CertificateItem) => void;
}

export function AwardsCarousel({ onPreview }: AwardsCarouselProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeCatId, setActiveCatId] = useState(CERTIFICATE_CATEGORIES[0].id);
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeCat =
    CERTIFICATE_CATEGORIES.find((c) => c.id === activeCatId) ??
    CERTIFICATE_CATEGORIES[0];

  const items = activeCat.items;
  const total = items.length;

  const handleSelectCat = (id: string) => {
    setActiveCatId(id);
    setSlideIndex(0);
    setDirection(1);
  };

  const paginate = (dir: number) => {
    setDirection(dir);
    setSlideIndex((prev) => (prev + dir + total) % total);
  };

  const orderedItems = items.map((_, offset) => items[(slideIndex + offset) % total]);

  return (
    <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F3F5F8] transition-all">
      {/* Compact Collapsed Summary Strip */}
      <div className="flex flex-col justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-start gap-3 sm:items-center">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0066CC] shadow-xs ring-1 ring-black/[0.06]">
            <Award className="h-4 w-4" />
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="text-sm font-bold tracking-tight text-[#14171F]">
              8 项国家级竞赛荣誉
            </span>
            <span className="rounded-full bg-[#0066CC]/10 px-2 py-0.5 text-[11px] font-bold text-[#0066CC]">
              分类归档
            </span>
            <span className="text-xs text-[#5C6370]">
              2025 ROBOCON（<strong className="font-bold text-[#14171F]">3项</strong>）· 2026 ROBOCON（<strong className="font-bold text-[#14171F]">3项</strong>）· “高教杯”成图大赛（<strong className="font-bold text-[#14171F]">2项</strong>）
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-4 py-1.5 text-xs font-bold transition sm:self-center cursor-pointer ${
            expanded
              ? 'bg-[#161920] text-white hover:bg-[#242936]'
              : 'bg-white text-[#0066CC] shadow-xs ring-1 ring-black/10 hover:bg-[#0066CC] hover:text-white'
          }`}
        >
          <span>{expanded ? '收起证书' : '展开分类证书'}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Expandable Categorized Carousel */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/[0.07] bg-white/80"
          >
            <div className="px-5 py-4 sm:px-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="segmented-dock inline-flex flex-wrap items-center gap-1 rounded-xl p-1">
                  {CERTIFICATE_CATEGORIES.map((cat) => {
                    const active = cat.id === activeCat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCat(cat.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                          active
                            ? 'bg-[#161920] text-white shadow-xs'
                            : 'text-[#5C6370] hover:bg-white/70 hover:text-[#14171F]'
                        }`}
                      >
                        <span>{cat.shortLabel}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.2 font-mono-tech text-[10px] font-bold ${
                            active
                              ? 'bg-[#0071E3] text-white'
                              : 'bg-black/[0.07] text-[#5C6370]'
                          }`}
                        >
                          {cat.items.length}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="hidden text-xs font-medium text-[#5C6370] md:inline">
                    {activeCat.summary}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => paginate(-1)}
                      aria-label="向左滑动证书"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-black/12 bg-white text-[#14171F] shadow-xs transition hover:border-[#0066CC] hover:bg-[#0066CC] hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => paginate(1)}
                      aria-label="向右滑动证书"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-black/12 bg-white text-[#14171F] shadow-xs transition hover:border-[#0066CC] hover:bg-[#0066CC] hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.div
                    key={`${activeCat.id}-${slideIndex}`}
                    custom={direction}
                    initial={{ x: direction > 0 ? 56 : -56, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: direction > 0 ? -56 : 56, opacity: 0 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className={`grid grid-cols-1 gap-4 ${
                      total === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                    }`}
                  >
                    {orderedItems.map((cert) => (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => onPreview(cert)}
                        className="precision-card group overflow-hidden rounded-2xl text-left cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEEF2]">
                          <img
                            src={cert.image.replace('/certs/', '/certs/thumb-')}
                            alt={cert.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                          <span
                            className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-xs ${
                              cert.highlight
                                ? 'bg-[#0066CC] text-white'
                                : 'bg-[#161920]/85 text-white'
                            }`}
                          >
                            {cert.level}
                          </span>
                          <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#14171F] opacity-0 shadow-sm transition group-hover:opacity-100">
                            <ZoomIn className="h-4 w-4" />
                          </span>
                        </div>
                        <div className="px-4 py-2.5">
                          <div className="line-clamp-1 text-xs font-bold text-[#14171F]">
                            {cert.title}
                          </div>
                          <div className="mt-0.5 flex items-center justify-between text-[11px] text-[#5C6370]">
                            <span className="truncate pr-2">{cert.event}</span>
                            <span className="shrink-0 font-mono-tech">{cert.year}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

