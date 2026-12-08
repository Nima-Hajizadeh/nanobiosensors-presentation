import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X, Microscope } from 'lucide-react';
import { EASE_SCI } from '../utils/motion';

export default function ImageHUD({
  src = '',
  alt = 'Scientific micrograph',
  badge = 'SEM · 200 nm',
  caption = 'Hardware / Micrograph Viewport',
  aspectRatio = '16 / 10',
  fillHeight = false,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const resolvedSrc =
    src && src.startsWith('/') && !src.startsWith('//')
      ? `${import.meta.env.BASE_URL}${src.slice(1)}`
      : src;

  const hasValidImage = Boolean(resolvedSrc) && !imgError;

  useEffect(() => {
    setImgError(false);
  }, [resolvedSrc]);

  useEffect(() => {
    if (!isZoomed) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isZoomed]);

  const handleOpenZoom = (e) => {
    e.stopPropagation();
    setIsZoomed(true);
  };

  return (
    <>
      <div
        className={`flex flex-col overflow-hidden rounded-2xl p-2.5 ${className}`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          backdropFilter: 'var(--surface-backdrop)',
          WebkitBackdropFilter: 'var(--surface-backdrop)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--card-shadow)',
        }}
      >
        <div
          className={`group relative w-full overflow-hidden rounded-xl ${
            fillHeight ? 'aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[120px]' : ''
          }`}
          style={{
            aspectRatio: fillHeight ? undefined : aspectRatio,
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {hasValidImage ? (
            <img
              src={resolvedSrc}
              alt={alt}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 p-4 text-center">
              {/* Subtle scientific reticle & corner ticks */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                viewBox="0 0 320 200"
                preserveAspectRatio="none"
              >
                <g stroke="var(--accent-primary)" strokeWidth="1.2" fill="none" opacity="0.45">
                  <path d="M14 28 L14 14 L28 14" />
                  <path d="M292 14 L306 14 L306 28" />
                  <path d="M14 172 L14 186 L28 186" />
                  <path d="M292 186 L306 186 L306 172" />
                </g>
                <circle
                  cx="160"
                  cy="100"
                  r="46"
                  stroke="var(--accent-secondary)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  fill="none"
                  opacity="0.35"
                />
              </svg>

              <div
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Microscope size={20} strokeWidth={1.8} />
              </div>

              <div className="relative z-10 max-w-[240px]">
                <p
                  className="font-mono-sci text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Awaiting Asset
                </p>
                <p
                  className="mt-0.5 text-xs leading-snug"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Place micrograph in <span className="font-mono-sci">/assets/images/</span>
                </p>
              </div>
            </div>
          )}

          {/* Top-left HUD badge */}
          <span
            className="font-mono-sci absolute top-2.5 left-2.5 rounded-md px-2 py-0.5 text-[10.5px] font-semibold tracking-wide"
            style={{
              backgroundColor: 'var(--bg-surface)',
              backdropFilter: 'blur(8px)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {badge}
          </span>

          {/* Top-right Lightbox zoom button */}
          <button
            type="button"
            onClick={handleOpenZoom}
            aria-label="Zoom micrograph"
            className="absolute top-2.5 right-2.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-md transition-transform hover:scale-105 sm:h-7 sm:w-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              backdropFilter: 'blur(8px)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Maximize2 size={13} />
          </button>
        </div>

        {/* Caption bar */}
        <div className="flex items-center justify-between px-1 pt-2 text-[11.5px]">
          <span className="truncate font-medium" style={{ color: 'var(--text-primary)' }}>
            {caption}
          </span>
          <span
            className="font-mono-sci ml-2 shrink-0 text-[10px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            HUD FRAME
          </span>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_SCI }}
            onClick={(e) => {
              e.stopPropagation();
              setIsZoomed(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.55)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_SCI }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl p-4"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.35)',
              }}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-mono-sci rounded-md px-2 py-0.5 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--accent-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {badge}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {caption}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsZoomed(false)}
                  aria-label="Close zoom"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg sm:h-8 sm:w-8"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <div
                className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {hasValidImage ? (
                  <img src={resolvedSrc} alt={alt} className="h-full w-full object-contain" />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Microscope size={32} style={{ color: 'var(--accent-primary)' }} />
                    <p className="font-mono-sci text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      {badge} — Placeholder Preview
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Add an image file to <span className="font-mono-sci">public/assets/images/</span> to render high-res media.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
