import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, LayoutGrid, Clock } from 'lucide-react';
import { ACTS, SLIDES } from '../data/deckConfig';
import { EASE_SCI } from '../utils/motion';

export default function OverviewModal({ isOpen, onClose, currentSlideId, onSelectSlide }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  const actGroups = [1, 2, 3].map((actNum) => ({
    act: ACTS[actNum],
    slides: SLIDES.filter((s) => s.act === actNum),
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_SCI }}
          onClick={onClose}
          className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-5"
          style={{
            backgroundColor: 'rgba(30, 27, 75, 0.28)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_SCI }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[calc(100vh-32px)] w-full max-w-[1260px] flex-col overflow-hidden rounded-2xl p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 24px 60px -15px rgba(30, 27, 75, 0.25)',
            }}
          >
            {/* Header */}
            <div
              className="mb-3 flex shrink-0 items-center justify-between pb-2.5"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--accent-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <LayoutGrid size={16} />
                </div>
                <div>
                  <h2
                    className="font-display text-base font-bold leading-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Deck Overview — 21 Slides
                  </h2>
                  <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    Click any card to jump directly <span className="hidden sm:inline">· Press <span className="font-mono-sci font-semibold">O</span> or <span className="font-mono-sci font-semibold">Esc</span> to close</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close overview"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* 3 Act Sections */}
            <div className="flex flex-1 flex-col justify-between gap-2.5 overflow-y-auto pr-0.5">
              {actGroups.map(({ act, slides }) => (
                <div key={act.id} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: act.accentPrimary }}
                      />
                      <span
                        className="font-mono-sci text-[11px] font-semibold tracking-wider"
                        style={{ color: act.accentPrimary }}
                      >
                        {act.shortLabel}
                      </span>
                      <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                        — {act.title}
                      </span>
                    </div>
                    <span className="font-mono-sci text-[10.5px]" style={{ color: 'var(--text-secondary)' }}>
                      Slides {act.range[0]}–{act.range[1]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {slides.map((slide) => {
                      const isActive = slide.id === currentSlideId;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => {
                            onSelectSlide(slide.id);
                            onClose();
                          }}
                          className="group flex cursor-pointer flex-col justify-between rounded-xl px-2.5 py-2 text-left transition-all hover:-translate-y-0.5"
                          style={{
                            backgroundColor: isActive ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                            border: isActive
                              ? '1.5px solid var(--accent-primary)'
                              : '1px solid var(--border-subtle)',
                            boxShadow: isActive ? '0 4px 14px -4px rgba(67, 56, 202, 0.18)' : 'none',
                          }}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className="font-mono-sci text-[10px] font-semibold"
                              style={{
                                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                              }}
                            >
                              {String(slide.id).padStart(2, '0')}
                            </span>
                            <span
                              className="font-mono-sci inline-flex items-center gap-1 text-[9.5px]"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              <Clock size={9} />
                              {slide.durationMin}m
                            </span>
                          </div>
                          <div
                            className="mt-1 line-clamp-2 text-[11.5px] font-semibold leading-snug"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {slide.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
