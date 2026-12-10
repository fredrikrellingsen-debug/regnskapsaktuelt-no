# Samtykkestyrt GA4, lesbare artikkeladresser og ytelse

Bestilling fra Fredrik 10.12.2026 for regnskapsaktuelt.no, i fire punkter.
Dette dokumentet forklarer hva som ble gjort, hvordan det virker og hvordan det
verifiseres. Samme oppskrift er brukt på de andre magasinene i DigitalPR-huben.

## 1. Consent Mode v2 og samtykkebanner

Google Analytics 4 lastes **ikke i det hele tatt** før leseren har trykket
«Godta måling».

- `src/app/layout.tsx` kjører `gtag('consent','default', …)` med `ad_storage`,
  `ad_user_data`, `ad_personalization` og `analytics_storage` satt til `denied`
  som et `beforeInteractive`-skript. Det står før alt annet Google-relatert.
- `src/components/SamtykkeAnalyse.tsx` laster `gtag/js` først når lokalnøkkelen
  `samtykke-analyse` er `ja`, og sender da `consent update` med
  `analytics_storage: granted` **før** `config`.
- `src/components/SamtykkeEndre.tsx` ligger i bunnteksten («Endre samtykke»),
  sletter valget og målekapslene, og laster siden på nytt.
- `src/lib/maalekapsler.ts` sletter `_ga`, `_gid`, `_gat`, `_gcl` og `_dc_gtm`
  i alle domenevarianter — også når en side lastes uten et «ja», fordi GA4 kan
  skrive `_ga_<id>` på nytt under `pagehide`.
- Personvernerklæringen § 3 sier det samme som koden gjør.

Uten dette ble crawler- og bottrafikk talt som lesere: målt 10.12.2026 ga det
1–6 sekunders snittid og 82–98 % fluktfrekvens i GA4.

## 2. Lesbare artikkeladresser med 301

En artikkel ligger på `https://regnskapsaktuelt.no/artikkel/<slug>`, for
eksempel `/artikkel/slik-velger-du-riktig-franchisekonsept`.

- `src/lib/slug.ts` lager slug fra tittelen: æ → ae, ø → o, å → a, andre
  aksenter fjernet, alt annet enn a-z/0-9 blir bindestrek, maks 80 tegn kuttet
  ved ordgrense. To saker som gir samme slug får `-2`, `-3` osv., tildelt i
  id-rekkefølge, så den eldste beholder adressen sin.
- `src/lib/artikkelSlug.ts` bygger slug-kartet for alle publiserte saker på
  domenet, bufret i 60 sekunder (samme takt som `revalidate`). Ingen
  databasekolonne er nødvendig, og ingen eksisterende rad er endret.
- `src/proxy.ts` kjenner igjen en gammel CUID-adresse og skriver den om til
  `/kanonisk/[id]`; `src/app/kanonisk/[id]/route.ts` svarer **ekte 301** til
  slug-adressen. Next sin egen `permanentRedirect` svarer 308, og bestillingen
  ba om 301.
- Sitemap, `llms.txt`, forsiden, «Les også» og bokmerkene lenker slug-adressen.
  `/kanonisk/` er sperret i `robots.txt`.

Verifiser:

```
curl -sI https://regnskapsaktuelt.no/artikkel/<gammel-cuid> | head -5
# HTTP/2 301, location: https://regnskapsaktuelt.no/artikkel/<slug>
```

## 3. Søketitler, metabeskrivelser og «Les også» i teksten

- `<title>` settes med `absolute`, uten malen «| Regnskapsaktuelt», og kuttes
  ved ordgrense (`lagSidetittel` i `src/lib/articleMeta.ts`). Er tittelen kort,
  viser Google magasinnavnet selv.
- Metabeskrivelsen (`lagMetaBeskrivelse`) kutter ved siste hele setning og
  avslutter med punktum i stedet for «…».
- `injiserLesOgsa` setter en «Les også»-boks med to interne lenker inn i selve
  artikkelteksten, etter andre avsnitt, med samme kategori først. Boksen nederst
  på siden finnes fortsatt.

## 4. Lettere første-HTML

Forsiden tegnet alle publiserte saker som kort. Målt 10.12.2026: 328 kB HTML og
703 ms, hvorav 171 kB var Next-payloaden som dupliserer markupen.

Forsiden viser nå de 15 nyeste sakene og lenker til kategorioversikten for
resten. Er leseren i en kategori eller et søk, vises alle treffene. Bildene
under folden er allerede `loading="lazy"` med `srcset`.

Verifiser:

```
curl -sS -o /tmp/fp.html -w '%{size_download} bytes, %{time_total}s\n' \
  "https://regnskapsaktuelt.no/?nok=$(date +%s)"
```

## 5. Lenken i bunnteksten

«Utviklet av Vikingnet» har `rel="nofollow noopener noreferrer"`, og
annonseinnhold har `rel="sponsored nofollow"`. Det ligger ingen
Vikingnet-bannere eller profiler på magasinet.
