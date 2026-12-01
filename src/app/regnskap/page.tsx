import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowLeft,
  Calculator,
  CheckCircle2,
  Coins,
  Globe,
  Layers,
  LayoutGrid,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import DemoShowcase from '@/components/regnskap/DemoShowcase';
import AccountingOrderForm from '@/components/regnskap/AccountingOrderForm';

export const metadata: Metadata = {
  title: 'Nettside for regnskapskontor – 4 900 kr + 690 kr/mnd eks. mva',
  description:
    'Profesjonell, tillitsvekkende hjemmeside for norske regnskapskontor, regnskapsførere og økonomirådgivere. Velg blant 4 ferdige designmaler. 4 900 kr i etablering og 690 kr/mnd eks. mva.',
  alternates: {
    canonical: `https://${SITE_CONFIG.displayDomain}/regnskap`,
  },
  openGraph: {
    title: 'Nettside for regnskapskontor | RegnskapsAktuelt',
    description:
      'Velg blant 4 gjennomarbeidede designmaler tilpasset kontorets profil, systemer og tjenester. 4 900 kr i etablering og 690 kr/mnd eks. mva.',
    url: `https://${SITE_CONFIG.displayDomain}/regnskap`,
    type: 'website',
    locale: 'nb_NO',
    images: [
      {
        url: '/images/regnskap/workspace-fjord-view.webp',
        width: 1200,
        height: 675,
        alt: 'Moderne nettside for norske regnskapskontor fra RegnskapsAktuelt',
      },
    ],
  },
};

const WHY_POINTS = [
  {
    icon: ShieldCheck,
    title: 'Skap tillit før første samtale med nye gründere og daglige ledere',
    description:
      'Før en bedriftsleder overlater regnskap, lønn og skatt til et nytt kontor, sjekker de nettsiden deres. En utdatert eller rotete side skaper tvil – mens en ryddig, moderne profil bekrefter at dere har orden i sysakene.',
  },
  {
    icon: Search,
    title: 'Bli funnet på lokale Google-søk som «regnskapsfører + by»',
    description:
      'Nye bedrifter og selskaper som vil bytte fører søker direkte i Google etter et lokalt regnskapskontor. Vi bygger siden med lynrask ytelse, tydelig struktur og teknisk SEO slik at kontoret dukker opp når kundene leter.',
  },
  {
    icon: Layers,
    title: 'Vis tydelig hvilke systemer dere støtter',
    description:
      'Mange bedrifter velger regnskapsfører ut fra om kontoret jobber i Tripletex, PowerOffice Go, Fiken eller 24SevenOffice. Alle våre maler løfter frem systemkompetansen deres på en klar og overbevisende måte.',
  },
  {
    icon: Calculator,
    title: 'Gjør det enkelt å be om tilbud med selskapsform og bilagsmengde',
    description:
      'I stedet for et generisk kontaktskjema får potensielle kunder en lavterskel inngang der de oppgir selskapsform (AS/ENK), omtrentlig antall bilag og behov – slik at dere kan svare raskt og presist.',
  },
];

const INCLUDED_ITEMS = [
  'Valg mellom 4 gjennomarbeidede maler for regnskap og rådgivning',
  'Tilpasset med kontorets logo, fargeprofil, ansatte og tjenester',
  'Tydelig visning av støttede systemer (Tripletex, PowerOffice, Fiken m.fl.)',
  'Mobiltilpasset design med lynrask lasting og topp Core Web Vitals',
  'Strukturert tilbudsforespørsel med selskapsform og antall bilag',
  'Sikker drift, SSL-sertifikat (https) og løpende teknisk vedlikehold',
  'Teknisk SEO for lokale søk og skreddersydd norsk personvernerklæring',
  'Ingen bindingstid – forutsigbar månedspris uten skjulte kostnader',
];

const FAQ_ITEMS = [
  {
    q: 'Hva koster det totalt, og er det noen bindingstid?',
    a: 'Prisen er 4 900 kr i engangsetablering og 690 kr per måned eks. mva. Det dekker oppsett av valgt mal med kontorets logo, farger, tekst og systemoversikt, samt løpende drift, sikkerhet og SSL. Det er ingen bindingstid.',
  },
  {
    q: 'Kan vi bruke vårt eksisterende domene og beholde e-posten vår?',
    a: 'Ja. Vi hjelper dere med å peke eksisterende domene mot den nye nettsiden uten at e-postkontoer (Microsoft 365, Google Workspace m.m.) blir berørt. Har dere ikke domene ennå, hjelper vi dere med å registrere et.',
  },
  {
    q: 'Kan vi vise hvilke regnskapssystemer og bransjer vi spesialiserer oss på?',
    a: 'Absolutt. Alle de fire malene har egne seksjoner for systemer som Tripletex, PowerOffice Go, Fiken og 24SevenOffice, samt tjenester og bransjefokus tilpasset deres kundegruppe.',
  },
  {
    q: 'Hvor raskt kan den nye nettsiden være klar til lansering?',
    a: 'Fordi vi bygger på fire utprøvde maler spesialdesignet for regnskapskontor, leverer vi et ferdig utkast på få virkedager etter at vi har mottatt logo, fargeprofil og grunnleggende informasjon om kontoret.',
  },
  {
    q: 'Hva med autorisasjon, GDPR og korrekt faktainformasjon?',
    a: 'Vi publiserer kun verifiserte opplysninger dere selv godkjenner – som org.nr., kontaktpersoner, tjenester og eventuell godkjenning/medlemskap dere ønsker å løfte frem. Ryddig norsk personvernerklæring er inkludert.',
  },
];

