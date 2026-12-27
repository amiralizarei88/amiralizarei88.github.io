import type { CSSProperties } from 'react';
import { AZ_VIEW_BOX, AZ_PATH } from '../data/brandGeometry';

interface MonogramProps {
  className?: string;
  style?: CSSProperties;
  id?: string;
  label?: string;
  color?: string;
}

export function Monogram({ className = 'block h-full w-auto', style, id, label, color }: MonogramProps) {
  return (
    <svg
      id={id}
      viewBox={AZ_VIEW_BOX}
      className={className}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <path d={AZ_PATH} fill={color || 'currentColor'} />
    </svg>
  );
}

export function BrandLockup({
  monogramId,
  wordmarkId,
  monogramStyle,
  wordmarkClassName = '',
  className = '',
  monoColor,
}: {
  monogramId?: string;
  wordmarkId?: string;
  monogramStyle?: CSSProperties;
  wordmarkClassName?: string;
  className?: string;
  monoColor?: string;
}) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Monogram
        id={monogramId}
        color={monoColor}
        className="block shrink-0"
        style={monogramStyle || { width: 'var(--nav-mono-w, 38px)', aspectRatio: '146 / 116', height: 'auto' }}
      />
      <span
        id={wordmarkId}
        className={`brand-wordmark font-sans font-semibold uppercase text-paper ${wordmarkClassName}`}
      >
        AMIRALI ZAREI
      </span>
    </span>
  );
}
