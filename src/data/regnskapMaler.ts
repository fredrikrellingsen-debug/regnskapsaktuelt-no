export type AccountingTemplateSlug =
  | 'regnskapskontor'
  | 'radgivning-revisjon'
  | 'digital-okonomi'
  | 'lokal-regnskapsforer';

export interface AccountingServiceItem {
  name: string;
  tag: string;
  summary: string;
  deliverables: string[];
  photo: string;
  photoAlt: string;
}

export interface AccountingIndustryItem {
  name: string;
  focus: string;
  typicalNeeds: string;
  systems: string;
  contact: string;
}

export interface AccountingPackageItem {
  name: string;
  audience: string;
  priceHint: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export interface AccountingSystemItem {
  name: string;
  role: string;
  note: string;
}

export interface AccountingFaqItem {
  q: string;
  a: string;
}

export interface AccountingTemplateDemo {
  slug: AccountingTemplateSlug;
  templateName: string;
  shortLabel: string;
  bestFor: string;
  summary: string;
  highlights: string[];
  firmName: string;
  firmShort: string;
  badgeLabel: string;
  location: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  defaultAccent: string;
  defaultAccentSoft: string;
  darkHero: boolean;
  demoEmail: string;
  demoPhone: string;
  systems: AccountingSystemItem[];
  stats: { label: string; value: string }[];
  services: AccountingServiceItem[];
  industries: AccountingIndustryItem[];
  packages: AccountingPackageItem[];
  faq: AccountingFaqItem[];
}

export const ACCOUNTING_COLOR_PRESETS = [
  { name: 'Smaragd', hex: '#047857', soft: '#d1fae5' },
  { name: 'Fjordblå', hex: '#1d4ed8', soft: '#dbeafe' },
  { name: 'Nordisk marine', hex: '#1e3a5f', soft: '#e0ecfa' },
  { name: 'Skifergrønn', hex: '#0f766e', soft: '#ccfbf1' },
  { name: 'Varm bronse', hex: '#9a3412', soft: '#ffedd5' },
  { name: 'Antrasitt', hex: '#334155', soft: '#e2e8f0' },
] as const;

const COMMON_SYSTEMS: AccountingSystemItem[] = [
  { name: 'Tripletex', role: 'Komplett skybasert ERP', note: 'Prosjekt, timeføring, lønn og bilagsflyt' },
  { name: 'PowerOffice Go', role: 'Effektivt regnskap & lønn', note: 'Automatisk bankavstemming og rapportering' },
  { name: 'Fiken', role: 'Enkelt for gründere og små AS', note: 'Ryddig samarbeid med fast regnskapsfører' },
  { name: '24SevenOffice', role: 'Vekstbedrifter & konsern', note: 'Skalerbar økonomi, integrasjoner og logistikk' },
];

export const ACCOUNTING_TEMPLATES: AccountingTemplateDemo[] = [
  {
    slug: 'regnskapskontor',
    templateName: 'Klassisk Regnskapskontor',
    shortLabel: 'Regnskapskontor',
    bestFor: 'Etablerte lokale regnskapskontorer som vil kombinere tyngde, varme og tydelig tjenesteoversikt',
    summary:
      'Tillitsvekkende redaksjonell portal med klassisk seriff-typografi, fire fotokort for kjerneområdene, tydelig systemoversikt og enkel tilbudsforespørsel.',
    highlights: [
      '4 fotokort for Løpende regnskap, Lønn & HR, Årsoppgjør og Rådgivning',
      'Tydelig oversikt over støttede systemer (Tripletex, PowerOffice, Fiken)',
      'Lavterskel inngang til «Be om uforpliktende tilbud» med selskapsform',
    ],
    firmName: 'Fjordbyen Regnskap',
    firmShort: 'FR',
    badgeLabel: 'Demokontor',
    location: 'Fjordbyen Sentrum · Storgata 14',
    tagline: 'Trygg økonomistyring og fast regnskapsfører for lokale bedrifter',
    heroTitle: 'Ryddig regnskap og personlig rådgivning for bedrifter i vekst',
    heroSubtitle:
      'Vi tar hånd om løpende bokføring, lønn, MVA og årsoppgjør – slik at du kan bruke tiden på kundene dine, med full oversikt over tallene hele året.',
    heroImage: '/images/regnskap/workspace-fjord-view.webp',
    heroAlt: 'Rolig skandinavisk regnskapskontor med panoramautsikt over norsk fjord og by',
    defaultAccent: '#047857',
    defaultAccentSoft: '#d1fae5',
    darkHero: true,
    demoEmail: 'post@fjordbyen-regnskap-demo.no',
    demoPhone: 'Demotelefon · Visning',
    systems: COMMON_SYSTEMS,
    stats: [
      { label: 'Fast kontaktperson', value: 'Alltid 1:1' },
      { label: 'Skybaserte systemer', value: '4 plattformer' },
      { label: 'Svar på forespørsel', value: 'Innen 1 virkedag' },
    ],
    services: [
      {
        name: 'Løpende regnskap & MVA',
        tag: 'Kjerneleveranse',
        summary: 'Kontinuerlig bilagsføring, bankavstemming, fakturering og terminvis MVA-rapportering uten overraskelser.',
        deliverables: ['Automatisk bilagsflyt', 'Månedlig resultatoversikt', 'Fristkontroll Altinn'],
        photo: '/images/regnskap/desk-laptop-minimal.webp',
        photoAlt: 'Ryddig skrivebord i lyst tre med laptop og notatbok',
      },
      {
        name: 'Lønn & HR-administrasjon',
        tag: 'A-melding & feriepenger',
        summary: 'Korrekt lønnskjøring til fast tid, håndtering av sykepenger, reiseregninger og løpende rapportering.',
        deliverables: ['Fast lønnskjøring', 'A-melding og skattetrekk', 'Refusjon og fravær'],
        photo: '/images/regnskap/office-nordic-bright.webp',
        photoAlt: 'Lyst skandinavisk kontorlandskap med glassvegger og eiketre',
      },
      {
        name: 'Årsoppgjør & Skatt',
        tag: 'Selskap & eier',
        summary: 'Grundig gjennomgang av balanse, avskrivninger, skattemelding og årsregnskap for både AS og ENK.',
        deliverables: ['Skattemelding og noter', 'Aksjonærregisteroppgave', 'Utbytte- og skatteplan'],
        photo: '/images/regnskap/meeting-room-daylight.webp',
        photoAlt: 'Lyst nordisk møterom med eikebord og kaffekopper',
      },
      {
        name: 'Økonomirådgivning',
        tag: 'Styringsverktøy',
        summary: 'Budsjett, likviditetsprognoser og sparringsmøter når bedriften skal ansette, investere eller omorganisere.',
        deliverables: ['Likviditetsbudsjett', 'Lønnsomhetsanalyse', 'Sparring ved selskapsvalg'],
        photo: '/images/regnskap/nordic-building-morning.webp',
        photoAlt: 'Moderne nordisk næringsbygg i morgensol',
      },
    ],
    industries: [
      {
        name: 'Håndverk & Entreprenør',
        focus: 'Prosjektregnskap og timefangst',
        typicalNeeds: 'Tett oppfølging av dekningsgrad per prosjekt, viderefakturering og sesongsvingninger.',
        systems: 'Tripletex · PowerOffice Go',
        contact: 'prosjekt@fjordbyen-regnskap-demo.no',
      },
      {
        name: 'Handel & Servering',
        focus: 'Kasseintegrasjon og varelager',
        typicalNeeds: 'Daglige kasseoppgjør, lønn til deltidsansatte og kontroll på varekostnad.',
        systems: 'PowerOffice Go · 24SevenOffice',
        contact: 'handel@fjordbyen-regnskap-demo.no',
      },
      {
        name: 'Konsulent & Tjenester',
        focus: 'Timefakturering og likviditet',
        typicalNeeds: 'Effektiv fakturaflyt, utbytteplanlegging og tydelige nøkkeltall per måned.',
        systems: 'Tripletex · Fiken',
        contact: 'raadgivning@fjordbyen-regnskap-demo.no',
      },
      {
        name: 'Eiendom & Holding',
        focus: 'Konsern, leieinntekter og skatt',
        typicalNeeds: 'Oversiktlig rapportering for investeringsselskaper, MVA-justering og årsoppgjør.',
        systems: 'PowerOffice Go · Tripletex',
        contact: 'eiendom@fjordbyen-regnskap-demo.no',
      },
    ],
    packages: [
      {
        name: 'Gründer & ENK',
        audience: 'Enkeltpersonforetak og nyoppstartede',
        priceHint: 'Fast månedspris etter bilagsmengde',
        summary: 'Trygg start med kontroll på bilag, frister, MVA og skattemelding.',
        features: ['Løpende bokføring og kontroll', 'MVA-melding og fristvarsel', 'Årsoppgjør og næringsspesifikasjon'],
      },
      {
        name: 'Vekst-AS',
        audience: 'Aksjeselskaper med 1–15 ansatte',
        priceHint: 'Mest valgt for lokale bedrifter',
        summary: 'Komplett regnskap, lønn, rapportering og fast rådgiver som kjenner selskapet.',
        features: ['Full bokføring og remittering', 'Lønn, A-melding og reiseregninger', 'Kvartalsvis gjennomgang med rådgiver'],
        highlighted: true,
      },
      {
        name: 'Komplett Økonomiavdeling',
        audience: 'Etablerte bedrifter og konsern',
        priceHint: 'Skreddersydd oppdragsavtale',
        summary: 'Vi fungerer som selskapets eksterne controller med månedsrapporter og styreunderlag.',
        features: ['Månedlig styrerapport og KPI-er', 'Budsjett og likviditetsprognose', 'Konsern- og skatterådgivning'],
      },
    ],
    faq: [
      {
        q: 'Er det vanskelig å bytte regnskapsfører midt i året?',
        a: 'Nei, vi håndterer hele overgangen for dere. Vi innhenter nødvendig dokumentasjon fra tidligere fører, setter opp tilganger i skyen og sørger for at ingen frister glipper.',
      },
      {
        q: 'Må vi bytte regnskapssystem for å bli kunde?',
        a: 'Som regel ikke. Vi jobber daglig i Tripletex, PowerOffice Go, Fiken og 24SevenOffice, og tilpasser arbeidsflyten etter det som passer bedriften best.',
      },
      {
        q: 'Hva avgjør prisen på løpende regnskap?',
        a: 'Prisen baseres på selskapsform, antall bilag per måned, om dere har ansatte med lønn, og hvor mye dere ønsker å gjøre selv kontra å sette bort til oss.',
      },
    ],
  },
  {
    slug: 'radgivning-revisjon',
    templateName: 'Rådgivning & Revisjon',
    shortLabel: 'Rådgivning & CFO',
    bestFor: 'Rådgivningsmiljøer, CFO-for-hire, skatterådgivere og kontorer rettet mot større AS og konsern',
    summary:
      'Mørk, eksklusiv profil med skarpe 0px hjørner, styreromsfotografi, interaktiv bransjevelger og strukturerte rådgivningspakker for daglige ledere og styrer.',
    highlights: [
      'Skarp, mørk rådgivningsprofil (#090d16) som skiller seg ut i bransjen',
      'Interaktiv bransjevelger (Bygg & Eiendom, Handel, Konsulent & Tech, Holding)',
      '3 tydelige rådgivningspakker for styre, ledelse og konsern',
    ],
    firmName: 'Nordisk Økonomi & Rådgivning',
    firmShort: 'NØR',
    badgeLabel: 'Demokontor',
    location: 'Bjørvika · Dronning Eufemias gate (Demo)',
    tagline: 'Finansiell styring, skatt og selskapsrådgivning for ambisiøse virksomheter',
    heroTitle: 'PRESIS ØKONOMISTYRING FOR LEDELSE OG STYRER',
    heroSubtitle:
      'Fra konsernrapportering og likviditetsstyring til selskapsstruktur, transaksjonsstøtte og løpende CFO-sparring – levert av erfarne rådgivere.',
    heroImage: '/images/regnskap/boardroom-dark-oak.webp',
    heroAlt: 'Eksklusivt mørkt styrerom i røkt eik og naturstein med dempet belysning',
    defaultAccent: '#047857',
    defaultAccentSoft: '#a7f3d0',
    darkHero: true,
    demoEmail: 'kontakt@nordisk-okonomi-demo.no',
    demoPhone: 'Demotelefon · Visning',
    systems: COMMON_SYSTEMS,
    stats: [
      { label: 'Rapporteringskadens', value: 'Månedlig styrerapport' },
      { label: 'Kjernefokus', value: 'AS, Holding & Konsern' },
      { label: 'Oppstartsmøte', value: 'Uforpliktende gjennomgang' },
    ],
    services: [
      {
        name: 'CFO-for-hire & Controller',
        tag: 'Ledelsesstøtte',
        summary: 'Fast finansiell sparringspartner i ledermøter med månedsrapportering, KPI-oppfølging og likviditetsstyring.',
        deliverables: ['Styre- og lederpakker', 'Rullerende 12 mnd prognose', 'Margin- og kapitalbinding'],
        photo: '/images/regnskap/boardroom-dark-oak.webp',
        photoAlt: 'Mørkt nordisk styrerom i eik og stein',
      },
      {
        name: 'Skatt, Selskapsstruktur & Holding',
        tag: 'Struktur & eierskap',
        summary: 'Rådgivning ved etablering av holdingselskap, konsernbidrag, fisjon/fusjon og generasjonsskifte.',
        deliverables: ['Skattegjennomgang', 'Konsernstruktur og utbytte', 'Dokumentasjon til revisor'],
        photo: '/images/regnskap/nordic-building-morning.webp',
        photoAlt: 'Nordisk næringsbygg i morgensol',
      },
      {
        name: 'Konsernregnskap & Årsoppgjør',
        tag: 'Kvalitet & frister',
        summary: 'Konsolidering, avstemming og komplett klargjøring av årsregnskap og noter i tett samspill med revisor.',
        deliverables: ['Konsernkonsolidering', 'Komplett årsoppgjørsmappe', 'Revisjonsklare avstemminger'],
        photo: '/images/regnskap/meeting-room-daylight.webp',
        photoAlt: 'Nordisk møterom med eikebord',
      },
      {
        name: 'Transaksjon & Due Diligence',
        tag: 'Kjøp & salg',
        summary: 'Finansiell klargjøring før kapitalinnhenting, oppkjøp eller salg av virksomhet.',
        deliverables: ['Datarom og nøkkeltall', 'Arbeidskapitalanalyse', 'Verdsettelsesunderlag'],
        photo: '/images/regnskap/workspace-fjord-view.webp',
        photoAlt: 'Arbeidsplass med fjordutsikt',
      },
    ],
    industries: [
      {
        name: 'Bygg & Eiendom',
        focus: 'Prosjektstyring, SPV-er og justeringsregler',
        typicalNeeds: 'Kontroll på byggeprosjekter, MVA-kompensasjon, leieavtaler og finansieringsunderlag til bank.',
        systems: 'Tripletex · PowerOffice Go · 24SevenOffice',
        contact: 'eiendom@nordisk-okonomi-demo.no',
      },
      {
        name: 'Handel & E-handel',
        focus: 'Varelager, valuta og betalingsavstemming',
        typicalNeeds: 'Automatisert avstemming mot Klarna, Vipps og nettbutikk samt løpende bruttomargin per kategori.',
        systems: '24SevenOffice · Tripletex',
        contact: 'handel@nordisk-okonomi-demo.no',
      },
      {
        name: 'Konsulent & Tech',
        focus: 'ARR, timeutnyttelse og skalering',
        typicalNeeds: 'Abonnementsinntekter, investor-rapportering, opsjonsordninger og SkatteFUNN-dokumentasjon.',
        systems: 'PowerOffice Go · Tripletex',
        contact: 'tech@nordisk-okonomi-demo.no',
      },
      {
        name: 'Holding & Konsern',
        focus: 'Konsernbidrag, utbytte og investering',
        typicalNeeds: 'Ryddig oppfølging av flere juridiske enheter, konsernmellomværende og skattemessig optimalisering.',
        systems: 'PowerOffice Go · 24SevenOffice',
        contact: 'konsern@nordisk-okonomi-demo.no',
      },
    ],
    packages: [
      {
        name: 'Styringspakke AS',
        audience: 'Vekstselskaper med styrekrav',
        priceHint: 'Fast avtale · månedlig leveranse',
        summary: 'Komplett regnskap kombinert med fast månedsrapport, nøkkeltall og kvartalsmøte.',
        features: ['Løpende regnskap og lønn', 'Månedlig styrerapport med avviksanalyse', 'Årsoppgjør og skattemelding'],
      },
      {
        name: 'Ekstern CFO & Controller',
        audience: 'Bedrifter i vekst eller omstilling',
        priceHint: 'Fast tid per måned',
        summary: 'Aktiv sparringspartner for daglig leder og styre – med budsjett, bankdialog og likviditetsstyring.',
        features: ['Rullerende likviditetsprognose', 'Deltakelse i styre- eller ledermøter', 'Bank- og finansieringsunderlag'],
        highlighted: true,
      },
      {
        name: 'Konsern & Transaksjon',
        audience: 'Konsernstrukturer og holdingselskaper',
        priceHint: 'Etter omfang og antall selskaper',
        summary: 'Helhetlig økonomifunksjon på tvers av mor- og datterselskaper med revisjonsklar dokumentasjon.',
        features: ['Konsernkonsolidering og eliminering', 'Skatt, konsernbidrag og utbytteplan', 'Klargjøring for revisjon og transaksjon'],
      },
    ],
    faq: [
      {
        q: 'Hvordan samarbeider dere med vår eksisterende revisor?',
        a: 'Vi leverer komplette, strukturerte avstemminger og dokumentasjonsmapper direkte i systemet, noe som reduserer revisors tidsbruk og gir en smidig årsoppgjørsprosess.',
      },
      {
        q: 'Kan vi kombinere egen økonomiavdeling med deres rådgivere?',
        a: 'Ja. Mange kunder har egen medarbeider på faktura og bilag, mens vi tar avstemming, lønn, månedsrapportering og CFO-sparring.',
      },
    ],
  },
  {
    slug: 'digital-okonomi',
    templateName: 'Digital Økonomi & Skyregnskap',
    shortLabel: 'Digital økonomi',
    bestFor: 'Moderne, hel-digitale regnskapsbyråer med fokus på automatisering, fastpris-pakker og enkel oppstart',
    summary:
      'Lys skandinavisk tech-minimalisme (#f2f4f7 + hvit + rounded-3xl) med 2-bilders kontorgalleri, interaktiv pakkevelger og tydelig FAQ om å bytte regnskapsfører.',
    highlights: [
      'Luftig skandinavisk tech-design med myke flater og tydelig typografi',
      'Interaktiv pakkevelger (Gründer / ENK, Vekst-AS, Komplett Økonomiavdeling)',
      'Egen «Slik bytter du regnskapsfører på 1-2-3» og FAQ-seksjon',
    ],
    firmName: 'SkyTall Regnskap & Kontroll',
    firmShort: 'STK',
    badgeLabel: 'Demokontor',
    location: '100 % digitalt · Kontor i Trondheim & Oslo (Demo)',
    tagline: 'Heldigitalt regnskap i Tripletex, PowerOffice og Fiken – med ekte mennesker bak',
    heroTitle: 'Moderne regnskap i skyen – uten bilagsrot og uforutsigbare timer',
    heroSubtitle:
      'Vi kobler nettbank, faktura og kassesystem rett inn i regnskapet. Du ser oppdatert resultat og likviditet på mobilen, mens vi passer på frister, lønn og skatt.',
    heroImage: '/images/regnskap/office-nordic-bright.webp',
    heroAlt: 'Lyst moderne skandinavisk kontor i eik og glass med dagslys',
    defaultAccent: '#0f766e',
    defaultAccentSoft: '#ccfbf1',
    darkHero: false,
    demoEmail: 'hei@skytall-demo.no',
    demoPhone: 'Demotelefon · Visning',
    systems: COMMON_SYSTEMS,
    stats: [
      { label: 'Digital bilagsflyt', value: '100 % papirfritt' },
      { label: 'Oppstartstid', value: 'Under 5 dager' },
      { label: 'Fast rådgiver', value: 'Chat, video & telefon' },
    ],
    services: [
      {
        name: 'Automatisert bilagsflyt',
        tag: 'EHF & app',
        summary: 'Fakturaer går rett inn i systemet, bilag skannes med mobilapp og banken avstemmes fortløpende.',
        deliverables: ['EHF inn og ut', 'Mobilapp for kvitteringer', 'Bankintegrasjon'],
        photo: '/images/regnskap/desk-laptop-minimal.webp',
        photoAlt: 'Minimalistisk skrivebord med laptop og kaffekopp',
      },
      {
        name: 'Lønn & Reiseregninger',
        tag: 'Sømløst for ansatte',
        summary: 'Ansatte fører timer og utlegg i app, mens vi kontrollerer og kjører lønn og A-melding til avtalt dato.',
        deliverables: ['Lønnslipper i app', 'Feriepenger og skattetrekk', 'Sykepengeoppfølging'],
        photo: '/images/regnskap/meeting-room-daylight.webp',
        photoAlt: 'Lyst møterom med eikebord',
      },
      {
        name: 'Sanntids nøkkeltall',
        tag: 'Full oversikt',
        summary: 'Oppdatert dashboard som viser hva du har utestående, hva som forfaller av MVA og hva som står igjen på bunnlinjen.',
        deliverables: ['Månedlig resultatrapport', 'MVA- og skatteprognose', 'Kundefordringer'],
        photo: '/images/regnskap/office-nordic-bright.webp',
        photoAlt: 'Lyst nordisk kontorlandskap',
      },
      {
        name: 'Årsoppgjør uten stress',
        tag: 'Alt ferdig i tide',
        summary: 'Fordi regnskapet holdes ajour hver uke, går årsoppgjør og skattemelding raskt og ryddig uten ekstra skippertak.',
        deliverables: ['Årsregnskap og noter', 'Skattemelding for AS/ENK', 'Aksjonærregisteroppgave'],
        photo: '/images/regnskap/workspace-fjord-view.webp',
        photoAlt: 'Rolig arbeidsplass ved fjordutsikt',
      },
    ],
    industries: [
      {
        name: 'Gründere & Nettbutikker',
        focus: 'Shopify, WooCommerce, Vipps og Klarna',
        typicalNeeds: 'Sømløs integrasjon mellom nettbutikk og regnskap uten manuell punsjing av oppgjørsrapporter.',
        systems: 'Tripletex · Fiken',
        contact: 'ehandel@skytall-demo.no',
      },
      {
        name: 'Byråer & Konsulenter',
        focus: 'Timefangst og prosjektfakturering',
        typicalNeeds: 'Rask fakturering av timer, god kontroll på utestående og enkel utleggshåndtering.',
        systems: 'PowerOffice Go · Tripletex',
        contact: 'konsulent@skytall-demo.no',
      },
      {
        name: 'SaaS & Teknologiselskaper',
        focus: 'Periodisering og investorrapportering',
        typicalNeeds: 'Månedlig periodisering av abonnementer, oppdaterte KPI-er og SkatteFUNN-regnskap.',
        systems: 'PowerOffice Go · 24SevenOffice',
        contact: 'tech@skytall-demo.no',
      },
    ],
    packages: [
      {
        name: 'Gründer / ENK',
        audience: 'For deg som driver alene eller er i oppstartsfasen',
        priceHint: 'Fra forutsigbar fastpris',
        summary: 'Du sender inn bilag i appen, vi kontrollerer, bokfører og leverer MVA og skattemelding.',
        features: [
          'Oppsett i Fiken eller Tripletex',
          'Månedlig kontroll og bankavstemming',
          'MVA-melding og årlig skattemelding',
          'Fast kontaktperson på chat og telefon',
        ],
      },
      {
        name: 'Vekst-AS',
        audience: 'For aksjeselskaper med løpende drift og ansatte',
        priceHint: 'Mest populær pakke',
        summary: 'Komplett digitalt regnskap med lønn, remittering, månedsrapport og halvårlig rådgivningsmøte.',
        features: [
          'Full løpende bokføring og EHF-flyt',
          'Lønnskjøring, A-melding og utlegg i app',
          'Månedlig resultat- og likviditetsrapport',
          'Komplett årsoppgjør og aksjonærregister',
        ],
        highlighted: true,
      },
      {
        name: 'Komplett Økonomiavdeling',
        audience: 'For vekstbedrifter som vil ha full avlastning',
        priceHint: 'Skreddersydd fastpris',
        summary: 'Vi tar alt fra fakturaoppfølging og purring til budsjett, styrepakker og løpende rådgivning.',
        features: [
          'Alt i Vekst-AS inkludert',
          'Fast månedlig gjennomgang med seniorrådgiver',
          'Budsjett, likviditetsprognose og KPI-er',
          'Integrasjoner mot nettbutikk, CRM og lager',
        ],
      },
    ],
    faq: [
      {
        q: 'Hvor lang tid tar det å bytte regnskapsfører til oss?',
        a: 'Selve byttet tar normalt 10 minutter av din tid. Du signerer oppdragsavtale digitalt og gir tilgang i Altinn – så henter vi saldobalanse og historikk fra forrige kontor.',
      },
      {
        q: 'Kan vi bytte regnskapsfører når som helst på året?',
        a: 'Ja, du trenger ikke vente til nyttår. Det vanligste er å bytte ved utgangen av en MVA-termin eller et månedsskifte, og vi koordinerer dato med deg.',
      },
      {
        q: 'Hva om vi ønsker å gjøre fakturering og noe bilagsføring selv?',
        a: 'Det legger vi enkelt opp til. Vi avtaler en tydelig arbeidsfordeling slik at du bare betaler for det vi faktisk gjør.',
      },
      {
        q: 'Får vi fast kontaktperson selv om kontoret er heldigitalt?',
        a: 'Ja. Du får en fast kundeansvarlig som kjenner bedriften din, og som du når direkte på telefon, e-post eller videomøte.',
      },
    ],
  },
  {
    slug: 'lokal-regnskapsforer',
    templateName: 'Lokal Regnskapsfører (Bento)',
    shortLabel: 'Lokal regnskapsfører',
    bestFor: 'Nære, personlige regnskapskontorer i by og bygd som vil vise frem lokal forankring og lav terskel',
    summary:
      'Varm kremhvit Bento-mosaikk med tydelige fargeblokker («Enkelt å bytte regnskapsfører» + «Fast kontaktperson lokalt»), 3-bilders kontorkollasj og direkte kontakt.',
    highlights: [
      'Varm, menneskelig Bento-layout som føles lokal og tilgjengelig',
      'Fargeblokker som fjerner friksjon rundt bytte av regnskapsfører',
      '3-bilders kontorkollasj, tydelig tjenesteoversikt og direkte kontaktkort',
    ],
    firmName: 'Bakken Regnskapskontor',
    firmShort: 'BR',
    badgeLabel: 'Demokontor',
    location: 'Torggata 8 · Parkering rett utenfor (Demo)',
    tagline: 'Din lokale regnskapsfører – lett å nå, enkel å snakke med',
    heroTitle: 'En lokal regnskapsfører som kjenner næringslivet der du driver',
    heroSubtitle:
      'Enten du driver snekkerfirma, frisørsalong, gårdsbruk eller aksjeselskap i vekst, får du en fast kontaktperson du kan stikke innom med en kaffekopp eller ringe når du lurer på noe.',
    heroImage: '/images/regnskap/office-lounge-warm.webp',
    heroAlt: 'Varmt og innbydende lokalt regnskapskontor med lenestoler i ull, treverk og dagslys',
    defaultAccent: '#9a3412',
    defaultAccentSoft: '#ffedd5',
    darkHero: false,
    demoEmail: 'post@bakken-regnskap-demo.no',
    demoPhone: 'Demotelefon · Visning',
    systems: COMMON_SYSTEMS.slice(0, 3),
    stats: [
      { label: 'Lokal forankring', value: 'Møt oss på kontoret' },
      { label: 'Responstid', value: 'Raskt og personlig' },
      { label: 'Systemer', value: 'Tripletex, PowerOffice & Fiken' },
    ],
    services: [
      {
        name: 'Regnskap & Bokføring',
        tag: 'Ryddig hver måned',
        summary: 'Vi holder bilag, bank og MVA helt ajour – enten du tar bilde av kvitteringen på mobilen eller kommer innom.',
        deliverables: ['Løpende bokføring', 'MVA-oppgjør', 'Fakturering ved behov'],
        photo: '/images/regnskap/office-lounge-warm.webp',
        photoAlt: 'Varmt lokalt regnskapskontor',
      },
      {
        name: 'Lønn & Ansatte',
        tag: 'Riktig til rett tid',
        summary: 'Vi ordner lønnskjøring, A-melding, feriepenger og sykepengerefusjon uten at du må sette deg inn i regelverket.',
        deliverables: ['Månedlig lønn', 'A-melding', 'Feriepengeoversikt'],
        photo: '/images/regnskap/meeting-room-daylight.webp',
        photoAlt: 'Lyst møterom med kaffekopper',
      },
      {
        name: 'Årsoppgjør & Skattemelding',
        tag: 'For både AS og ENK',
        summary: 'Vi går gjennom tallene sammen med deg i god tid før fristen, slik at du vet hva som kommer i skatt og utbytte.',
        deliverables: ['Årsregnskap', 'Skattemelding', 'Gjennomgang på kontoret'],
        photo: '/images/regnskap/desk-laptop-minimal.webp',
        photoAlt: 'Skrivebord med laptop og notatbok',
      },
      {
        name: 'Oppstart & Selskapsvalg',
        tag: 'For nye gründere',
        summary: 'Usikker på om du bør starte ENK eller AS? Vi tar en uforpliktende prat og hjelper deg med riktig oppsett fra dag én.',
        deliverables: ['Valg av selskapsform', 'MVA-registrering', 'Oppsett av regnskapssystem'],
        photo: '/images/regnskap/nordic-building-morning.webp',
        photoAlt: 'Nordisk kontorbygg i morgensol',
      },
    ],
    industries: [
      {
        name: 'Håndverk & Bygg',
        focus: 'Snekker, elektro, rør og maskinentreprenør',
        typicalNeeds: 'Enkel time- og bilagsføring rett fra mobilen og god kontroll på MVA-terminene.',
        systems: 'Tripletex · PowerOffice Go',
        contact: 'post@bakken-regnskap-demo.no',
      },
      {
        name: 'Butikk, Kafé & Frisør',
        focus: 'Lokale serverings- og handelsbedrifter',
        typicalNeeds: 'Smarte kassekoblinger og trygg lønnskjøring for faste og ekstrahjelper.',
        systems: 'PowerOffice Go · Fiken',
        contact: 'post@bakken-regnskap-demo.no',
      },
      {
        name: 'Selvstendige & ENK',
        focus: 'Terapeuter, konsulenter, transport og landbruk',
        typicalNeeds: 'Forutsigbar pris, forskuddsskatt-kontroll og en person som forklarer tallene på vanlig norsk.',
        systems: 'Fiken · Tripletex',
        contact: 'post@bakken-regnskap-demo.no',
      },
    ],
    packages: [
      {
        name: 'Liten bedrift / ENK',
        audience: 'Selvstendig næringsdrivende',
        priceHint: 'Enkel månedsavtale',
        summary: 'Alt du trenger for å ha full orden på bilag, MVA og skattemelding.',
        features: ['Kontroll og bokføring', 'MVA-melding', 'Årsoppgjør og skattemelding'],
      },
      {
        name: 'Lokalt AS',
        audience: 'Aksjeselskaper med ansatte',
        priceHint: 'Mest valgt',
        summary: 'Regnskap, lønn, rapportering og fast lokal kontaktperson.',
        features: ['Løpende regnskap og bank', 'Lønn og A-melding', 'Halvårlig prat over en kaffe'],
        highlighted: true,
      },
    ],
    faq: [
      {
        q: 'Kan vi komme innom kontoret for en prat før vi bestemmer oss?',
        a: 'Selvsagt! Vi tar gjerne et uforpliktende oppstartsmøte på kontoret eller på telefon, og går gjennom dagens opplegg sammen.',
      },
      {
        q: 'Hjelper dere med å flytte regnskapet fra gammel fører?',
        a: 'Ja, vi tar dialogen med tidligere regnskapsfører og sørger for en helt sømløs overgang.',
      },
    ],
  },
];

export function getAccountingTemplateBySlug(slug: string): AccountingTemplateDemo | undefined {
  return ACCOUNTING_TEMPLATES.find((t) => t.slug === slug);
}
