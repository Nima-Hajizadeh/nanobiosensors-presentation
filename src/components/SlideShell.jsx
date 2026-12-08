import { useEffect, useState, useCallback, useRef } from 'react';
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
  const mainScrollRef = useRef(null);
  const touchStartRef = useRef(null);

  const currentSlide = SLIDES.find((s) => s.id === currentId) || SLIDES[0];

  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [currentId]);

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
      const isInteractiveInStageOrDialog = (el) =>
        isSliderOrInput(el) ||
        Boolean(el?.closest?.('main, [role="dialog"]') && isInteractiveElement(el));

      if (key === 'ArrowRight' || key === 'PageDown') {
        if (isInteractiveInStageOrDialog(active) || isInteractiveInStageOrDialog(target)) return;
        e.preventDefault();
        goToSlide(currentId + 1);
      } else if (key === ' ') {
        if (isInteractiveElement(active) || isInteractiveElement(target)) return;
        e.preventDefault();
        goToSlide(currentId + 1);
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        if (isInteractiveInStageOrDialog(active) || isInteractiveInStageOrDialog(target)) return;
        e.preventDefault();
        goToSlide(currentId - 1);
      } else if (key === 'Home') {
        if (isInteractiveInStageOrDialog(active) || isInteractiveInStageOrDialog(target)) return;
        e.preventDefault();
        goToSlide(1);
      } else if (key === 'End') {
        if (isInteractiveInStageOrDialog(active) || isInteractiveInStageOrDialog(target)) return;
        e.preventDefault();
        goToSlide(DECK_META.totalSlides);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentId, goToSlide, isOverviewOpen, isShortcutsOpen, toggleFullscreen]);

  const progressPct = (currentId / DECK_META.totalSlides) * 100;

  const handleTouchStart = (e) => {
    if (isOverviewOpen || isNotesOpen || isShortcutsOpen || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const target = e.target;
    const isBlocked = Boolean(
      target?.closest?.('input, textarea, select, [role="slider"], .overflow-x-auto')
    );
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, ignore: isBlocked };
  };

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignore || !e.changedTouches || e.changedTouches.length === 0) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 40) {
      if (dx < 0) {
        goToSlide(currentId + 1);
      } else {
        goToSlide(currentId - 1);
      }
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex h-[100dvh] w-full flex-col overflow-hidden select-none"
    >
      <AmbientField act={currentSlide.act} />

      {/* Slim Top Bar */}
      <header className="relative z-20 flex h-13 shrink-0 items-center justify-between px-3.5 sm:h-12 sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span
            className="font-mono-sci inline-flex max-w-[165px] items-center gap-1.5 truncate rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wider sm:max-w-none sm:gap-2 sm:px-3 sm:text-[11px]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              backdropFilter: 'var(--surface-backdrop)',
              border: '1px solid var(--border-subtle)',
              color: currentSlide.act === 3 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
            }}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{
                backgroundColor:
                  currentSlide.act === 2
                    ? 'var(--accent-danger)'
                    : currentSlide.act === 3
                    ? 'var(--accent-secondary)'
                    : 'var(--accent-primary)',
              }}
            />
            <span className="truncate">{currentSlide.actLabel}</span>
          </span>

          <span
            className="font-mono-sci hidden truncate text-[11px] font-medium tracking-wider md:inline"
            style={{ color: 'var(--text-secondary)' }}
          >
            {currentSlide.kicker}
          </span>
        </div>

        {/* Unobtrusive Top-Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsOverviewOpen(true)}
            title="Overview Grid (O)"
            aria-label="Overview Grid"
            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors sm:min-h-0 sm:min-w-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <LayoutGrid size={14} style={{ color: 'var(--accent-primary)' }} />
            <span className="hidden sm:inline">Overview</span>
            <kbd
              className="font-mono-sci hidden rounded px-1 text-[10px] sm:inline"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
            >
              O
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setIsNotesOpen((v) => !v)}
            title="Notes & Guide (N)"
            aria-label="Notes & Guide"
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors sm:min-h-0"
            style={{
              backgroundColor: isNotesOpen ? 'var(--bg-elevated)' : 'var(--bg-surface)',
              border: isNotesOpen ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <FileText size={14} style={{ color: 'var(--accent-secondary)' }} />
            <span>Guide</span>
            <kbd
              className="font-mono-sci hidden rounded px-1 text-[10px] sm:inline"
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
            className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-colors sm:inline-flex"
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
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-colors sm:h-7 sm:w-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
          </button>
        </div>
      </header>

      {/* Main Stage (Desktop Zero-Scroll Locked · Mobile Smooth Scrollable) */}
      <main
        ref={mainScrollRef}
        className="relative z-10 flex min-h-0 flex-1 items-start justify-center overflow-x-hidden overflow-y-auto px-3.5 py-2.5 sm:px-6 lg:items-center lg:overflow-hidden lg:px-10 lg:py-3"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="relative w-full max-w-[1320px] pb-3 lg:h-full lg:min-h-0 lg:pb-0">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentId}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full lg:h-full lg:min-h-0"
            >
              {renderSlide(currentSlide)}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Slim Bottom Bar + Animated Progress Line */}
      <footer className="relative z-20 flex h-13 shrink-0 flex-col justify-end sm:h-11">
        <div className="mx-3.5 sm:mx-6 lg:mx-10">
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

        <div className="flex items-center justify-between px-3.5 py-1.5 sm:px-6 sm:py-2 lg:px-10">
          <span className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            Nanobiosensors
          </span>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span
              className="font-mono-sci text-xs font-semibold tabular-nums"
              style={{ color: 'var(--text-primary)' }}
            >
              {String(currentId).padStart(2, '0')} / {DECK_META.totalSlides}
            </span>

            <div className="flex items-center gap-1.5 sm:gap-1">
              <button
                type="button"
                onClick={() => goToSlide(currentId - 1)}
                disabled={currentId === 1}
                aria-label="Previous slide"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-opacity disabled:cursor-not-allowed disabled:opacity-35 sm:h-7 sm:w-7"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(currentId + 1)}
                disabled={currentId === DECK_META.totalSlides}
                aria-label="Next slide"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-opacity disabled:cursor-not-allowed disabled:opacity-35 sm:h-7 sm:w-7"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <ChevronRight size={16} />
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
