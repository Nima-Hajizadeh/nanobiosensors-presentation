import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, LayoutGrid, FileText, Maximize, Minimize, HelpCircle } from 'lucide-react';
import { DECK_META, SLIDES } from '../data/deckConfig';
import { slideVariants } from '../utils/motion';
import AmbientField from './AmbientField';
import OverviewModal from './OverviewModal';
import SpeakerNotesDrawer from './SpeakerNotesDrawer';
import ShortcutsModal from './ShortcutsModal';

function parseHashSlide() {
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (!match) return 1;
  const n = Number(match[1]);
  if (n >= 1 && n <= DECK_META.totalSlides) return n;
  return 1;
}

function isInteractiveElement(el) {
  if (!el) return false;
  const tag = el.tagName;
  if (['BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'A'].includes(tag)) return true;
  if (el.isContentEditable) return true;
  if (el.getAttribute && el.getAttribute('role') === 'slider') return true;
  return false;
}

export default function SlideShell({ renderSlide }) {
  const [currentId, setCurrentId] = useState(parseHashSlide);
  const [direction, setDirection] = useState(1);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentSlide = SLIDES.find((s) => s.id === currentId) || SLIDES[0];

  const goToSlide = useCallback(
    (nextId) => {
      const clamped = Math.max(1, Math.min(DECK_META.totalSlides, nextId));
      if (clamped === currentId) return;
      setDirection(clamped > currentId ? 1 : -1);
      setCurrentId(clamped);
    },
    [currentId]
  );

  // Sync URL hash
  useEffect(() => {
    const targetHash = `#slide-${currentId}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [currentId]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashSlide();
      setDirection(parsed >= currentId ? 1 : -1);
      setCurrentId(parsed);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [currentId]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted environments
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key;
      const active = document.activeElement;

      if (key === '?' || key === 'h' || key === 'H') {
        if (active && ['INPUT', 'TEXTAREA'].includes(active.tagName)) return;
        e.preventDefault();
        setIsShortcutsOpen((v) => !v);
        return;
      }

      if (key === 'o' || key === 'O') {
        if (active && ['INPUT', 'TEXTAREA'].includes(active.tagName)) return;
        e.preventDefault();
        setIsOverviewOpen((v) => !v);
        return;
      }

      if (key === 'n' || key === 'N') {
        if (active && ['INPUT', 'TEXTAREA'].includes(active.tagName)) return;
        e.preventDefault();
        setIsNotesOpen((v) => !v);
        return;
      }

      if (key === 'f' || key === 'F') {
        if (active && ['INPUT', 'TEXTAREA'].includes(active.tagName)) return;
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (isOverviewOpen || isShortcutsOpen) return;

      const target = e.target;
      const isSliderOrInput = (el) => {
        if (!el) return false;
        const tag = el.tagName;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return true;
        if (el.isContentEditable) return true;
        if (el.getAttribute && el.getAttribute('role') === 'slider') return true;
        return false;
      };

      if (key === 'ArrowRight' || key === 'PageDown') {
        if (isSliderOrInput(active) || isSliderOrInput(target)) return;
        e.preventDefault();
        goToSlide(currentId + 1);
      } else if (key === ' ') {
        if (isInteractiveElement(active) || isInteractiveElement(target)) return;
        e.preventDefault();
        goToSlide(currentId + 1);
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        if (isSliderOrInput(active) || isSliderOrInput(target)) return;
        e.preventDefault();
        goToSlide(currentId - 1);
      } else if (key === 'Home') {
        if (isSliderOrInput(active) || isSliderOrInput(target)) return;
        e.preventDefault();
        goToSlide(1);
      } else if (key === 'End') {
        if (isSliderOrInput(active) || isSliderOrInput(target)) return;
        e.preventDefault();
        goToSlide(DECK_META.totalSlides);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentId, goToSlide, isOverviewOpen, isShortcutsOpen, toggleFullscreen]);

  const progressPct = (currentId / DECK_META.totalSlides) * 100;

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden select-none">
      <AmbientField act={currentSlide.act} />

      {/* Slim Top Bar */}
      <header className="relative z-20 flex h-12 shrink-0 items-center justify-between px-6 sm:px-10">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="font-mono-sci inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider"
            style={{
              backgroundColor: 'var(--bg-surface)',
              backdropFilter: 'var(--surface-backdrop)',
              border: '1px solid var(--border-subtle)',
              color: currentSlide.act === 3 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor:
                  currentSlide.act === 2
                    ? 'var(--accent-danger)'
                    : currentSlide.act === 3
                    ? 'var(--accent-secondary)'
                    : 'var(--accent-primary)',
              }}
            />
            {currentSlide.actLabel}
          </span>

          <span
            className="font-mono-sci hidden truncate text-[11px] font-medium tracking-wider sm:inline"
            style={{ color: 'var(--text-secondary)' }}
          >
            {currentSlide.kicker}
          </span>
        </div>

        {/* Unobtrusive Top-Right Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsOverviewOpen(true)}
            title="Overview Grid (O)"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <LayoutGrid size={13} style={{ color: 'var(--accent-primary)' }} />
            <span className="hidden sm:inline">Overview</span>
            <kbd
              className="font-mono-sci rounded px-1 text-[10px]"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
            >
              O
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setIsNotesOpen((v) => !v)}
            title="Notes & Guide (N)"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
            style={{
              backgroundColor: isNotesOpen ? 'var(--bg-elevated)' : 'var(--bg-surface)',
              border: isNotesOpen ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <FileText size={13} style={{ color: 'var(--accent-secondary)' }} />
            <span className="hidden sm:inline">Notes &amp; Guide</span>
            <kbd
              className="font-mono-sci rounded px-1 text-[10px]"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
            >
              N
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setIsShortcutsOpen((v) => !v)}
            title="Keyboard Shortcuts (? or H)"
            aria-label="Keyboard Shortcuts"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-colors"
            style={{
              backgroundColor: isShortcutsOpen ? 'var(--bg-elevated)' : 'var(--bg-surface)',
              border: isShortcutsOpen ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <HelpCircle size={13} style={{ color: 'var(--accent-primary)' }} />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="Toggle Fullscreen (F)"
            aria-label="Toggle Fullscreen"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {isFullscreen ? <Minimize size={13} /> : <Maximize size={13} />}
          </button>
        </div>
      </header>

      {/* Main Stage (Zero-Scroll Locked) */}
      <main className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-6 py-2 sm:px-10 sm:py-3">
        <div className="relative h-full w-full max-w-[1320px] min-h-0">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentId}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="h-full w-full min-h-0"
            >
              {renderSlide(currentSlide)}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Slim Bottom Bar + Animated Progress Line */}
      <footer className="relative z-20 flex h-11 shrink-0 flex-col justify-end">
        <div className="mx-6 sm:mx-10">
          <div
            className="h-[2.5px] w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'rgba(67, 56, 202, 0.10)' }}
          >
            <motion.div
              className="h-full rounded-full"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-2 sm:px-10">
          <span className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Nanobiosensors · Scientific Seminar
          </span>

          <div className="flex items-center gap-2.5">
            <span
              className="font-mono-sci text-xs font-semibold tabular-nums"
              style={{ color: 'var(--text-primary)' }}
            >
              {String(currentId).padStart(2, '0')} / {DECK_META.totalSlides}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => goToSlide(currentId - 1)}
                disabled={currentId === 1}
                aria-label="Previous slide"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(currentId + 1)}
                disabled={currentId === DECK_META.totalSlides}
                aria-label="Next slide"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <OverviewModal
        isOpen={isOverviewOpen}
        onClose={() => setIsOverviewOpen(false)}
        currentSlideId={currentId}
        onSelectSlide={goToSlide}
      />

      <SpeakerNotesDrawer
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        slide={currentSlide}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  );
}
