'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';

interface ScaledThumbnailProps {
  src: string;
  title: string;
}

export function ScaledIframeThumbnail({ src, title }: ScaledThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.42);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-light-blue/30"
    >
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-light-blue/40 text-xs font-semibold text-primary-blue">
          Loading preview…
        </div>
      )}
      <iframe
        src={src}
        title={title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        tabIndex={-1}
        className="pointer-events-none origin-top-left border-0 bg-white"
        style={{
          width: '1280px',
          height: '800px',
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
}

export interface PreviewModalTarget {
  title: string;
  url: string;
}

interface DesignPreviewModalProps {
  target: PreviewModalTarget | null;
  onClose: () => void;
}

export function DesignPreviewModal({
  target,
  onClose,
}: DesignPreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>(
    'desktop'
  );

  if (!target) return null;

  const widthClass =
    viewport === 'desktop'
      ? 'w-full'
      : viewport === 'tablet'
        ? 'w-[768px] max-w-full'
        : 'w-[390px] max-w-full';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview: ${target.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/70 backdrop-blur-sm p-3 sm:p-6"
    >
      <div className="flex h-[90vh] w-full max-w-[1400px] flex-col overflow-hidden rounded-3xl border border-line bg-white-card shadow-[0_24px_80px_rgba(11,33,66,0.35)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-page-bg px-5 py-3.5">
          <h3 className="truncate text-base font-bold text-deep-navy">
            {target.title}
          </h3>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center rounded-full border border-line bg-white-card p-0.5">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  viewport === 'desktop'
                    ? 'bg-primary-blue text-white'
                    : 'text-muted-ink hover:text-deep-navy'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewport('tablet')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  viewport === 'tablet'
                    ? 'bg-primary-blue text-white'
                    : 'text-muted-ink hover:text-deep-navy'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" />
                Tablet
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  viewport === 'mobile'
                    ? 'bg-primary-blue text-white'
                    : 'text-muted-ink hover:text-deep-navy'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile
              </button>
            </div>

            <a
              href={target.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-orange px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Open in New Tab
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="rounded-full border border-line bg-white-card p-1.5 text-muted-ink hover:text-deep-navy transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-soft-card p-3 sm:p-5 flex justify-center">
          <iframe
            src={target.url}
            title={target.title}
            className={`h-full ${widthClass} rounded-2xl border border-line bg-white shadow-lg transition-all duration-200`}
          />
        </div>
      </div>
    </div>
  );
}
