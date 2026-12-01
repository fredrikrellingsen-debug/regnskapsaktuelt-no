'use client';

import React from 'react';
import type { AccountingTemplateSlug } from '@/data/regnskapMaler';

export function AccountingBrandMark({
  slug,
  short,
  accent,
  size = 44,
}: {
  slug: AccountingTemplateSlug;
  short: string;
  accent: string;
  size?: number;
}) {
  if (slug === 'radgivning-revisjon') {
    // Skarp, arkitektonisk monogram-ramme (0px hjørner) for eksklusiv rådgivning
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="44" height="44" fill="#090d16" stroke={accent} strokeWidth="2.5" />
        <rect x="6" y="6" width="36" height="36" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <path d="M10 35H38" stroke={accent} strokeWidth="2" />
        <text
          x="24"
          y="27"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="0.14em"
        >
          {short}
        </text>
      </svg>
    );
  }

  if (slug === 'digital-okonomi') {
    // Moderne sky-/graf-symbol i myk sirkel/avrundet flate
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="44" height="44" rx="14" fill={accent} />
        <path
          d="M12 31L19 24L24.5 28.5L36 16"
          stroke="rgba(255,255,255,0.38)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36" cy="16" r="2.5" fill="rgba(255,255,255,0.7)" />
        <text
          x="24"
          y="28"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="800"
          letterSpacing="0.06em"
        >
          {short}
        </text>
      </svg>
    );
  }

  if (slug === 'lokal-regnskapsforer') {
    // Varm, rundet Bento-badge med subtil arkitektonisk bue
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="3" y="3" width="42" height="42" rx="14" fill={accent} />
        <path
          d="M10 34C10 26.268 16.268 20 24 20C31.732 20 38 26.268 38 34"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="0.05em"
        >
          {short}
        </text>
      </svg>
    );
  }

  // Klassisk regnskapskontor: Tidløst nordisk segl med søyle-/balanselinje
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="3" y="3" width="42" height="42" rx="8" fill={accent} />
      <path d="M11 12H37" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
      <path d="M11 36H37" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
      <text
        x="24"
        y="28.5"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="13.5"
        fontWeight="700"
        fontFamily="Georgia, serif"
        letterSpacing="0.08em"
      >
        {short}
      </text>
    </svg>
  );
}

export function SystemGlyph({
  index,
  dark = false,
  accent,
}: {
  index: number;
  dark?: boolean;
  accent: string;
}) {
  const stroke = dark ? '#ffffff' : accent;
  const fillMuted = dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.06)';
  const kind = index % 4;

  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="shrink-0">
      <rect width="28" height="28" rx="6" fill={fillMuted} />
      {kind === 0 && (
        <path
          d="M8 18V12M14 18V9M20 18V14"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {kind === 1 && (
        <path
          d="M8 16.5L12 12.5L15.5 15.5L20 10.5"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {kind === 2 && (
        <>
          <rect x="8.5" y="9" width="11" height="10" rx="2" stroke={stroke} strokeWidth="2" />
          <path d="M11.5 13H16.5M11.5 16H14.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {kind === 3 && (
        <>
          <circle cx="14" cy="14" r="5.5" stroke={stroke} strokeWidth="2" />
          <path d="M14 11V14L16.5 15.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
