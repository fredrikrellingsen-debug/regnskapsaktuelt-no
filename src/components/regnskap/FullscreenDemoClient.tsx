'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Palette, SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  ACCOUNTING_COLOR_PRESETS,
  ACCOUNTING_TEMPLATES,
  type AccountingTemplateDemo,
} from '@/data/regnskapMaler';
import {
  ACCOUNTING_FOCUS_PRESETS,
  buildCustomizedAccountingDemo,
} from '@/data/regnskapTilpasning';
import AccountingDemoRenderer from './AccountingDemoRenderer';

function FullscreenDemoInner({ demo }: { demo: AccountingTemplateDemo }) {
  const searchParams = useSearchParams();
  const initialFirm = searchParams?.get('kontor') || '';
  const initialFocus = searchParams?.get('fokus') || 'standard';
  const initialLocation = searchParams?.get('sted') || '';

  const [firmName, setFirmName] = useState<string>(initialFirm);
  const [focusId, setFocusId] = useState<string>(initialFocus);
  const [location, setLocation] = useState<string>(initialLocation);
  const [colorIdx, setColorIdx] = useState<number | null>(null);
  const [showCustomizer, setShowCustomizer] = useState<boolean>(true);

  const preset = colorIdx !== null ? ACCOUNTING_COLOR_PRESETS[colorIdx] : null;
  const accentHex = preset ? preset.hex : demo.defaultAccent;
  const accentSoftHex = preset ? preset.soft : demo.defaultAccentSoft;

  const customizedDemo = buildCustomizedAccountingDemo(demo, firmName, focusId, location);

  const buildQuery = (extra?: Record<string, string>) => {
    const params = new URLSearchParams();
    if (firmName.trim()) params.set('kontor', firmName.trim());
    if (focusId && focusId !== 'standard') params.set('fokus', focusId);
    if (location.trim()) params.set('sted', location.trim());
    if (extra) {
      for (const [k, v] of Object.entries(extra)) params.set(k, v);
    }
    const str = params.toString();
    return str ? `?${str}` : '';
  };

  const orderHref = `/regnskap${buildQuery({ mal: demo.slug })}#bestill`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Slank, mørk demo-verktøylinje helt øverst */}
      <div className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md text-white border-b border-white/15">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/regnskap#demoer"
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tilbake til RegnskapsAktuelt</span>
              <span className="sm:hidden">Tilbake</span>
            </Link>

            <nav
              aria-label="Bytt demo-mal"
              className="hidden xl:flex items-center gap-1.5 pl-2 border-l border-white/15"
            >
              {ACCOUNTING_TEMPLATES.map((tpl, idx) => {
                const active = tpl.slug === demo.slug;
                return (
                  <Link
                    key={tpl.slug}
                    href={`/regnskap/demo/${tpl.slug}${buildQuery()}`}
                    className="inline-flex items-center min-h-[34px] px-3 rounded-full text-xs font-bold transition-colors whitespace-nowrap"
                    style={{
                      backgroundColor: active ? '#ffffff' : 'transparent',
                      color: active ? '#09090b' : 'rgba(255,255,255,0.8)',
                    }}
                  >
                    {idx + 1}. {tpl.shortLabel}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowCustomizer((v) => !v)}
              aria-expanded={showCustomizer}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg text-xs font-bold border border-white/20 bg-white/10 hover:bg-white/15 text-white transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showCustomizer ? 'Skjul tilpasning' : 'Tilpass til ditt kontor'}</span>
            </button>

            <Link
              href={orderHref}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90 shrink-0"
              style={{ backgroundColor: '#047857' }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {firmName.trim() ? `Bestill for ${firmName.trim()}` : 'Velg denne malen'}
              </span>
            </Link>
          </div>
        </div>

        {/* Tilpass til eget kontornavn, fokusområde, sted og farge (live) */}
        {showCustomizer && (
          <div className="border-t border-white/10 bg-zinc-900/95">
            <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-bold text-zinc-300 whitespace-nowrap">
                Prøv med ditt kontor:
              </span>

              <input
                type="text"
                value={firmName}
                onChange={(e) => setFirmName(e.target.value)}
                placeholder="Skriv kontornavn (f.eks. Solberg Regnskap)"
                aria-label="Kontornavn i demo"
                maxLength={60}
                className="min-h-[34px] px-3 rounded-md bg-zinc-950 border border-white/20 text-white placeholder:text-zinc-500 text-xs w-48 sm:w-56"
              />

              <select
                value={focusId}
                onChange={(e) => setFocusId(e.target.value)}
                aria-label="Velg fokusområde i demo"
                className="min-h-[34px] px-2.5 rounded-md bg-zinc-950 border border-white/20 text-white text-xs"
              >
                {ACCOUNTING_FOCUS_PRESETS.map((fp) => (
                  <option key={fp.id} value={fp.id}>
                    Fokus: {fp.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="By / adresse (valgfritt)"
                aria-label="Sted eller adresse i demo"
                maxLength={60}
                className="hidden md:block min-h-[34px] px-3 rounded-md bg-zinc-950 border border-white/20 text-white placeholder:text-zinc-500 text-xs w-44"
              />

              <div className="flex items-center gap-1.5 pl-1">
                <Palette className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                {ACCOUNTING_COLOR_PRESETS.map((p, idx) => {
                  const isSelected = accentHex === p.hex;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setColorIdx(idx)}
                      aria-label={`Test farge ${p.name}`}
                      title={`Test farge: ${p.name}`}
                      className="w-5 h-5 rounded-full border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: p.hex,
                        borderColor: isSelected ? '#ffffff' : 'rgba(255,255,255,0.25)',
                      }}
                    />
                  );
                })}
              </div>

              {(firmName || focusId !== 'standard' || location || colorIdx !== null) && (
                <button
                  type="button"
                  onClick={() => {
                    setFirmName('');
                    setFocusId('standard');
                    setLocation('');
                    setColorIdx(null);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-400 hover:text-white ml-auto"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Nullstill
                </button>
              )}
            </div>
          </div>
        )}

        {/* Kompakt mal-velger på mobil/nettbrett */}
        <div className="xl:hidden border-t border-white/10 px-3 py-1.5 overflow-x-auto scrollbar-hide">
          <nav aria-label="Bytt demo-mal mobil" className="flex items-center gap-1.5 w-max">
            {ACCOUNTING_TEMPLATES.map((tpl, idx) => {
              const active = tpl.slug === demo.slug;
              return (
                <Link
                  key={tpl.slug}
                  href={`/regnskap/demo/${tpl.slug}${buildQuery()}`}
                  className="inline-flex items-center min-h-[32px] px-3 rounded-full text-xs font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: active ? '#ffffff' : 'rgba(255,255,255,0.08)',
                    color: active ? '#09090b' : 'rgba(255,255,255,0.85)',
                  }}
                >
                  {idx + 1}. {tpl.shortLabel}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 100 % full-bleed frittstående regnskapskontor-side */}
      <div className="flex-1 w-full">
        <AccountingDemoRenderer
          demo={customizedDemo}
          accentHex={accentHex}
          accentSoftHex={accentSoftHex}
        />
      </div>
    </div>
  );
}

export default function FullscreenDemoClient({ demo }: { demo: AccountingTemplateDemo }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950" />}>
      <FullscreenDemoInner demo={demo} />
    </Suspense>
  );
}
