'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { getLocaleFromPathname, type SupportedLocale } from '@/i18n/config';

export interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  badge?: string;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  isOpen,
  onClose,
  imageSrc,
  imageAlt,
  title,
  subtitle,
  badge,
}) => {
  const pathname = usePathname();
  const locale: SupportedLocale = getLocaleFromPathname(pathname || '/');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Reset zoom whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setZoomLevel(1);
    }
  }, [isOpen]);

  // Lock body scroll and manage focus when modal is open
  useEffect(() => {
    if (isOpen) {
      const previousFocus = document.activeElement as HTMLElement | null;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      setTimeout(() => dialogRef.current?.focus(), 50);
      return () => {
        document.body.style.overflow = originalOverflow;
        previousFocus?.focus?.();
      };
    }
  }, [isOpen]);

  // Keyboard navigation: Escape to close, +/- to zoom
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((prev) => Math.min(prev + 0.25, 3));
      } else if (e.key === '-' || e.key === '_') {
        setZoomLevel((prev) => Math.max(prev - 0.25, 0.75));
      } else if (e.key === '0') {
        setZoomLevel(1);
      }
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel((prev) => Math.max(prev - 0.25, 0.75));
  };

  const handleResetZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(1);
  };

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      tabIndex={-1}
      aria-label={`Full size image preview of ${title}`}
      className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6 animate-in fade-in duration-200 focus:outline-none"
      onClick={onClose}
    >
      {/* Top Header Bar */}
      <div
        className="w-full max-w-5xl mx-auto flex items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-white shadow-xl backdrop-blur-xs select-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
            <Maximize2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-white truncate">
                {title}
              </h3>
              {badge && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <Sparkles className="w-2.5 h-2.5" />
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-[11px] text-slate-400 font-medium truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Close Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onClose}
            aria-label="Close full size view"
            className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-500/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Image Display Area */}
      <div
        className="flex-1 w-full max-w-5xl mx-auto flex items-center justify-center p-2 sm:p-4 overflow-hidden relative"
        onClick={(e) => {
          // If clicked directly on the display container (not the image), close modal
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          className="relative max-w-full max-h-[72vh] flex items-center justify-center transition-transform duration-200 select-none cursor-zoom-in"
          style={{
            transform: `scale(${zoomLevel})`,
          }}
          onClick={(e) => {
            e.stopPropagation();
            // Toggle zoom on image click
            setZoomLevel((prev) => (prev === 1 ? 1.75 : 1));
          }}
          title="Click to toggle zoom"
        >
          <img
            src={imageSrc}
            alt={imageAlt || title}
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
            }}
            className="max-w-full max-h-[72vh] w-auto h-auto object-contain rounded-2xl shadow-2xl drop-shadow-2xl border border-white/10 bg-slate-900/40"
          />
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div
        className="w-full max-w-md mx-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 text-white shadow-xl backdrop-blur-xs select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Zoom Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            disabled={zoomLevel <= 0.75}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            title="Zoom Out (-)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-extrabold w-12 text-center text-emerald-400">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            disabled={zoomLevel >= 3}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            title="Zoom In (+)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          {zoomLevel !== 1 && (
            <button
              onClick={handleResetZoom}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors ml-1 cursor-pointer"
              title="Reset Zoom (0)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Keyboard Shortcut Hint */}
        <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
          {locale === 'ta'
            ? 'மூட Esc • பெரிதாக்க கிளிக் செய்யவும்'
            : locale === 'hi'
              ? 'बंद करने के लिए Esc • ज़ूम के लिए क्लिक करें'
              : locale === 'es'
                ? 'Esc para cerrar • Clic para ampliar'
                : 'Esc to close • Click to zoom'}
        </span>

        <button
          onClick={onClose}
          className="text-xs font-bold text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer sm:hidden"
        >
          {locale === 'ta' ? 'மூடு' : locale === 'hi' ? 'बंद करें' : locale === 'es' ? 'Cerrar' : 'Close'}
        </button>
      </div>
    </div>
  );
};
