import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  BookOpen,
  Timer,
  MousePointerClick,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { DECK_META } from '../data/deckConfig';
import { EASE_SCI } from '../utils/motion';

const TOTAL_SECONDS = DECK_META.totalDurationMin * 60;

function formatClock(sec) {
  const clamped = Math.max(0, sec);
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function SpeakerNotesDrawer({ isOpen, onClose, slide }) {
  const [remainingSec, setRemainingSec] = useState(TOTAL_SECONDS);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return undefined;
    const id = setInterval(() => {
      setRemainingSec((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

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

  const elapsedSec = TOTAL_SECONDS - remainingSec;
  const timerProgress = Math.min(100, (elapsedSec / TOTAL_SECONDS) * 100);

  const notes = slide?.notesFa;
  const isStructured = Boolean(notes && typeof notes === 'object');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: '100%', opacity: 0.6 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0.6 }}
          transition={{ duration: 0.26, ease: EASE_SCI }}
          onClick={(e) => e.stopPropagation()}
          className="fixed top-0 right-0 bottom-0 z-40 flex w-full max-w-[440px] flex-col p-4 sm:p-5"
          style={{
            backgroundColor: 'rgba(250, 250, 253, 0.97)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderLeft: '1px solid var(--border-subtle)',
            boxShadow: '-18px 0 50px -15px rgba(30, 27, 75, 0.16)',
          }}
        >
          {/* Drawer Header */}
          <div
            className="flex shrink-0 items-center justify-between pb-3"
            style={{ borderBottom: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center gap-2">
              <BookOpen size={16} style={{ color: 'var(--accent-primary)' }} />
              <div>
                <span className="font-display block text-sm font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                  Notes &amp; Reader Guide
                </span>
                <span className="text-[10.5px]" style={{ color: 'var(--text-secondary)' }}>
                  Presenter Console &amp; Scientific Companion
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close speaker notes"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg sm:h-7 sm:w-7"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <X size={15} />
            </button>
          </div>

          {/* 40-Min Seminar Timer */}
          <div
            className="mt-3 shrink-0 rounded-xl p-3"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Timer size={13} style={{ color: 'var(--accent-secondary)' }} />
                <span
                  className="font-mono-sci text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Presentation Timer
                </span>
              </div>
              <span
                className="font-mono-sci text-[10px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                Slide Target: {slide.durationMin} min
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3">
              <span
                className="font-mono-sci text-xl font-bold tracking-tight"
                style={{
                  color: remainingSec < 300 ? 'var(--accent-danger)' : 'var(--text-primary)',
                }}
              >
                {formatClock(remainingSec)}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  {isRunning ? <Pause size={12} /> : <Play size={12} />}
                  {isRunning ? 'Pause' : 'Start'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setRemainingSec(TOTAL_SECONDS);
                  }}
                  aria-label="Reset timer"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <RotateCcw size={12} />
                </button>
              </div>
            </div>

            <div
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${timerProgress}%`,
                  background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                }}
              />
            </div>
          </div>

          {/* Slide Context */}
          <div className="mt-3 shrink-0">
            <div className="flex items-center justify-between">
              <span
                className="font-mono-sci text-[10.5px] font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                SLIDE {String(slide.id).padStart(2, '0')} / {DECK_META.totalSlides}
              </span>
              <span className="font-mono-sci text-[10.5px]" style={{ color: 'var(--text-secondary)' }}>
                {slide.actLabel}
              </span>
            </div>
            <h3 className="font-display mt-0.5 text-sm font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
              {slide.title}
            </h3>
          </div>

          {/* Scrollable RTL Persian Dual-Purpose Notes Pane */}
          <div
            dir="rtl"
            lang="fa"
            className="font-persian mt-3 flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto pr-1 text-right"
            style={{ maxHeight: '56vh' }}
          >
            {isStructured ? (
              <>
                {/* 0. Plain-Language / ELI5 Everyday Persian Guide */}
                {notes.plainLanguage && (
                  <div
                    className="rounded-xl p-3.5"
                    style={{
                      background:
                        'linear-gradient(145deg, rgba(238, 242, 255, 0.85), rgba(240, 253, 250, 0.9))',
                      border: '1.5px solid rgba(13, 148, 136, 0.38)',
                    }}
                  >
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <Sparkles size={14} style={{ color: '#0F766E', flexShrink: 0 }} />
                      <span className="text-xs font-extrabold" style={{ color: '#0F766E' }}>
                        توضیح خیلی ساده (به زبان خودمانی با مثال)
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.9]" style={{ color: 'var(--text-primary)' }}>
                      {notes.plainLanguage}
                    </p>
                  </div>
                )}

                {/* 1. Summary & Scientific Concept */}
                <div
                  className="rounded-xl p-3.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <BookOpen size={14} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                    <span className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                      مفهوم علمی و خلاصه اسلاید
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
                    {notes.summary}
                  </p>
                </div>

                {/* 2. Walkthrough & Interactive Controls */}
                <div
                  className="rounded-xl p-3.5"
                  style={{
                    backgroundColor: 'rgba(13, 148, 136, 0.06)',
                    border: '1px solid rgba(13, 148, 136, 0.28)',
                  }}
                >
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <MousePointerClick size={14} style={{ color: 'var(--accent-secondary)', flexShrink: 0 }} />
                    <span className="text-xs font-bold" style={{ color: 'var(--accent-secondary)' }}>
                      راهنمای تعامل با شبیه‌ساز و نمودار
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
                    {notes.walkthrough}
                  </p>
                </div>

                {/* 3. Scientific Nuances & Complementary Notes */}
                <div
                  className="rounded-xl p-3.5"
                  style={{
                    backgroundColor: 'var(--danger-soft)',
                    border: '1px solid rgba(217, 119, 6, 0.35)',
                  }}
                >
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <GraduationCap size={14} style={{ color: '#B45309', flexShrink: 0 }} />
                    <span className="text-xs font-bold" style={{ color: '#B45309' }}>
                      ظرافت‌های علمی و نکات تکمیلی
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
                    {notes.deepDive}
                  </p>
                </div>
              </>
            ) : notes ? (
              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p className="whitespace-pre-line text-[13px] leading-[1.85]" style={{ color: 'var(--text-primary)' }}>
                  {notes}
                </p>
              </div>
            ) : (
              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p className="text-[13px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                  یادداشت سخنران (فارسی) برای این اسلاید در مرحله ساخت اسلاید در{' '}
                  <span dir="ltr" className="font-mono-sci text-xs">
                    deckConfig.js
                  </span>{' '}
                  اضافه خواهد شد.
                </p>
              </div>
            )}
          </div>

          <div
            className="mt-3 hidden shrink-0 items-center justify-between pt-2 text-[11px] sm:flex"
            style={{
              color: 'var(--text-secondary)',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <span>Press N to toggle</span>
            <span>Press ? for shortcuts</span>
            <span>Press O for overview</span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
