import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Keyboard, X } from 'lucide-react';
import { EASE_SCI } from '../utils/motion';

const SHORTCUT_GROUPS = [
  {
    title: 'Navigation',
    items: [
      { keys: ['→', 'Space', 'PgDn'], label: 'Next slide' },
      { keys: ['←', 'PgUp'], label: 'Previous slide' },
      { keys: ['Home'], label: 'Jump to Slide 1 (Title)' },
      { keys: ['End'], label: 'Jump to Slide 21 (References & Q&A)' },
    ],
  },
  {
    title: 'Panels & View',
    items: [
      { keys: ['O'], label: 'Toggle 21-slide Overview grid' },
      { keys: ['N'], label: 'Toggle Notes & Reader Guide drawer' },
      { keys: ['F'], label: 'Toggle Fullscreen mode' },
      { keys: ['?', 'H'], label: 'Toggle Keyboard Shortcuts cheat sheet' },
      { keys: ['Esc'], label: 'Close open modal, drawer, or lightbox' },
    ],
  },
];

export default function ShortcutsModal({ isOpen, onClose }) {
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_SCI }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{
            backgroundColor: 'rgba(30, 27, 75, 0.28)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: EASE_SCI }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] overflow-hidden rounded-2xl p-5 sm:p-6"
            style={{
              backgroundColor: 'rgba(250, 250, 253, 0.97)',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 24px 60px -16px rgba(30, 27, 75, 0.24)',
            }}
          >
            {/* Modal Header */}
            <div
              className="flex items-center justify-between pb-3.5"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Keyboard size={17} />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    Keyboard Shortcuts
                  </h2>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Safely guarded inside interactive simulations &amp; controls
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close keyboard shortcuts"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <X size={15} />
              </button>
            </div>

            {/* Shortcut Groups */}
            <div className="mt-4 flex flex-col gap-4">
              {SHORTCUT_GROUPS.map((group) => (
                <div key={group.title} className="flex flex-col gap-2">
                  <span
                    className="font-mono-sci text-[10.5px] font-bold uppercase tracking-wider"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {group.title}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {group.items.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2"
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <span className="text-xs font-medium sm:text-[13px]" style={{ color: 'var(--text-primary)' }}>
                          {item.label}
                        </span>
                        <div className="flex shrink-0 items-center gap-1">
                          {item.keys.map((k) => (
                            <kbd
                              key={k}
                              className="font-mono-sci rounded-md px-2 py-0.5 text-[11px] font-bold"
                              style={{
                                backgroundColor: 'var(--bg-elevated)',
                                color: 'var(--accent-primary)',
                                border: '1px solid var(--border-subtle)',
                              }}
                            >
                              {k}
                            </kbd>
                          ))}
                        </div>
                      </div>
                    ))}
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
