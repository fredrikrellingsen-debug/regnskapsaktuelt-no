'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  Coffee,
  FileSpreadsheet,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import type { AccountingTemplateDemo } from '@/data/regnskapMaler';
import { AccountingBrandMark, SystemGlyph } from './AccountingBrandMarks';

interface AccountingDemoRendererProps {
  demo: AccountingTemplateDemo;
  accentHex?: string;
  accentSoftHex?: string;
  compact?: boolean;
}

export default function AccountingDemoRenderer({
  demo,
  accentHex,
  accentSoftHex,
  compact = false,
}: AccountingDemoRendererProps) {
  const accent = accentHex || demo.defaultAccent;
  const accentSoft = accentSoftHex || demo.defaultAccentSoft;

  const [selectedIndustryIdx, setSelectedIndustryIdx] = useState<number>(0);
  const [selectedPackageIdx, setSelectedPackageIdx] = useState<number>(1);
  const [quoteEntity, setQuoteEntity] = useState<'AS' | 'ENK' | 'Holding' | 'Ny'>('AS');
  const [quoteVouchers, setQuoteVouchers] = useState<'under50' | '50-200' | 'over200'>('50-200');
  const [quoteSent, setQuoteSent] = useState<boolean>(false);

  const container = compact
    ? 'max-w-6xl mx-auto px-4 sm:px-6'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

  const safeIndustryIdx = selectedIndustryIdx < demo.industries.length ? selectedIndustryIdx : 0;
  const safePackageIdx = selectedPackageIdx < demo.packages.length ? selectedPackageIdx : 0;

  // ===========================================================================
  // MAL 2: RÅDGIVNING & REVISJON (Nordisk Økonomi & Rådgivning)
  // Mørk, eksklusiv profil (#090d16), skarpe 0px hjørner, UPPERCASE display,
  // mørke styreromsbilder, interaktiv bransjevelger og 3 rådgivningspakker.
  // ===========================================================================
  if (demo.slug === 'radgivning-revisjon') {
    const activeIndustry = demo.industries[safeIndustryIdx] || demo.industries[0];

    return (
      <div className="bg-[#090d16] text-slate-100 font-sans overflow-hidden">
        {/* Topplinje */}
        <div className="border-b border-white/10 bg-[#05080f]">
          <div
            className={`${container} py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400`}
          >
            <span>{demo.location}</span>
            <span style={{ color: accentSoft }}>{demo.badgeLabel} · Regnskap, skatt &amp; CFO</span>
          </div>
        </div>

        {/* Skarp navigasjon */}
        <header className="border-b border-white/15 bg-[#090d16]">
          <div className={`${container} h-[76px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3.5 min-w-0">
              <AccountingBrandMark slug="radgivning-revisjon" short={demo.firmShort} accent={accent} size={42} />
              <div className="min-w-0">
                <p className="font-black text-base sm:text-lg tracking-[0.06em] uppercase text-white leading-none truncate">
                  {demo.firmName}
                </p>
                <p className="text-[10px] text-slate-400 uppercase tracking-[0.22em] mt-1 truncate">
                  {demo.badgeLabel} · Økonomi &amp; Selskapsrådgivning
                </p>
              </div>
            </div>

            <nav
              aria-label="Hovedmeny demokontor"
              className="hidden lg:flex items-center gap-7 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300"
            >
              <span className="text-white border-b-2 pb-1" style={{ borderColor: accent }}>
                Oversikt
              </span>
              <span>Bransjer</span>
              <span>Rådgivning</span>
              <span>Systemer</span>
              <span
                className="inline-flex items-center px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.18em] text-white"
                style={{ backgroundColor: accent }}
              >
                Book møte
              </span>
            </nav>
          </div>
        </header>

        {/* 1. Full-bleed Mørk Styreroms-Hero */}
        <section className="relative">
          <img
            src={demo.heroImage}
            alt={demo.heroAlt}
            width={1200}
            height={675}
            className={`w-full object-cover ${compact ? 'h-[380px] sm:h-[430px]' : 'h-[540px] sm:h-[620px]'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/85 to-[#090d16]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent" />

          <div className={`absolute inset-0 flex items-end ${compact ? 'pb-8' : 'pb-14 sm:pb-16'}`}>
            <div className={`${container} w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end`}>
              <div className="lg:col-span-8 space-y-4">
                <p
                  className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.25em]"
                  style={{ color: accentSoft }}
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  {demo.tagline}
                </p>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.02]">
                  {demo.heroTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  {demo.heroSubtitle}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] text-white"
                    style={{ backgroundColor: accent }}
                  >
                    Avtal konfidensielt møte <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center px-6 py-3.5 text-xs font-black uppercase tracking-[0.16em] border border-white/30 bg-black/40 text-white">
                    Se rådgivningspakker
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 grid grid-cols-1 gap-3">
                {demo.stats.map((st) => (
                  <div
                    key={st.label}
                    className="border-l-2 bg-[#0d1424]/95 backdrop-blur-md px-5 py-3.5 border-y border-r border-white/10"
                    style={{ borderLeftColor: accent }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      {st.label}
                    </p>
                    <p className="text-sm font-black uppercase tracking-wide text-white mt-0.5">
                      {st.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Systemstripe */}
        <section className="border-y border-white/15 bg-[#0d1322]">
          <div className={`${container} py-6`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 shrink-0">
                Plattformer &amp; ERP
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1 max-w-4xl">
                {demo.systems.map((sys, i) => (
                  <div
                    key={sys.name}
                    className="border border-white/10 bg-white/[0.03] px-3.5 py-3 flex items-center gap-3"
                  >
                    <SystemGlyph index={i} dark accent={accent} />
                    <div className="min-w-0">
                      <p className="text-xs font-black uppercase text-white truncate">{sys.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{sys.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interaktiv Bransjevelger */}
        <section className={`${container} ${compact ? 'py-10' : 'py-16'} space-y-8`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em]" style={{ color: accentSoft }}>
                Bransjekompetanse
              </p>
              <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mt-1">
                Velg din bransje
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {demo.industries.map((ind, idx) => {
                const active = idx === safeIndustryIdx;
                return (
                  <button
                    key={ind.name}
                    type="button"
                    onClick={() => setSelectedIndustryIdx(idx)}
                    className="px-4 py-2 text-xs font-black uppercase tracking-wider border transition-colors min-h-[40px]"
                    style={{
                      backgroundColor: active ? accent : 'transparent',
                      borderColor: active ? accent : 'rgba(255,255,255,0.2)',
                      color: '#ffffff',
                    }}
                  >
                    {ind.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 border border-white/15 bg-[#0e1526] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span
                  className="inline-flex items-center px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white"
                  style={{ backgroundColor: accent }}
                >
                  Bransjefokus
                </span>
                <h4 className="text-2xl sm:text-3xl font-black uppercase text-white">
                  {activeIndustry.name}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">{activeIndustry.typicalNeeds}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-black/35 border border-white/10 p-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Kjerneområde
                    </p>
                    <p className="text-xs font-bold text-white mt-1.5">{activeIndustry.focus}</p>
                  </div>
                  <div className="bg-black/35 border border-white/10 p-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Anbefalte systemer
                    </p>
                    <p className="text-xs font-bold text-white mt-1.5">{activeIndustry.systems}</p>
                  </div>
                  <div className="bg-black/35 border border-white/10 p-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Bransjeansvarlig
                    </p>
                    <p className="text-xs font-bold text-white mt-1.5 truncate">{activeIndustry.contact}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 relative overflow-hidden border border-white/15 min-h-[260px]">
              <img
                src="/images/regnskap/nordic-building-morning.webp"
                alt="Nordisk næringsbygg i morgensol"
                width={1200}
                height={675}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/70 to-[#090d16]/30" />
              <div className="relative h-full p-6 flex flex-col justify-end space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: accentSoft }}>
                  Fast seniorrådgiver
                </p>
                <p className="text-lg font-black uppercase text-white leading-tight">
                  Revisjonsklar dokumentasjon hver måned
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Tett samspill mellom regnskap, ledelse og revisor sparer både tid og unødvendige merkostnader.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 3 Rådgivningspakker + fotobakgrunn */}
        <section className="relative border-t border-white/15 overflow-hidden">
          <img
            src="/images/regnskap/meeting-room-daylight.webp"
            alt="Nordisk møterom med eikebord"
            width={1200}
            height={675}
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-[#090d16]/90" />
          <div className={`relative ${container} ${compact ? 'py-10' : 'py-16'} space-y-8`}>
            <div className="space-y-1.5">
              <p className="text-xs font-black uppercase tracking-[0.24em]" style={{ color: accentSoft }}>
                Oppdragsmodeller
              </p>
              <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
                Tre rådgivningspakker for vekst og kontroll
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {demo.packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="border p-6 flex flex-col justify-between gap-6"
                  style={{
                    backgroundColor: pkg.highlighted ? '#0f192d' : '#0b101d',
                    borderColor: pkg.highlighted ? accent : 'rgba(255,255,255,0.14)',
                  }}
                >
                  <div className="space-y-3">
                    <p
                      className="text-[10px] font-black uppercase tracking-[0.2em]"
                      style={{ color: pkg.highlighted ? accentSoft : '#94a3b8' }}
                    >
                      {pkg.priceHint}
                    </p>
                    <h4 className="text-xl font-black uppercase text-white">{pkg.name}</h4>
                    <p className="text-xs text-slate-400">{pkg.audience}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{pkg.summary}</p>
                    <ul className="space-y-2 pt-2">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accentSoft }} aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span
                    className="inline-flex items-center justify-center gap-2 py-3 text-xs font-black uppercase tracking-[0.16em] text-white"
                    style={{
                      backgroundColor: pkg.highlighted ? accent : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    Be om oppdragsforslag <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/15 bg-[#05080f] py-8">
          <div className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400`}>
            <div>
              <p className="font-black uppercase tracking-wider text-white">{demo.firmName}</p>
              <p className="mt-1">{demo.location} · {demo.demoEmail}</p>
            </div>
            <p className="text-[11px] uppercase tracking-wider text-slate-500">
              {demo.badgeLabel} · Illustrasjonsmal fra RegnskapsAktuelt
            </p>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 3: DIGITAL ØKONOMI (SkyTall Regnskap & Kontroll)
  // Lys skandinavisk tech-minimalisme (#f2f4f7 + hvit + rounded-3xl),
  // 2-bilders kontorgalleri, interaktiv pakkevelger og FAQ om bytte av fører.
  // ===========================================================================
  if (demo.slug === 'digital-okonomi') {
    const activePkg = demo.packages[safePackageIdx] || demo.packages[0];

    return (
      <div className="bg-[#f2f4f7] text-slate-900 font-sans overflow-hidden">
        {/* Minimalistisk flytende header */}
        <header className="bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className={`${container} h-[74px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <AccountingBrandMark slug="digital-okonomi" short={demo.firmShort} accent={accent} size={40} />
              <div className="min-w-0">
                <p className="font-bold text-base sm:text-lg tracking-tight text-slate-900 leading-none truncate">
                  {demo.firmName}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                  {demo.badgeLabel} · {demo.location}
                </p>
              </div>
            </div>

            <nav aria-label="Meny digitalt regnskapskontor" className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600">
              <span className="text-slate-900">Tjenester</span>
              <span>Pakker</span>
              <span>Bytte regnskapsfører</span>
              <span>Systemer</span>
              <span
                className="inline-flex items-center px-5 py-2.5 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                Prøv oss uforpliktende
              </span>
            </nav>
          </div>
        </header>

        {/* 1. Lys Split-Hero */}
        <section className={`${container} ${compact ? 'py-8' : 'py-12 lg:py-16'}`}>
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold"
                style={{ backgroundColor: accentSoft, color: accent }}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {demo.badgeLabel} · 100 % skybasert
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
                {demo.heroTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {demo.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <span
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  Få fastpristilbud <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center px-6 py-3.5 rounded-full text-xs font-bold bg-[#f2f4f7] text-slate-800 border border-slate-200">
                  Slik fungerer byttet
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                {demo.stats.map((st) => (
                  <div key={st.label}>
                    <p className="text-sm sm:text-base font-extrabold text-slate-900">{st.value}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-3xl overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100">
                <img
                  src={demo.heroImage}
                  alt={demo.heroAlt}
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {demo.systems.slice(0, 4).map((sys, idx) => (
                  <div
                    key={sys.name}
                    className="rounded-2xl bg-[#f2f4f7] px-3.5 py-2.5 flex items-center gap-2.5"
                  >
                    <SystemGlyph index={idx} accent={accent} />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{sys.name}</p>
                      <p className="text-[10px] text-slate-500 truncate">{sys.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. 2-bilders kontorgalleri + 4 digitale gevinster */}
        <section className={`${container} pb-12 space-y-6`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/regnskap/desk-laptop-minimal.webp"
                  alt="Minimalistisk skrivebord med laptop og notatbok"
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                  Automatisert hverdag
                </p>
                <h3 className="text-lg font-bold text-slate-900">
                  Ta bilde av kvitteringen – resten går automatisk
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Med EHF, mobilapp og direkte bankintegrasjon slipper du bilagspermer og manuell oppfølging.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/regnskap/meeting-room-daylight.webp"
                  alt="Lyst nordisk møterom med eikebord og kaffekopper"
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                  Ekte mennesker i bakgrunnen
                </p>
                <h3 className="text-lg font-bold text-slate-900">
                  Digital arbeidsflyt kombinert med fast rådgiver
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Teknologien tar rutinejobben, slik at rådgiveren din kan bruke tiden på skatt, lønn og vekst.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interaktiv Pakkevelger */}
        <section className={`${container} pb-12`}>
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                  Velg nivå som passer bedriften
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  Interaktiv pakkevelger
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {demo.packages.map((pkg, idx) => {
                  const active = idx === safePackageIdx;
                  return (
                    <button
                      key={pkg.name}
                      type="button"
                      onClick={() => setSelectedPackageIdx(idx)}
                      className="min-h-[42px] px-4 rounded-full text-xs font-bold border transition-colors"
                      style={{
                        backgroundColor: active ? accent : '#f2f4f7',
                        borderColor: active ? accent : '#e2e8f0',
                        color: active ? '#ffffff' : '#1e293b',
                      }}
                    >
                      {pkg.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#f2f4f7] rounded-3xl p-6 sm:p-8">
              <div className="lg:col-span-7 space-y-3">
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: accentSoft, color: accent }}
                >
                  {activePkg.priceHint}
                </span>
                <h4 className="text-2xl font-extrabold text-slate-900">{activePkg.name}</h4>
                <p className="text-xs font-semibold text-slate-500">{activePkg.audience}</p>
                <p className="text-sm text-slate-700 leading-relaxed">{activePkg.summary}</p>
              </div>
              <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Inkludert i pakken
                </p>
                <ul className="space-y-2">
                  {activePkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-slate-800">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FAQ om bytte av regnskapsfører */}
        <section className={`${container} pb-14 space-y-6`}>
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5" style={{ color: accent }} aria-hidden="true" />
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              Ofte stilte spørsmål om bytte av regnskapsfører
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {demo.faq.map((item) => (
              <div
                key={item.q}
                className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-2"
              >
                <h4 className="text-sm font-bold text-slate-900">{item.q}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="bg-white border-t border-slate-200 py-8">
          <div className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500`}>
            <p className="font-semibold text-slate-800">
              {demo.firmName} · {demo.demoEmail}
            </p>
            <p>{demo.badgeLabel} · Illustrasjonsmal fra RegnskapsAktuelt</p>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 4: LOKAL REGNSKAPSFØRER (Bakken Regnskapskontor)
  // Varm kremhvit Bento-mosaikk (#faf7f2) med fargeblokker («Enkelt å bytte
  // regnskapsfører» + «Fast kontaktperson lokalt»), 3-bilders kontorkollasj,
  // tjenesteoversikt og direkte kontakt.
  // ===========================================================================
  if (demo.slug === 'lokal-regnskapsforer') {
    return (
      <div className="bg-[#faf7f2] text-stone-900 font-sans overflow-hidden">
        {/* Varm lokal toppbar */}
        <header className="bg-[#faf7f2] border-b border-stone-200">
          <div className={`${container} h-[74px] flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-3 min-w-0">
              <AccountingBrandMark slug="lokal-regnskapsforer" short={demo.firmShort} accent={accent} size={42} />
              <div className="min-w-0">
                <p className="font-extrabold text-lg tracking-tight text-stone-900 leading-none truncate">
                  {demo.firmName}
                </p>
                <p className="text-[11px] text-stone-500 mt-0.5 truncate">
                  {demo.location} · {demo.badgeLabel}
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4 text-xs font-semibold text-stone-700">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" style={{ color: accent }} aria-hidden="true" />
                Kom innom på kaffe
              </span>
              <span
                className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                Ta en uforpliktende prat
              </span>
            </div>
          </div>
        </header>

        {/* 1. Bento-mosaikk Hero + Fargeblokker */}
        <section className={`${container} ${compact ? 'py-8' : 'py-12'} space-y-6`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Hovedkort */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 sm:p-9 flex flex-col justify-between gap-6 shadow-sm">
              <div className="space-y-4">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: accentSoft, color: accent }}
                >
                  <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                  {demo.badgeLabel} · Nært og personlig
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 leading-[1.1]">
                  {demo.heroTitle}
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {demo.heroSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <span
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  Avtal uforpliktende prat <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center px-5 py-3 rounded-xl text-xs font-bold bg-stone-100 text-stone-800 border border-stone-200">
                  Se våre tjenester
                </span>
              </div>
            </div>

            {/* 2 Fargeblokker til høyre */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div
                className="rounded-2xl p-6 text-white flex flex-col justify-between gap-4 shadow-sm"
                style={{ backgroundColor: accent }}
              >
                <div className="flex items-center justify-between">
                  <RefreshCw className="w-6 h-6 text-white/90" aria-hidden="true" />
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-white/15 px-2.5 py-1 rounded-full">
                    Null stress
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-black">Enkelt å bytte regnskapsfører</h3>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    Vi ordner all overføring av bilag, saldobalanse og tilganger i Altinn fra ditt gamle kontor.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl p-6 bg-stone-900 text-stone-100 flex flex-col justify-between gap-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <Users className="w-6 h-6" style={{ color: accentSoft }} aria-hidden="true" />
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-full text-stone-300">
                    Alltid 1:1
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-white">Fast kontaktperson lokalt</h3>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    Ingen kundesenter-kø. Du snakker direkte med regnskapsføreren som kjenner bedriften din.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. 3-bilders kontorkollasj */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-6 rounded-2xl overflow-hidden border border-stone-200 aspect-[16/10] bg-stone-200">
              <img
                src={demo.heroImage}
                alt={demo.heroAlt}
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-3 rounded-2xl overflow-hidden border border-stone-200 aspect-[16/10] md:aspect-auto bg-stone-200">
              <img
                src="/images/regnskap/meeting-room-daylight.webp"
                alt="Møterom med eikebord og kaffekopper"
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-3 rounded-2xl overflow-hidden border border-stone-200 aspect-[16/10] md:aspect-auto bg-stone-200">
              <img
                src="/images/regnskap/desk-laptop-minimal.webp"
                alt="Ryddig skrivebord med laptop og notatbok"
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 3. Tjenesteoversikt i Bento-kort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {demo.services.map((srv) => (
              <div
                key={srv.name}
                className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: accentSoft, color: accent }}
                  >
                    {srv.tag}
                  </span>
                  <h3 className="text-base font-extrabold text-stone-900">{srv.name}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{srv.summary}</p>
                </div>
                <ul className="space-y-1.5 border-t border-stone-100 pt-3">
                  {srv.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-1.5 text-xs text-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 4. Direkte kontaktkort */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                Direkte kontakt · {demo.badgeLabel}
              </p>
              <h3 className="text-xl font-black text-stone-900">
                Stikk innom eller send en melding
              </h3>
              <p className="text-xs text-stone-600">
                Vi støtter Tripletex, PowerOffice Go og Fiken – og forklarer tallene på vanlig norsk.
              </p>
            </div>
            <div className="space-y-2 text-xs text-stone-700">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin className="w-4 h-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
                {demo.location}
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <Mail className="w-4 h-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
                {demo.demoEmail}
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <Clock className="w-4 h-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
                Man–fre 08:00–16:00
              </p>
            </div>
            <div className="flex md:justify-end">
              <span
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Be om oppringning
              </span>
            </div>
          </div>
        </section>

        <footer className="border-t border-stone-200 py-7 bg-[#f4efe7]">
          <div className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-600`}>
            <p className="font-bold text-stone-800">{demo.firmName}</p>
            <p>{demo.badgeLabel} · Illustrasjonsmal fra RegnskapsAktuelt</p>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // MAL 1 (STANDARD): KLASSISK REGNSKAPSKONTOR (Fjordbyen Regnskap)
  // Tillitsvekkende portal med Georgia serif, 4 fotokort for tjenester,
  // systemoversikt (Tripletex / PowerOffice / Fiken) og «Be om uforpliktende tilbud».
  // ===========================================================================
  return (
    <div className="bg-[#fafaf8] text-slate-900 font-sans overflow-hidden">
      {/* Klassisk toppbar */}
      <div className="border-b border-stone-200 bg-white">
        <div className={`${container} py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500`}>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" style={{ color: accent }} aria-hidden="true" />
            {demo.location}
          </span>
          <span className="font-semibold" style={{ color: accent }}>
            {demo.badgeLabel} · {demo.demoEmail}
          </span>
        </div>
      </div>

      {/* Hovedheader */}
      <header className="bg-white border-b border-stone-200">
        <div className={`${container} h-[76px] flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-3 min-w-0">
            <AccountingBrandMark slug="regnskapskontor" short={demo.firmShort} accent={accent} size={44} />
            <div className="min-w-0">
              <p
                className="text-xl font-bold tracking-tight text-slate-900 leading-none truncate"
                style={{ fontFamily: 'Georgia, Cambria, serif' }}
              >
                {demo.firmName}
              </p>
              <p className="text-[11px] text-stone-500 mt-1 truncate">
                {demo.badgeLabel} · Regnskap, lønn &amp; økonomirådgivning
              </p>
            </div>
          </div>

          <nav aria-label="Meny klassisk regnskapskontor" className="hidden lg:flex items-center gap-7 text-xs font-semibold text-stone-700">
            <span className="text-slate-900 border-b-2 pb-1" style={{ borderColor: accent }}>
              Tjenester
            </span>
            <span>Systemer</span>
            <span>Bransjer</span>
            <span>Om kontoret</span>
            <span
              className="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              Be om tilbud
            </span>
          </nav>
        </div>
      </header>

      {/* 1. Full-bleed Klassisk Hero med Georgia serif */}
      <section className="relative">
        <img
          src={demo.heroImage}
          alt={demo.heroAlt}
          width={1200}
          height={675}
          className={`w-full object-cover ${compact ? 'h-[360px] sm:h-[420px]' : 'h-[480px] sm:h-[560px]'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/25" />

        <div className={`absolute inset-0 flex items-center`}>
          <div className={`${container} w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center`}>
            <div className="lg:col-span-8 space-y-4 text-white">
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                {demo.tagline}
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight"
                style={{ fontFamily: 'Georgia, Cambria, serif' }}
              >
                {demo.heroTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {demo.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <span
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  Be om uforpliktende tilbud <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center px-5 py-3 rounded-lg text-xs font-bold border border-white/35 bg-white/10 text-white">
                  Se våre tjenester
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tillitsstripe */}
      <section className="bg-white border-b border-stone-200">
        <div className={`${container} py-6 grid grid-cols-1 sm:grid-cols-3 gap-5`}>
          {demo.stats.map((st) => (
            <div key={st.label} className="flex items-center gap-3.5">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg shrink-0"
                style={{ backgroundColor: accentSoft, color: accent }}
              >
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">{st.value}</p>
                <p className="text-xs text-stone-500">{st.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 4 Fotokort for tjenester */}
      <section className={`${container} ${compact ? 'py-10' : 'py-14'} space-y-8`}>
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
            Våre tjenester
          </p>
          <h3
            className="text-2xl sm:text-3xl font-bold text-slate-900"
            style={{ fontFamily: 'Georgia, Cambria, serif' }}
          >
            Alt bedriften trenger på ett sted
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            Velg full avlastning eller et ryddig samarbeid der dere gjør fakturering selv og vi sikrer kvalitet, lønn og årsoppgjør.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {demo.services.map((srv) => (
            <article
              key={srv.name}
              className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col shadow-sm"
            >
              <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  src={srv.photo}
                  alt={srv.photoAlt}
                  width={1200}
                  height={675}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: accent }}>
                    {srv.tag}
                  </p>
                  <h4
                    className="text-base font-bold text-slate-900"
                    style={{ fontFamily: 'Georgia, Cambria, serif' }}
                  >
                    {srv.name}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">{srv.summary}</p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-stone-100">
                  {srv.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-1.5 text-xs text-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Systemoversikt */}
      <section className="bg-white border-y border-stone-200">
        <div className={`${container} ${compact ? 'py-9' : 'py-12'} space-y-6`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
                Skybaserte regnskapssystemer
              </p>
              <h3
                className="text-2xl font-bold text-slate-900 mt-1"
                style={{ fontFamily: 'Georgia, Cambria, serif' }}
              >
                Vi jobber i systemet som passer din bedrift
              </h3>
            </div>
            <p className="text-xs text-stone-500">Sømløs overgang og oppsett inkludert</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {demo.systems.map((sys, idx) => (
              <div
                key={sys.name}
                className="rounded-xl border border-stone-200 bg-[#fafaf8] p-4 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <SystemGlyph index={idx} accent={accent} />
                  <p className="text-sm font-bold text-slate-900">{sys.name}</p>
                </div>
                <p className="text-xs font-semibold" style={{ color: accent }}>
                  {sys.role}
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">{sys.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interaktiv «Be om uforpliktende tilbud»-seksjon */}
      <section className={`${container} ${compact ? 'py-10' : 'py-14'}`}>
        <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="lg:col-span-6 space-y-3">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest"
              style={{ color: accent }}
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              Uforpliktende prisestimat
            </span>
            <h3
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: 'Georgia, Cambria, serif' }}
            >
              Be om uforpliktende tilbud fra {demo.firmName}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Velg selskapsform og omtrentlig antall bilag per måned, så gir vi deg et konkret og oversiktlig prisforslag innen 1 virkedag.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-stone-600">
              <span className="inline-flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" style={{ color: accent }} aria-hidden="true" />
                Fast kontaktperson
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4" style={{ color: accent }} aria-hidden="true" />
                Enkelt å bytte midt i året
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#fafaf8] rounded-xl border border-stone-200 p-5 space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-800">1. Selskapsform</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['AS', 'ENK', 'Holding', 'Ny'] as const).map((ent) => (
                  <button
                    key={ent}
                    type="button"
                    onClick={() => {
                      setQuoteEntity(ent);
                      setQuoteSent(false);
                    }}
                    className="min-h-[38px] rounded-lg text-xs font-bold border transition-colors"
                    style={{
                      backgroundColor: quoteEntity === ent ? accent : '#ffffff',
                      borderColor: quoteEntity === ent ? accent : '#d6d3d1',
                      color: quoteEntity === ent ? '#ffffff' : '#1e293b',
                    }}
                  >
                    {ent === 'Ny' ? 'Nystartet' : ent}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-800">2. Antall bilag per måned</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'under50' as const, label: 'Under 50' },
                  { id: '50-200' as const, label: '50–200' },
                  { id: 'over200' as const, label: 'Over 200' },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setQuoteVouchers(v.id);
                      setQuoteSent(false);
                    }}
                    className="min-h-[38px] rounded-lg text-xs font-bold border transition-colors"
                    style={{
                      backgroundColor: quoteVouchers === v.id ? accent : '#ffffff',
                      borderColor: quoteVouchers === v.id ? accent : '#d6d3d1',
                      color: quoteVouchers === v.id ? '#ffffff' : '#1e293b',
                    }}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {quoteSent ? (
              <div
                className="rounded-lg p-3.5 text-xs font-medium flex items-start gap-2"
                style={{ backgroundColor: accentSoft, color: '#0f172a' }}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} aria-hidden="true" />
                <span>
                  Demo-simulering: Valgt <strong>{quoteEntity}</strong> med{' '}
                  <strong>{quoteVouchers === 'under50' ? 'under 50' : quoteVouchers === '50-200' ? '50–200' : 'over 200'}</strong>{' '}
                  bilag/mnd. På din ferdige nettside sendes forespørselen rett til kontorets innboks.
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setQuoteSent(true)}
                className="w-full min-h-[44px] rounded-lg text-xs font-bold text-white inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{ backgroundColor: accent }}
              >
                Test tilbudsforespørsel (demo) <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300 py-8">
        <div className={`${container} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs`}>
          <div>
            <p className="font-bold text-white" style={{ fontFamily: 'Georgia, Cambria, serif' }}>
              {demo.firmName}
            </p>
            <p className="text-slate-400 mt-0.5">
              {demo.location} · {demo.demoEmail}
            </p>
          </div>
          <p className="text-slate-400">{demo.badgeLabel} · Illustrasjonsmal fra RegnskapsAktuelt</p>
        </div>
      </footer>
    </div>
  );
}