export default function RegnskapSalesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Nettside for regnskapskontor',
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.siteName,
          url: `https://${SITE_CONFIG.displayDomain}`,
        },
        areaServed: 'NO',
        description:
          'Ferdig oppsatt og driftet hjemmeside for norske regnskapskontor, regnskapsførere og økonomirådgivere basert på 4 valgfrie maler.',
        offers: [
          {
            '@type': 'Offer',
            name: 'Etablering og oppsett',
            price: '4900',
            priceCurrency: 'NOK',
          },
          {
            '@type': 'Offer',
            name: 'Månedlig drift og vedlikehold',
            price: '690',
            priceCurrency: 'NOK',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Tilbake-lenke */}
      <div
        className="flex items-center justify-between border-b pb-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider min-h-[44px] hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Tilbake til {SITE_CONFIG.siteName}-magasinet
        </Link>
        <span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
          {SITE_CONFIG.displayDomain}/regnskap
        </span>
      </div>

      {/* 1. HERO */}
      <section
        className="rounded-2xl overflow-hidden border shadow-sm"
        style={{
          backgroundColor: 'var(--header-bg)',
          color: 'var(--header-ink)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Hjemmesider for norske regnskapskontor
            </span>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12] text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              En moderne nettside for regnskapskontoret – som vinner nye faste bedriftskunder
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
              Nye gründere og daglige ledere vurderer regnskapskontoret ditt på nettet før de tar
              telefonen. Vi leverer en rask, tillitsvekkende hjemmeside basert på fire skreddersydde
              maler – med tydelig systemoversikt og enkel tilbudsforespørsel.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#demoer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg text-sm font-bold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Se de 4 live-demoene
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#bestill"
                className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg text-sm font-bold border border-white/25 text-white hover:bg-white/10 transition-colors"
              >
                Be om forslag til vårt kontor
              </a>
            </div>
          </div>

          {/* Priskort rett i hero */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-white text-zinc-900 p-6 sm:p-7 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-zinc-200 pb-4">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--accent)' }}
                >
                  Fast og oversiktlig pris
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight">4 900 kr</span>
                  <span className="text-xs font-semibold text-zinc-500">
                    engangsetablering eks. mva
                  </span>
                </div>
                <p className="text-sm font-bold text-zinc-800">
                  + 690 kr/mnd{' '}
                  <span className="font-normal text-zinc-500">eks. mva for drift og vedlikehold</span>
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-zinc-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Velg blant 4 ferdige maler – tilpasset kontorets logo og farger</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Tydelig presentasjon av Tripletex, PowerOffice, Fiken &amp; 24SevenOffice</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <span>Ingen bindingstid · Klar på få virkedager</span>
                </li>
              </ul>

              <div
                className="rounded-lg p-3.5 text-xs leading-relaxed"
                style={{ backgroundColor: 'var(--accent-soft)', color: '#064e3b' }}
              >
                <strong>Lønnsomhetsregnestykke:</strong> Årlig drift er 8 280 kr eks. mva. Én
                eneste ny fast bedriftskunde på 3 000–6 000 kr/mnd betaler nettsiden i årevis
                fremover.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIRE GRUNNER */}
      <section aria-labelledby="hvorfor-regnskapsside" className="space-y-8">
        <div className="max-w-3xl space-y-2.5">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Hvorfor oppgradere nettsiden?
          </p>
          <h2
            id="hvorfor-regnskapsside"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Fire grunner til at regnskapskontor trenger en moderne hjemmeside
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Førsteinntrykket avgjør hvem som får forespørselen. En tydelig, rask og faglig sterk
            nettside gjør det enkelt for lokale bedrifter å velge akkurat ditt kontor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="rounded-xl border p-6 space-y-3"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  className="text-lg font-bold"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
                >
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. LØNNSOMHETSREGNESTYKKET */}
      <section
        aria-labelledby="lonnsomhet-regnestykke"
        className="rounded-2xl border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="lg:col-span-7 space-y-3">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <Coins className="w-4 h-4" aria-hidden="true" />
            Regnestykket en regnskapsfører liker
          </div>
          <h2
            id="lonnsomhet-regnestykke"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Én ny fast bedriftskunde betaler nettsiden i årevis fremover
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Et vanlig løpende regnskapsoppdrag for et lite eller mellomstort aksjeselskap ligger
            typisk på 3 000–6 000 kr/mnd eks. mva. Det tilsvarer 36 000–72 000 kr i året i
            gjentakende honorar – fra én eneste kunde som fant kontoret deres i Google.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            className="rounded-xl border p-5 space-y-1"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
          >
            <p className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
              Årlig drift (690 kr × 12)
            </p>
            <p className="text-2xl font-black" style={{ color: 'var(--ink)' }}>
              8 280 kr
            </p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              eks. mva per år (+ 4 900 kr én gang)
            </p>
          </div>
          <div
            className="rounded-xl border p-5 space-y-1"
            style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent)' }}
          >
            <p className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
              1 ny fast AS-kunde
            </p>
            <p className="text-2xl font-black" style={{ color: 'var(--ink)' }}>
              36–72 000 kr
            </p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              3 000–6 000 kr/mnd · gjentakende per år
            </p>
          </div>
        </div>
      </section>

      {/* 4. DE 4 LIVE-DEMOENE */}
      <section id="demoer" aria-labelledby="fire-demoer" className="scroll-mt-24 space-y-8">
        <div className="max-w-3xl space-y-2.5">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            4 ferdige maler – test med eget kontornavn
          </div>
          <h2
            id="fire-demoer"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Velg profilen som passer ditt regnskapskontor
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
            Skriv inn eget kontornavn, velg fokusområde og farge – og utforsk alle fire malene både
            rett i forhåndsvisningen (PC og mobil) og i fullskjerm.
          </p>
        </div>

        <DemoShowcase />
      </section>

      {/* 5. ALT INKLUDERT + 3 ENKLE STEG */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          className="lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="space-y-1.5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              Alt inkludert i pakken
            </p>
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
            >
              Dette får kontoret for 4 900 kr + 690 kr/mnd
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            {INCLUDED_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2.5" style={{ color: 'var(--ink)' }}>
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="lg:col-span-5 rounded-2xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="space-y-1.5">
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              Slik kommer dere i gang
            </p>
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
            >
              Ny nettside i 3 enkle steg
            </h2>
          </div>

          <ol className="space-y-4">
            {[
              {
                step: '01',
                title: 'Velg en av de 4 malene',
                desc: 'Send inn kontornavn, ønsket mal og hvilke regnskapssystemer dere støtter i skjemaet under.',
              },
              {
                step: '02',
                title: 'Vi setter opp et ferdig utkast',
                desc: 'Innen få virkedager får dere en forhåndsvisningslenke tilpasset kontorets profil, tjenester og kontaktpersoner.',
              },
              {
                step: '03',
                title: 'Godkjenn og publiser på eget domene',
                desc: 'Når dere er fornøyde, kobler vi siden til kontorets domene med SSL, teknisk SEO og sikker drift.',
              },
            ].map((s) => (
              <li key={s.step} className="flex items-start gap-3.5">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-white shrink-0"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {s.step}
                </span>
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. OFTE STILTE SPØRSMÅL */}
      <section aria-labelledby="faq-regnskap" className="space-y-6">
        <div className="space-y-1.5">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Spørsmål og svar
          </p>
          <h2
            id="faq-regnskap"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Ofte stilte spørsmål fra regnskapskontor
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border p-5 space-y-2"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                {item.q}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BESTILLINGS- / FORESPØRSELSSKJEMA */}
      <section
        id="bestill"
        aria-labelledby="bestill-heading"
        className="scroll-mt-24 rounded-2xl border p-6 sm:p-10 space-y-6"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-2xl space-y-2">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            Kom i gang uten forpliktelser
          </div>
          <h2
            id="bestill-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--ink)' }}
          >
            Be om uforpliktende forslag til regnskapskontoret deres
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            Fyll ut skjemaet under, så tar vi kontakt innen 1 virkedag. Dere binder dere ikke til
            noe før dere har sett og godkjent forslaget.
          </p>
        </div>

        <div className="max-w-3xl">
          <AccountingOrderForm />
        </div>

        <div
          className="pt-4 border-t flex flex-wrap items-center gap-x-6 gap-y-2 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            Levert av AIChat Norge AS · Org.nr 933 851 222
          </span>
          <span>4 900 kr etablering + 690 kr/mnd eks. mva · Ingen bindingstid</span>
        </div>
      </section>
    </div>
  );
}
