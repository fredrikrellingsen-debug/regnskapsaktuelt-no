'use client';

import React, { useState, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { ACCOUNTING_TEMPLATES } from '@/data/regnskapMaler';
import { ACCOUNTING_FOCUS_PRESETS } from '@/data/regnskapTilpasning';
import {
  submitRegnskapInquiryAction,
  type RegnskapInquiryResult,
} from '@/actions/regnskapInquiry';
import { SITE_CONFIG } from '@/config/site';

function AccountingOrderFormInner() {
  const searchParams = useSearchParams();
  const initialTemplate = searchParams?.get('mal') || 'regnskapskontor';
  const initialFirm = searchParams?.get('kontor') || '';
  const initialFocusId = searchParams?.get('fokus') || '';
  const focusLabel =
    ACCOUNTING_FOCUS_PRESETS.find((f) => f.id === initialFocusId && f.id !== 'standard')?.label ||
    '';

  const validInitial = ACCOUNTING_TEMPLATES.some((t) => t.slug === initialTemplate)
    ? initialTemplate
    : 'regnskapskontor';

  const [selectedTemplate, setSelectedTemplate] = useState<string>(validInitial);
  const [firmName, setFirmName] = useState<string>(initialFirm);
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<RegnskapInquiryResult | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const res = await submitRegnskapInquiryAction(null, formData);
      setResult(res);
      if (res.success) {
        form.reset();
      }
    });
  };

  if (result?.success) {
    return (
      <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-6 sm:p-8 text-emerald-950 space-y-3">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold">Takk for forespørselen!</h3>
            <p className="text-sm text-emerald-900 leading-relaxed">
              Vi har mottatt henvendelsen fra regnskapskontoret deres og tar kontakt på e-post eller
              telefon innen 1 virkedag med et uforpliktende forslag basert på valgt mal.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Skjult honeypot mot spam */}
      <input
        type="text"
        name="website_hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {result?.error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg border flex items-start gap-2.5 text-sm"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent)',
            color: 'var(--ink)',
          }}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
          <span>{result.error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="firm-name"
            className="block text-sm font-semibold mb-1.5"
            style={{ color: 'var(--ink)' }}
          >
            Navn på regnskapskontor / selskap <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input
            id="firm-name"
            name="firmName"
            type="text"
            required
            minLength={2}
            maxLength={120}
            value={firmName}
            onChange={(e) => setFirmName(e.target.value)}
            placeholder="F.eks. Fjordbyen Regnskap AS"
            className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          />
        </div>

        <div>
          <label
            htmlFor="firm-template"
            className="block text-sm font-semibold mb-1.5"
            style={{ color: 'var(--ink)' }}
          >
            Ønsket designmal
          </label>
          <select
            id="firm-template"
            name="template"
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          >
            {ACCOUNTING_TEMPLATES.map((tpl, i) => (
              <option key={tpl.slug} value={tpl.slug}>
                Mal {i + 1}: {tpl.templateName}
              </option>
            ))}
            <option value="usikker">Usikker – hjelp oss å velge</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold mb-1.5"
            style={{ color: 'var(--ink)' }}
          >
            Kontaktperson <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input
            id="contact-name"
            name="contactName"
            type="text"
            required
            minLength={2}
            maxLength={120}
            placeholder="Ditt fulle navn"
            className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold mb-1.5"
            style={{ color: 'var(--ink)' }}
          >
            E-postadresse <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={180}
            placeholder="navn@regnskapskontor.no"
            className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold mb-1.5"
            style={{ color: 'var(--ink)' }}
          >
            Telefon (valgfritt)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            maxLength={40}
            placeholder="+47"
            className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          />
        </div>

        <div>
          <label
            htmlFor="existing-domain"
            className="block text-sm font-semibold mb-1.5"
            style={{ color: 'var(--ink)' }}
          >
            Eksisterende domene (valgfritt)
          </label>
          <input
            id="existing-domain"
            name="existingDomain"
            type="text"
            maxLength={120}
            placeholder="F.eks. fjordbyen-regnskap.no"
            className="w-full min-h-[44px] px-3.5 rounded-lg border text-sm"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="firm-message"
          className="block text-sm font-semibold mb-1.5"
          style={{ color: 'var(--ink)' }}
        >
          Kort om kontoret, systemer dere bruker eller spørsmål (valgfritt)
        </label>
        <textarea
          id="firm-message"
          name="message"
          rows={3}
          maxLength={2000}
          defaultValue={focusLabel ? `Fokusområde: ${focusLabel}. ` : ''}
          placeholder="F.eks. hvilke regnskapssystemer dere støtter (Tripletex, PowerOffice, Fiken), antall ansatte eller ønsker for nettsiden."
          className="w-full p-3.5 rounded-lg border text-sm"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--border)',
            color: 'var(--ink)',
          }}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Sender forespørsel…
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              Be om uforpliktende forslag
            </>
          )}
        </button>

        <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
          Ingen forpliktelse eller bindingstid. Foretrekker du e-post? Send til{' '}
          <a
            href={`mailto:${SITE_CONFIG.editorialEmail}?subject=${encodeURIComponent('Nettside for regnskapskontor')}`}
            className="underline font-semibold"
            style={{ color: 'var(--ink)' }}
          >
            {SITE_CONFIG.editorialEmail}
          </a>
          .
        </p>
      </div>
    </form>
  );
}

export default function AccountingOrderForm() {
  return (
    <React.Suspense fallback={<div className="h-64 rounded-xl bg-emerald-50/60 animate-pulse" />}>
      <AccountingOrderFormInner />
    </React.Suspense>
  );
}
