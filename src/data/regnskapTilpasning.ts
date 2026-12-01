import type {
  AccountingServiceItem,
  AccountingTemplateDemo,
} from './regnskapMaler';

export interface AccountingFocusPreset {
  id: string;
  label: string;
  defaultLocation: string;
  heroImage?: string;
  heroAlt?: string;
  tagline: string;
  heroHeadline: (firm: string) => string;
  heroSubtitle: (firm: string) => string;
  servicesOverride?: () => AccountingServiceItem[];
}

export const ACCOUNTING_FOCUS_PRESETS: AccountingFocusPreset[] = [
  {
    id: 'standard',
    label: 'Standard for malen',
    defaultLocation: '',
    tagline: '',
    heroHeadline: (firm) => `Velkommen til ${firm}`,
    heroSubtitle: (firm) =>
      `Løpende regnskap, lønn, årsoppgjør og personlig økonomirådgivning fra ${firm}.`,
  },
  {
    id: 'regnskapskontor',
    label: 'Regnskapskontor',
    defaultLocation: 'Sentrum · Lokalt kontor',
    heroImage: '/images/regnskap/workspace-fjord-view.webp',
    heroAlt: 'Skandinavisk regnskapskontor med utsikt over fjord og by',
    tagline: 'Trygg løpende bokføring, lønn og årsoppgjør med fast kontaktperson',
    heroHeadline: (firm) => `Trygt regnskap og fast rådgiver hos ${firm}`,
    heroSubtitle: (firm) =>
      `${firm} hjelper lokale aksjeselskaper og enkeltpersonforetak med løpende regnskap, MVA, lønn og årsoppgjør i Tripletex, PowerOffice Go og Fiken.`,
  },
  {
    id: 'digital',
    label: 'Digital regnskapsfører',
    defaultLocation: '100 % skybasert · Hele Norge',
    heroImage: '/images/regnskap/office-nordic-bright.webp',
    heroAlt: 'Lyst moderne skandinavisk kontorlandskap i eik og glass',
    tagline: 'Papirløst skyregnskap, automatisert bilagsflyt og oppdaterte tall i sanntid',
    heroHeadline: (firm) => `Heldigitalt skyregnskap levert av ${firm}`,
    heroSubtitle: (firm) =>
      `Med ${firm} får du sømløs bilagsflyt, bankintegrasjon og løpende oversikt over likviditet og resultat – kombinert med fast kontaktperson når du trenger råd.`,
  },
  {
    id: 'radgivning-cfo',
    label: 'Økonomirådgivning & CFO',
    defaultLocation: 'Forretningskontor · Rådgivning',
    heroImage: '/images/regnskap/boardroom-dark-oak.webp',
    heroAlt: 'Eksklusivt mørkt nordisk styrerom i røkt eik og naturstein',
    tagline: 'Strategisk økonomistyring, budsjett, likviditet og ekstern CFO for vekstbedrifter',
    heroHeadline: (firm) => `Økonomirådgivning og CFO-støtte fra ${firm}`,
    heroSubtitle: (firm) =>
      `${firm} leverer månedsrapporter, likviditetsprognoser, styringsverktøy og finansiell sparring for daglige ledere, styrer og konsern.`,
  },
  {
    id: 'revisjon-skatt',
    label: 'Revisjon & Skatt',
    defaultLocation: 'Næringspark · Fagmiljø',
    heroImage: '/images/regnskap/nordic-building-morning.webp',
    heroAlt: 'Moderne nordisk næringsbygg i glass og tegl i morgensol',
    tagline: 'Kvalitetssikring, skatterådgivning, selskapsstruktur og revisjonsklare årsoppgjør',
    heroHeadline: (firm) => `Skatt, selskapsstruktur og årsoppgjør hos ${firm}`,
    heroSubtitle: (firm) =>
      `${firm} bistår virksomheter og eiere med grundig årsoppgjør, skatteplanlegging, konsernstruktur og trygg kvalitetssikring etter norsk regelverk.`,
  },
];

export function deriveFirmShort(name: string, fallback: string): string {
  const cleaned = name.trim();
  if (!cleaned) return fallback;
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return words[0].slice(0, 3).toUpperCase();
  }
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function slugifyFirmDomain(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base ? `${base}.no` : 'ditt-regnskapskontor.no';
}

export function buildCustomizedAccountingDemo(
  base: AccountingTemplateDemo,
  customFirmName?: string,
  customFocusId?: string,
  customLocation?: string
): AccountingTemplateDemo {
  const firmName = customFirmName?.trim() || base.firmName;
  const isCustomFirm = Boolean(customFirmName?.trim());
  const focus = ACCOUNTING_FOCUS_PRESETS.find((f) => f.id === customFocusId);
  const useFocus = Boolean(focus && focus.id !== 'standard');

  const domain = isCustomFirm
    ? slugifyFirmDomain(firmName)
    : base.demoEmail.split('@')[1] || 'regnskap-demo.no';
  const firmShort = isCustomFirm ? deriveFirmShort(firmName, base.firmShort) : base.firmShort;

  const location =
    customLocation?.trim() ||
    (useFocus && focus?.defaultLocation ? `${firmName} · ${focus.defaultLocation}` : base.location);

  const tagline = useFocus && focus?.tagline ? focus.tagline : base.tagline;

  let heroTitle = base.heroTitle;
  if (useFocus && focus) {
    heroTitle =
      base.slug === 'radgivning-revisjon'
        ? focus.heroHeadline(firmName).toUpperCase()
        : focus.heroHeadline(firmName);
  } else if (isCustomFirm) {
    if (base.slug === 'radgivning-revisjon') {
      heroTitle = `PRESIS ØKONOMISTYRING OG RÅDGIVNING HOS ${firmName.toUpperCase()}`;
    } else if (base.slug === 'digital-okonomi') {
      heroTitle = `Moderne regnskap i skyen med ${firmName}`;
    } else if (base.slug === 'lokal-regnskapsforer') {
      heroTitle = `Din lokale regnskapsfører – ${firmName}`;
    } else {
      heroTitle = `Ryddig regnskap og personlig rådgivning hos ${firmName}`;
    }
  }

  const heroSubtitle =
    useFocus && focus
      ? focus.heroSubtitle(firmName)
      : isCustomFirm
      ? `${firmName} tar hånd om løpende bokføring, lønn, MVA, årsoppgjør og økonomirådgivning – med fast kontaktperson og moderne skybaserte systemer.`
      : base.heroSubtitle;

  const industries = isCustomFirm
    ? base.industries.map((ind) => ({
        ...ind,
        contact: `${ind.contact.split('@')[0]}@${domain}`,
      }))
    : base.industries;

  return {
    ...base,
    firmName,
    firmShort,
    badgeLabel: isCustomFirm ? 'Din forhåndsvisning' : base.badgeLabel,
    location,
    tagline,
    heroTitle,
    heroSubtitle,
    heroImage: useFocus && focus?.heroImage ? focus.heroImage : base.heroImage,
    heroAlt: useFocus && focus?.heroAlt ? focus.heroAlt : base.heroAlt,
    demoEmail: `post@${domain}`,
    industries,
  };
}
