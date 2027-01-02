# Draft — Wave 1 Europe native-language landing pages

- **Status:** partly shipped 2027-01-02 (signed commit `013a9cc`, deployed). Live: Berlin `/webdesign-agentur-berlin`, München `/webdesign-agentur-muenchen`, Netherlands `/website-laten-maken`, France `/agence-web-france`. Held unpublished pending native proofreaders: Italy `/agenzia-web-italia`, Spain `/agencia-diseno-web-espana`.
- **Prepared:** 2027-01-02
- **Scope:** six native-language market landing pages:
  - Netherlands — `/website-laten-maken` (Dutch, `nl-NL`)
  - Germany — `/webdesign-agentur-berlin` (German, `de-DE`)
  - Germany — `/webdesign-agentur-muenchen` (German, `de-DE`)
  - France — `/agence-web-france` (French, `fr-FR`)
  - Italy — `/agenzia-web-italia` (Italian, `it-IT`)
  - Spain — `/agencia-diseno-web-espana` (Spanish, `es-ES`)
- **Recommended build order:** Berlin → München → Netherlands → France → Italy → Spain. Germany is the priority market and already has `/shopify-agency-germany` to link from; the other four follow in order of native-language autocomplete demand. If you want a smaller first ship, launch Berlin + Netherlands first and hold the remaining four — copy for all six is ready below.
- **Keyword basis:** Google autocomplete research from 2027-01-01 (`C:/Users/shiva/AppData/Local/Temp/opencode/eu-native-research.json`: 16 markets, 1,308 filtered queries). Autocomplete is a demand hint, not a volume figure — real volume/CPC data is gated behind the Search Console MCP Team plan.
- **Targets per page:** 600–900 words of visible copy, 5–6 H2 sections, 5–6 FAQs mirrored in `FAQPage` JSON-LD, Service + BreadcrumbList JSON-LD, 5+ internal links, pricing table from `lib/pricing.ts`.

## Shared rules for every page in this wave

- **Fixed facts only:** brand identity from €3,500 (3–4 weeks), custom website from €5,000 (4–6 weeks), Shopify / e-commerce from €6,500 (5–8 weeks), design & development partner €1,800/month (30 days' notice). 50% at kick-off, 50% at launch. Prices net of VAT. Invoiced in EUR.
- **No invented proof:** no local client names, review counts, project totals or performance statistics. Only SIHM (Durgapur) is a named real client; LuxeHouse, ClearFORGE/NULLFORGE and ClearCRM are product/concept work, not local references.
- **Honest about location:** remote studio in Durgapur, India; calls in **English** on European mornings; no local office. Never suggest calls are in Dutch, German, French, Italian or Spanish.
- **Time-zone fact:** 10:00–19:00 IST = 05:30–14:30 CET in winter (06:30–15:30 CEST in summer). Use "European mornings" in the body and the exact window only where useful.
- **Tax and legal copy stays general information:** say prices are net of VAT and that the client should confirm VAT treatment and final legal texts with their accountant/lawyer. Never give legal or tax advice.
- **Native proofread required before publishing.** The copy below is drafted in each language; a native-speaker editor must review it before it goes live. The current site claims a native-language reviewer for German, French and Dutch; Italian and Spanish need a reviewer arranged.
- **Native links go to English studio pages** (`/web`, `/shopify`, `/services`, `/europe`, `/portfolio/websites`, `/contact`, and the Europe cost article) — the link text is in the page's language, the destination is the existing page. Do not link to unbuilt routes.
- **Technical wrap when built (not part of this draft):** add each route to `app/sitemap.ts`, `app/robots.txt` and `public/llms.txt`; set `og:locale`, `areaServed` and Service/FAQ/Breadcrumb JSON-LD; use a self-referencing canonical; link from the homepage/header/footer market hub and from `/europe`. Set the page's `lang` attribute correctly (`nl-NL`, `de-DE`, `fr-FR`, `it-IT`, `es-ES`) — root layout currently hard-codes English, so this needs a layout decision before launch. Do not add hreflang between these pages and `/europe` unless the pages are true equivalents of the same cluster.

## Wave 1 page list

| Order | Market | URL | Language | Primary intent | Autocomplete signals (examples) | Unique angle beyond city swap |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Germany — Berlin | `/webdesign-agentur-berlin` | German | webdesign agentur berlin | `webdesign agentur berlin`, `webdesign berlin`, `shopify agentur berlin`, `webentwicklung agentur berlin`, `website design in berlin`, `wordpress webdesign berlin` | German legal/store requirements, direct-to-developer model, honest comparison with a Berlin agency |
| 2 | Germany — München | `/webdesign-agentur-muenchen` | German | webdesign münchen / webdesign agentur münchen | `webdesign münchen`, `webdesign münchen agentur`, `shopify agentur münchen`, `ecommerce agentur münchen`, `website design münchen`, `wordpress webdesign münchen` | Established Mittelstand / Manufakturen / professional practices, trust and clarity, multilingual German/English sites, Munich and Oberbayern reach |
| 3 | Netherlands | `/website-laten-maken` | Dutch | website laten maken / webdesign bureau nederland | `website laten maken`, `website laten maken amsterdam/eindhoven/utrecht`, `webshop laten maken`, `webshop laten maken shopify`, `webdesign bureau nederland`, `webdesign amsterdam/rotterdam` | iDEAL and Dutch checkout expectations, migration from WooCommerce/Magento, zzp and mkb fit |
| 4 | France | `/agence-web-france` | French | agence web / création de site web | `agence web france`, `agence création site web`, `agence shopify france`, `agence ecommerce paris`, `refonte site web`, `agence web paris/lyon/marseille` | RGPD/CNIL-style cookie consent, mentions légales/CGV, French payment and delivery habits, Paris/regional coverage |
| 5 | Italy | `/agenzia-web-italia` | Italian | agenzia web / creazione sito web aziendale | `agenzia web`, `agenzia siti web milano/roma/napoli`, `creazione sito web aziendale`, `agenzia shopify`, `agenzia ecommerce`, `realizzazione sito web` | GDPR cookie banner, Italian e-commerce pages, local couriers/payment habits, Milan–Rome–Naples coverage |
| 6 | Spain | `/agencia-diseno-web-espana` | Spanish | agencia de diseño web / diseño web para empresas | `agencia diseño web`, `diseño web madrid/barcelona/valencia`, `desarrollo web madrid`, `agencia shopify españa`, `agencia ecommerce españa`, `creación de páginas web` | RGPD/LOPDGDD cookie consent, Spanish consumer price display, courier/payment habits, Spain-only focus (not LatAm) |

**Verified counts (2027-01-02, script check of this draft):** rendered title / meta description lengths are NL 58/149, Berlin 39/155, München 40/153, FR 45/157, IT 46/153, ES 56/154 — all within 30–60 and 120–160. Visible copy including opening and FAQs: NL 1,183 words (6 H2, 8 links), Berlin 916 (5 H2, 8 links), München 868 (5 H2, 8 links), FR 1,129 (5 H2, 7 links), IT 988 (5 H2, 7 links), ES 1,046 (5 H2, 7 links); each page has 6 visible FAQs.

---

## 1. Netherlands — `/website-laten-maken`

| Field | Value | Chars |
| --- | --- | --- |
| URL | `/website-laten-maken` | |
| Language | Dutch (`nl-NL`) | |
| Title | `Website laten maken of webshop laten bouwen \| FormiqStudio` | 58 |
| Meta description | `Laat je website of Shopify-webshop bouwen door FormiqStudio. Vaste prijzen vanaf €5.000, live in 4–6 weken, facturen in EUR. Plan een gratis gesprek.` | 149 |
| H1 | `Website laten maken of webshop laten bouwen in Nederland` | |
| Schema | `Service` + `FAQPage` + `BreadcrumbList`, `areaServed: Netherlands`, `og:locale: nl_NL` | |

**Primary keyword:** website laten maken · webdesign bureau nederland
**Secondary:** webshop laten maken, webshop laten maken shopify, website laten maken kosten/prijs, webdesign amsterdam / rotterdam / utrecht / eindhoven

### Answer-first opening

FormiqStudio ontwerpt en bouwt websites en Shopify-webshops voor bedrijven in Nederland. Een website kost vanaf €5.000 en staat binnen 4–6 weken live; een Shopify-webshop kost vanaf €6.500 en duurt 5–8 weken. Je krijgt een vaste prijs in euro's, een plan per mijlpaal en één vast aanspreekpunt. We werken op afstand vanuit India en plannen gesprekken op Europese ochtenden.

### Page copy

**H2 — Wat kun je bij FormiqStudio laten bouwen?**

De meeste bedrijven komen bij ons binnen met één van drie vragen: een website die professioneel overkomt, een webshop die soepel verkoopt, of een uitstraling die past bij de prijs van hun product.

- **Website** — een snelle, conversiegerichte website in Next.js of Webflow, ontworpen rond wat jouw klanten moeten zien. Vanaf €5.000, live in 4–6 weken. Meer over [webdesign en ontwikkeling](/web).
- **Shopify-webshop** — een eigen thema, product- en collectiepagina's, betaalmethoden, verzendzones en een checkout die aanvoelt als Nederlands. Vanaf €6.500, live in 5–8 weken. Bekijk [Shopify-ontwikkeling](/shopify).
- **Huisstijl** — logo, kleur- en lettertypesysteem, richtlijnen en social templates. Vanaf €3.500, meestal binnen 3–4 weken.
- **Doorlopende hulp** — onze design- en developmentpartner voor €1.800 per maand, met 30 dagen opzegtermijn. Handig als je elke maand nieuwe pagina's, acties of verbeteringen wilt doorvoeren.

**H2 — Hoeveel kost een website of webshop in Nederland?**

We werken met vaste prijzen per project. De bedragen hieronder zijn onze gepubliceerde startprijzen in euro's; je krijgt altijd een vaste prijs op papier voordat we beginnen.

| Project | Vanaf (EUR) | Doorlooptijd |
| --- | --- | --- |
| Huisstijl | €3.500 | 3–4 weken |
| Website | €5.000 | 4–6 weken |
| Shopify-webshop | €6.500 | 5–8 weken |
| Design- en developmentpartner | €1.800 per maand | Lopend, 30 dagen opzegtermijn |

De betaling is 50% bij de start en 50% bij oplevering. De genoemde prijzen zijn exclusief btw. Omdat FormiqStudio in India is gevestigd, hangt de btw-verwerking af van jouw situatie; stem dat af met je accountant. We factureren in euro's. De definitieve prijs hangt af van het aantal pagina's, je content, koppelingen en het aantal talen. Je ontvangt een schriftelijke offerte na een gratis gesprek van 30 minuten. Op de [dienstenpagina](/services) staan alle pakketten; in onze gids over [webdesignkosten in Europa](/blog/web-design-agency-cost-europe-2026) leggen we uit waarom prijzen tussen bureaus zo verschillen.

**H2 — Wat zit er in een webshop voor Nederlandse klanten?**

Een webshop moet niet alleen mooi zijn, maar ook vertrouwd aanvoelen bij het afrekenen. Nederlandse klanten haken sneller af als betaalmethoden of verzendkosten onduidelijk zijn.

- Betaalmethoden die Nederlandse klanten verwachten, zoals iDEAL, creditcard en PayPal, en achteraf betalen als je betaalprovider dat aanbiedt.
- Verzendzones, verzendkosten en levertijden afgestemd op je vervoerder, met duidelijke informatie over retourneren.
- Een cookiebanner die niet-noodzakelijke scripts pas laadt nadat de bezoeker toestemming geeft, plus ruimte voor je privacyverklaring en algemene voorwaarden.
- Product- en collectiepagina's met goede filters, duidelijke prijzen en metadata waar Google iets aan heeft.
- E-mailflows voor welkom, verlaten winkelwagen en na aankoop, ingesteld in je e-mailtool naar keuze.
- Een overdracht waarbij het thema, de domeinnaam, hosting en analytics op jouw naam staan, met een korte uitleg en 30 dagen support na de lancering.

Heb je al een webshop in WooCommerce, Magento of een ander platform? Dan nemen we producten, categorieën en URL's over en zetten we redirects klaar, zodat je positie in Google niet verdwijnt bij de overstap. We zijn een design- en developmentstudio, geen jurist of fiscalist: de pagina's en instellingen leveren we op, je accountant en juridisch adviseur controleren de definitieve teksten.

**H2 — Hoe verloopt een project op afstand?**

We werken vanuit Durgapur, India, en dat went snel als het proces strak is. Onze werkdag loopt van 10:00 tot 19:00 IST; in de winter is dat 05:30–14:30 CET, in de zomer 06:30–15:30 CEST. Gesprekken plannen we in jouw ochtend.

1. **Kennismaking (30 minuten).** We bespreken wat je verkoopt, wie je klanten zijn en wat de site of webshop moet opleveren. Je hoort direct of we een goede match zijn.
2. **Vaste offerte en planning.** Je krijgt een schriftelijke scope, een vaste prijs, een doorlooptijd en mijlpalen. Na akkoord factureren we de eerste 50%.
3. **Ontwerp en bouw.** Je krijgt een staginglink die wekelijks wordt bijgewerkt en een korte schriftelijke update. Vragen stellen mag per e-mail of WhatsApp; een kort antwoord is soms sneller dan een vergadering.
4. **Lancering en overdracht.** We testen op echte telefoons, controleren formulieren en snelheid en zetten alles over op jouw naam: domein, hosting, code en analytics. Je krijgt een overdrachtsgesprek en 30 dagen support.

De gesprekken zijn in het Engels. Nederlandse teksten worden vóór publicatie nagelezen, zodat de site niet aanvoelt als een vertaling.

**H2 — Voor welke bedrijven in Nederland werken we?**

Onze klanten zijn onder meer zzp'ers, mkb-bedrijven, startups en merken die online verkopen. We werken met bedrijven in Amsterdam, Rotterdam, Utrecht, Eindhoven, Groningen en de rest van Nederland.

Je kunt bij ons terecht voor een nieuwe website, een webshop die je zelf wilt kunnen beheren, of een bestaande site die sneller en duidelijker moet worden. Twijfel je of je een nieuwe site nodig hebt of een gerichte opknapbeurt? Dan bekijken we eerst wat er staat en krijg je eerlijk advies over wat het beste rendeert. Bekijk onze [websitecases](/portfolio/websites) of lees [wanneer je website aan vervanging toe is](/blog/5-signs-business-needs-new-website).

**H2 — Waarom samenwerken met een studio buiten Nederland?**

We zijn eerlijk over de afweging. Een studio in India is geen Nederlands bureau met een kantoor om de hoek, en dat merk je soms.

Je betaalt geen dagtarieven voor een kantoor in Amsterdam of Utrecht en je spreekt direct met de mensen die ontwerpen en bouwen, zonder accountmanager ertussen. Onze startprijzen staan openbaar, dus je kunt ze naast elke offerte leggen. Wat je niet krijgt: een kantoor om binnen te lopen of iemand die de hele dag in jouw tijdzone werkt. Ons overlap met Nederland is de ochtend, en juridische of fiscale vragen kun je beter met je eigen adviseur afstemmen. Voor de meeste dienstverleners en webshops is een duidelijk traject met vaste mijlpalen belangrijker dan een vergaderruimte in de stad. Wil je eerst weten hoe wij werken? Plan een [gratis gesprek van 30 minuten](/contact).

### FAQs (visible on page, mirror in `FAQPage` JSON-LD)

1. **Wat kost een website laten maken?**
   Een custom website kost vanaf €5.000 en een Shopify-webshop vanaf €6.500. Een huisstijl kost vanaf €3.500. Na een gratis gesprek krijg je een vaste prijs op papier, met 50% bij de start en 50% bij oplevering. Prijzen zijn exclusief btw.
2. **Hoe lang duurt het voordat mijn site live staat?**
   Een website staat meestal binnen 4–6 weken live, een Shopify-webshop binnen 5–8 weken en een huisstijl binnen 3–4 weken. Bij grotere projecten verdelen we het werk in mijlpalen.
3. **Kunnen jullie mijn bestaande website of webshop overnemen?**
   Ja. We starten met een korte audit en vertellen je eerlijk of nieuwbouw of een lijst gerichte aanpassingen slimmer is. Bij een overstap nemen we URL's en redirects mee.
4. **Regelen jullie iDEAL en Nederlandse verzendmethoden?**
   Ja. In Shopify richten we de betaalmethoden in die je wilt aanbieden, zoals iDEAL, en koppelen we verzendzones en tarieven aan je vervoerder.
5. **In welke taal verloopt het contact?**
   De gesprekken en e-mails zijn in het Engels. De Nederlandse teksten van je website worden vóór publicatie nagelezen.
6. **Ben ik na oplevering eigenaar van alles?**
   Ja. Domein, hosting, thema of code en analytics staan op jouw naam. Je krijgt een overdracht en 30 dagen support na de lancering.

### Internal links

[webdesign en ontwikkeling](/web) · [Shopify-ontwikkeling](/shopify) · [diensten en prijzen](/services) · [webdesign voor Europese merken](/europe) · [webdesignkosten in Europa](/blog/web-design-agency-cost-europe-2026) · [websitecases](/portfolio/websites) · [wanneer je website aan vervanging toe is](/blog/5-signs-business-needs-new-website) · [gratis gesprek](/contact)

### Notes and guardrails

- Dutch copy needs a native proofreader; do not describe calls as Dutch.
- No Dutch client names or references: the copy avoids claiming local clients.
- `webdesignkosten` and the "5 signs" links point to English pages — that is intentional; keep the anchor text Dutch.

---

## 2. Germany — Berlin — `/webdesign-agentur-berlin`

| Field | Value | Chars |
| --- | --- | --- |
| URL | `/webdesign-agentur-berlin` | |
| Language | German (`de-DE`) | |
| Title | `Webdesign Agentur Berlin \| FormiqStudio` | 39 |
| Meta description | `FormiqStudio entwickelt Websites und Shopify-Shops für Unternehmen in Berlin. Feste Preise ab 5.000 €, live in 4–8 Wochen, Rechnung in EUR. Jetzt anfragen.` | 155 |
| H1 | `Webdesign Agentur Berlin für Websites und Shopify-Shops` | |
| Schema | `Service` + `FAQPage` + `BreadcrumbList`, `areaServed: Berlin`, `og:locale: de_DE` | |

**Primary keyword:** webdesign agentur berlin
**Secondary:** webdesign berlin, shopify agentur berlin, webentwicklung agentur berlin, website design berlin

### Answer-first opening

FormiqStudio entwirft und baut Websites und Shopify-Shops für Unternehmen in Berlin. Eine Website startet ab 5.000 € und ist in 4–6 Wochen live, ein Shopify-Shop ab 6.500 € in 5–8 Wochen. Sie erhalten ein Festpreisangebot in Euro, einen klaren Meilensteinplan und einen festen Ansprechpartner. Wir arbeiten remote aus Indien und planen Gespräche an europäischen Vormittagen.

### Page copy

**H2 — Was entwickelt FormiqStudio für Unternehmen in Berlin?**

Berlin ist schnell, international und voller Agenturen. Wir sind keine weitere Berliner Agentur, sondern ein kleines Studio, das Design und Entwicklung selbst macht – ohne Weitergabe an Subunternehmer.

- **Website:** schnelle, conversion-orientierte Unternehmenswebsite in Next.js oder Webflow, zugeschnitten auf Ihre Leistungen und Ihre Zielgruppe. Ab 5.000 €, live in 4–6 Wochen. Mehr zur [Webentwicklung](/web).
- **Shopify-Shop:** eigenes Theme, Produkt- und Kategorieseiten, Checkout, Zahlungsarten, Versandzonen und Pflichtseiten. Ab 6.500 €, live in 5–8 Wochen. Details zur [Shopify-Entwicklung](/shopify).
- **Markenidentität:** Logo, Farb- und Schriftsystem, Leitfaden und Social-Vorlagen. Ab 3.500 €, meist in 3–4 Wochen.
- **Laufende Betreuung:** Design- und Entwicklungspartner für 1.800 € pro Monat, kündbar mit 30 Tagen Frist.

**H2 — Was kostet eine Website oder ein Shopify-Shop in Berlin?**

Wir arbeiten mit Festpreisen. Die folgende Tabelle zeigt unsere veröffentlichten Startpreise in Euro; das endgültige Angebot hängt von Seitenzahl, Inhalten, Integrationen und Sprachen ab.

| Leistung | Ab (EUR) | Dauer |
| --- | --- | --- |
| Markenidentität | 3.500 € | 3–4 Wochen |
| Website | 5.000 € | 4–6 Wochen |
| Shopify-Shop | 6.500 € | 5–8 Wochen |
| Design- und Entwicklungspartner | 1.800 € pro Monat | Laufend, 30 Tage Frist |

Die Zahlung erfolgt zu 50 % bei Projektstart und 50 % zum Launch. Alle Preise sind netto. Da FormiqStudio in Indien ansässig ist, klären Sie die Umsatzsteuer bitte mit Ihrem Steuerberater; die Rechnung stellen wir in Euro. Nach einem kostenlosen Gespräch von 30 Minuten erhalten Sie ein schriftliches Angebot. Eine Übersicht aller Leistungen finden Sie auf der [Leistungsseite](/services), und im Beitrag [Was kostet eine Webdesign-Agentur in Europa?](/blog/web-design-agency-cost-europe-2026) erklären wir, warum Angebote so unterschiedlich ausfallen.

**H2 — Welche Pflichten gelten für Online-Shops in Deutschland?**

Ein deutscher Shop wird nicht nur nach Optik beurteilt. Kunden achten auf Impressum, Widerrufsrecht, klare Preise und bekannte Zahlungsarten.

- Vollständiges Impressum, Datenschutzerklärung und Widerrufsrechtsbelehrung sowie die nötigen Angaben zu Versand, Zahlung und Lieferzeiten.
- Cookie-Banner, das nicht notwendige Skripte erst nach Zustimmung lädt.
- Brutto-Preise für Verbraucher inklusive 19 % Umsatzsteuer und korrekte Rechnungsangaben.
- Zahlungsarten, die deutsche Kunden erwarten: PayPal, Klarna, Kreditkarte oder Kauf auf Rechnung, je nachdem, was Ihr Zahlungsdienstleister anbietet.
- Versandzonen und Versandkosten für DHL, DPD oder andere Dienstleister, mit denen Sie zusammenarbeiten.
- Produkttexte und Kategorien, die sowohl für Kunden als auch für Suchmaschinen verständlich sind.

Wir sind kein Rechtsanwalt und keine Steuerberatung. Wir bauen die Seiten, das Cookie-Verhalten und die Shop-Einstellungen so, wie Sie und Ihr Berater sie brauchen, und stimmen die Umsetzung bei Bedarf direkt mit ihnen ab. Für Shops, die speziell auf den deutschen Markt zielen, siehe auch unsere Seite [Shopify-Agentur für Deutschland](/shopify-agency-germany).

**H2 — Wie läuft ein Projekt mit einem Studio aus Indien ab?**

Entscheidend ist nicht der Standort, sondern ob Entscheidungen zügig fallen. Dafür haben wir einen festen Ablauf.

1. **Erstgespräch (30 Minuten).** Wir klären, was Sie verkaufen, wer Ihre Kunden sind und was die Seite leisten soll. Das Gespräch findet auf Englisch statt.
2. **Festpreis und Plan.** Sie bekommen Umfang, Preis, Zeitplan und Meilensteine schriftlich. Nach Freigabe stellen wir die erste Rechnung über 50 %.
3. **Design und Umsetzung.** Sie erhalten einen Staging-Link, der wöchentlich aktualisiert wird, plus eine kurze schriftliche Zusammenfassung. Fragen klären wir per E-Mail oder WhatsApp.
4. **Launch und Übergabe.** Wir testen auf echten Smartphones, prüfen Formulare und Ladezeit und übergeben Domain, Hosting, Code und Analytics auf Ihren Namen. Danach begleiten wir die Seite 30 Tage lang.

Unser Arbeitstag läuft von 10:00 bis 19:00 Uhr IST – im Winter 05:30 bis 14:30 Uhr MEZ, im Sommer 06:30 bis 15:30 Uhr MESZ. Gespräche legen wir in Ihren Vormittag. Deutsche Texte werden vor dem Launch gegengelesen.

**H2 — Lohnt sich eine Agentur aus Indien gegenüber einer Berliner Agentur?**

Das hängt davon ab, was Sie suchen. Wir nennen die Unterschiede offen.

Sie sparen die Tagessätze eines Berliner Büros und sprechen direkt mit den Menschen, die gestalten und entwickeln. Unsere Startpreise sind öffentlich, sodass Sie sie mit vorhandenen Angeboten vergleichen können. Was Sie nicht bekommen: ein Büro in Berlin für Workshops vor Ort oder ein Team, das den ganzen Tag in Ihrer Zeitzone erreichbar ist. Unsere Überlappung liegt am Vormittag; rechtliche und steuerliche Fragen gehören zu Ihrem lokalen Berater. Wenn wöchentliche Präsenztermine für Ihr Projekt entscheidend sind, ist eine Berliner Agentur die bessere Wahl. Für viele Dienstleister, Praxen und wachsende Marken zählen ein klarer Umfang, feste Termine und direkte Kommunikation mehr. Sehen Sie sich unsere [Website-Referenzen](/portfolio/websites) an oder buchen Sie ein [kostenloses Erstgespräch](/contact).

### FAQs (visible on page, mirror in `FAQPage` JSON-LD)

1. **Was kostet eine Website in Berlin?**
   Eine individuelle Website kostet ab 5.000 €, ein Shopify-Shop ab 6.500 € und eine Markenidentität ab 3.500 €. Sie erhalten nach dem kostenlosen Gespräch einen Festpreis, zahlbar 50 % bei Start und 50 % bei Launch. Preise netto.
2. **Wie lange dauert die Umsetzung?**
   Websites gehen meist in 4–6 Wochen live, Shopify-Shops in 5–8 Wochen und Markenidentitäten in 3–4 Wochen. Größere Projekte teilen wir in Meilensteine.
3. **Sind Sie in Berlin vor Ort?**
   Nein. Wir arbeiten remote aus Durgapur, Indien, und treffen Sie per Video. Gespräche liegen an europäischen Vormittagen.
4. **Können Sie eine bestehende Website oder einen Shop übernehmen?**
   Ja. Nach einer kurzen Prüfung sagen wir, ob ein Neuaufbau oder gezielte Korrekturen sinnvoller sind. Bei einem Relaunch übernehmen wir Weiterleitungen und Inhalte.
5. **Welche Zahlungs- und Versandarten richten Sie für deutsche Shops ein?**
   Wir richten die Zahlungsarten ein, die Ihr Anbieter ermöglicht – etwa PayPal, Klarna, Kreditkarte oder Rechnung – und verbinden Versandzonen mit DHL, DPD oder Ihrem Versanddienstleister.
6. **In welcher Sprache finden die Gespräche statt?**
   Die Projektkommunikation läuft auf Englisch. Deutsche Seitentexte werden vor Veröffentlichung gegengelesen.

### Internal links

[Webentwicklung](/web) · [Shopify-Entwicklung](/shopify) · [Shopify-Agentur für Deutschland](/shopify-agency-germany) · [Leistungen und Preise](/services) · [Webdesign für europäische Marken](/europe) · [Webdesign-Agentur Kosten in Europa](/blog/web-design-agency-cost-europe-2026) · [Website-Referenzen](/portfolio/websites) · [kostenloses Erstgespräch](/contact)

### Notes and guardrails

- German legal details (Impressum, Widerrufsrecht, 19 % USt, cookie consent) are general information only — keep the "kein Rechtsanwalt / keine Steuerberatung" line.
- Do not claim Berlin clients; "Berlin ist schnell, international und voller Agenturen" is a general observation, not a performance claim.
- Keep Berlin and München pages visibly different (this page's angle: international/fast, direct to developers; München: Mittelstand/Manufakturen, trust and multilingual).
- German copy needs a native proofreader; do not describe calls as German.

---

## 3. Germany — München — `/webdesign-agentur-muenchen`

| Field | Value | Chars |
| --- | --- | --- |
| URL | `/webdesign-agentur-muenchen` | |
| Language | German (`de-DE`) | |
| Title | `Webdesign Agentur München \| FormiqStudio` | 40 |
| Meta description | `FormiqStudio entwickelt Websites und Shopify-Shops für Unternehmen in München und Umgebung. Feste Preise ab 5.000 €, live in 4–8 Wochen, Rechnung in EUR.` | 153 |
| H1 | `Webdesign Agentur München für Websites und Shopify-Shops` | |
| Schema | `Service` + `FAQPage` + `BreadcrumbList`, `areaServed: München`, `og:locale: de_DE` | |

**Primary keyword:** webdesign münchen / webdesign agentur münchen
**Secondary:** shopify agentur münchen, ecommerce agentur münchen, website design münchen, webentwicklung münchen

### Answer-first opening

FormiqStudio entwickelt Websites und Shopify-Shops für Unternehmen in München und Umgebung. Eine Website beginnt bei 5.000 € und braucht 4–6 Wochen, ein Shopify-Shop beginnt bei 6.500 € und braucht 5–8 Wochen. Sie bekommen einen Festpreis in Euro, feste Meilensteine und direkte Kommunikation mit den Entwicklern – remote aus Indien, mit Calls am europäischen Vormittag.

### Page copy

**H2 — Webdesign und Shopify für Unternehmen in München und Oberbayern**

In München treffen etablierter Mittelstand, Manufakturen, Praxen und junge Unternehmen aufeinander. Gute Websites müssen dort dieselbe Aufgabe erfüllen: in wenigen Sekunden erklären, was Sie anbieten, und den nächsten Schritt leicht machen.

- **Website:** individuell gestaltete Unternehmenswebsite mit klarer Struktur, schneller Ladezeit und verständlichen Handlungsaufforderungen. Ab 5.000 €, Umsetzung in 4–6 Wochen. Mehr zur [Webentwicklung](/web).
- **Shopify-Shop:** Theme-Entwicklung, Produktdaten, Checkout, Zahlungsmethoden und Versandzonen für den deutschen Markt. Ab 6.500 €, Umsetzung in 5–8 Wochen. Mehr zur [Shopify-Entwicklung](/shopify).
- **Markenauftritt:** Logo, Typografie, Farben und ein kurzer Leitfaden für die Anwendung. Ab 3.500 €, 3–4 Wochen.
- **Partner-Tarif:** laufende Weiterentwicklung für 1.800 € im Monat, kündbar mit 30 Tagen Frist.

**H2 — Was kostet Webdesign in München?**

Auch in München hängt der Preis stark davon ab, ob Sie eine Agentur mit eigenem Team oder eine Vermittlung beauftragen. Bei uns stehen die Startpreise vorher fest.

| Leistung | Ab (EUR) | Dauer |
| --- | --- | --- |
| Markenauftritt | 3.500 € | 3–4 Wochen |
| Website | 5.000 € | 4–6 Wochen |
| Shopify-Shop | 6.500 € | 5–8 Wochen |
| Partner-Tarif | 1.800 € pro Monat | Laufend, 30 Tage Frist |

Es gilt: 50 % bei Auftragsstart, 50 % bei Veröffentlichung, alle Preise netto und Rechnungen in Euro. Die Umsatzsteuer klären Sie bitte mit Ihrem Steuerberater, da unser Studio in Indien sitzt. Den genauen Umfang und Endpreis legen wir nach einem kostenlosen 30-Minuten-Gespräch schriftlich fest. Alle Leistungen im Überblick finden Sie unter [Leistungen](/services); Hintergründe zu Preisen liefert der Artikel [Was kostet eine Webdesign-Agentur in Europa?](/blog/web-design-agency-cost-europe-2026).

**H2 — Was erwarten Kunden in München von einer Website?**

Münchner Kunden vergleichen gründlich. Eine Seite überzeugt hier weniger durch laute Effekte als durch Klarheit, Seriosität und schnelle Erreichbarkeit.

- Eine Startseite, die in den ersten Sekunden beantwortet: Was machen Sie, für wen und warum passt das zu mir?
- Referenzen und Einblicke in Ihre Arbeit, die zeigen, wie Sie tatsächlich vorgehen – ohne erfundene Zahlen.
- Ein einfaches Kontaktformular, eine klickbare Telefonnummer und – wenn passend – eine Terminbuchung.
- Mehrsprachige Seiten auf Deutsch und Englisch, falls Sie internationale Kunden betreuen. Weitere Sprachen stimmen wir mit Ihnen ab.
- Für Shops: deutsche Pflichtseiten, ein Cookie-Banner, das nicht notwendige Skripte erst nach Zustimmung lädt, bekannte Zahlungsarten und nachvollziehbare Versandkosten.
- Saubere Technik: schnelle Ladezeiten auf dem Smartphone, lesbare Schriftgrößen und eine Struktur, die Suchmaschinen verstehen.

Wir übernehmen gern auch bestehende Seiten. Nach einer kurzen Analyse bekommen Sie eine ehrliche Einschätzung, ob ein Relaunch oder eine kürzere Liste von Korrekturen mehr bringt. Bei einem Neuaufbau bleiben Ihre alten URL-Strukturen über Redirects erreichbar. Für rechtliche und steuerliche Pflichten ziehen Sie bitte Ihre eigenen Berater hinzu; wir liefern die technische Umsetzung.

**H2 — Wie arbeiten wir mit Ihnen zusammen?**

Der Ablauf ist bei jedem Projekt gleich, egal ob Sie in der Innenstadt, in Gräfelfing oder in Rosenheim sitzen.

1. **Kostenloses Erstgespräch.** 30 Minuten per Video auf Englisch. Wir stellen die richtigen Fragen zu Zielen, Inhalten und Technik.
2. **Angebot und Fahrplan.** Sie erhalten Festpreis, Leistungsbeschreibung, Termine und Meilensteine schriftlich.
3. **Wöchentliche Abstimmung.** Ein Staging-Link bleibt für Sie offen; jede Woche fassen wir schriftlich zusammen, was fertig ist und was Sie entscheiden müssen.
4. **Launch mit Übergabe.** Domain, Hosting, Code, Theme und Analytics laufen auf Ihren Namen. Sie bekommen eine Einweisung und 30 Tage Nachbetreuung.

Unsere Arbeitszeit ist 10:00–19:00 Uhr IST, also 05:30–14:30 Uhr MEZ im Winter und 06:30–15:30 Uhr MESZ im Sommer. Gespräche vereinbaren wir in Ihrem Vormittag.

**H2 — Warum ein Studio aus Indien für München?**

Eine Münchner Agentur ist die richtige Wahl, wenn Sie regelmäßig Workshops vor Ort brauchen. Wenn nicht, lohnt sich der Vergleich.

Bei uns sprechen Sie nicht mit einem Vertriebsteam, sondern mit den Menschen, die Ihre Seite gestalten und programmieren. Die Startpreise stehen vorher fest, und die Zusammenarbeit bleibt durch feste Meilensteine planbar. Was fehlt: ein Büro in München, Präsenztermine und Kollegen, die den ganzen Tag in Ihrer Zeitzone arbeiten. Der gemeinsame Vormittag reicht für Abstimmungen; alles andere läuft schriftlich. Steuer- und Rechtsfragen bleiben bei Ihrem lokalen Berater. Sehen Sie sich gern [umgesetzte Websites](/portfolio/websites) an oder [buchen Sie ein kostenloses Gespräch](/contact).

### FAQs (visible on page, mirror in `FAQPage` JSON-LD)

1. **Was kostet eine Website in München?**
   Eine individuelle Website startet bei 5.000 €, ein Shopify-Shop bei 6.500 € und eine Markenidentität bei 3.500 €. Nach dem kostenlosen Erstgespräch erhalten Sie einen Festpreis. Es gilt 50 % bei Start und 50 % bei Launch, Preise netto.
2. **Wie lange dauert ein Website-Projekt?**
   In der Regel 4–6 Wochen für eine Website, 5–8 Wochen für einen Shopify-Shop und 3–4 Wochen für eine Markenidentität. Größere Umfänge teilen wir in Meilensteine.
3. **Arbeiten Sie auch mit Unternehmen außerhalb Münchens?**
   Ja. Wir betreuen Kunden in München, Augsburg, Ingolstadt, Rosenheim und im restlichen deutschsprachigen Raum – komplett remote.
4. **Können Sie meine bestehende Website oder meinen Shop übernehmen?**
   Ja. Wir prüfen zuerst, ob sich ein Relaunch lohnt oder gezielte Verbesserungen ausreichen. Weiterleitungen von alten URLs gehören bei einem Neuaufbau dazu.
5. **Wie läuft die Zusammenarbeit sprachlich?**
   Die Gespräche führen wir auf Englisch. Deutsche und englische Texte bauen wir ein; deutsche Texte werden vor der Veröffentlichung gegengelesen.
6. **Was passiert nach dem Launch?**
   Sie erhalten alle Zugänge auf Ihren Namen, eine kurze Einweisung und 30 Tage Support. Auf Wunsch übernehmen wir die laufende Weiterentwicklung über den Partner-Tarif.

### Internal links

[Webentwicklung](/web) · [Shopify-Entwicklung](/shopify) · [Shopify-Agentur für Deutschland](/shopify-agency-germany) · [Leistungen und Preise](/services) · [Webdesign für europäische Marken](/europe) · [Webdesign-Agentur Kosten in Europa](/blog/web-design-agency-cost-europe-2026) · [umgesetzte Websites](/portfolio/websites) · [kostenloses Gespräch](/contact)

### Notes and guardrails

- "München, Augsburg, Ingolstadt, Rosenheim" are geographic reach statements, not claims of existing clients there.
- No specific industry claims (e.g., "wir arbeiten für Zahnärzte") unless the owner wants to commission vertical pages later; keep this page broad.
- German copy needs a native proofreader; do not describe calls as German.
- Do not publish additional German city pages (Hamburg, Köln, Frankfurt, Stuttgart, Leipzig) without at least one unique local section each — otherwise they become doorway pages.

---

## 4. France — `/agence-web-france`

| Field | Value | Chars |
| --- | --- | --- |
| URL | `/agence-web-france` | |
| Language | French (`fr-FR`) | |
| Title | `Agence web & Shopify en France \| FormiqStudio` | 45 |
| Meta description | `FormiqStudio conçoit sites vitrines et boutiques Shopify pour les entreprises en France. Devis fixe dès 5 000 €, livraison en 4 à 8 semaines, facturé en EUR.` | 157 |
| H1 | `Agence web et Shopify pour les entreprises en France` | |
| Schema | `Service` + `FAQPage` + `BreadcrumbList`, `areaServed: France`, `og:locale: fr_FR` | |

**Primary keyword:** agence web france · création de site web
**Secondary:** agence shopify france, agence e-commerce, refonte de site web, agence web Paris / Lyon / Marseille / Bordeaux

### Answer-first opening

FormiqStudio conçoit et développe des sites vitrines et des boutiques Shopify pour les entreprises en France. Un site démarre à 5 000 € et se construit en 4 à 6 semaines ; une boutique Shopify démarre à 6 500 € et demande 5 à 8 semaines. Vous obtenez un devis fixe en euros, un planning par étapes et un interlocuteur unique. Nous travaillons à distance depuis l'Inde, avec des appels le matin, heure de Paris.

### Page copy

**H2 — Que réalise FormiqStudio pour les entreprises françaises ?**

Nous travaillons avec des dirigeants, des équipes marketing et des fondateurs qui veulent un site qui inspire confiance et qui se gère sans développeur au quotidien.

- **Site vitrine ou site de marque** : structure claire, design sur mesure, textes et pages qui répondent aux questions des visiteurs. En Next.js ou Webflow, à partir de 5 000 €, en 4 à 6 semaines. Voir [développement web](/web).
- **Boutique Shopify** : thème personnalisé, fiches produits, collections, tunnel de commande, moyens de paiement, zones de livraison et mentions obligatoires. À partir de 6 500 €, en 5 à 8 semaines. Voir [développement Shopify](/shopify).
- **Identité visuelle** : logo, typographie, couleurs et guide d'utilisation. À partir de 3 500 €, en 3 à 4 semaines.
- **Partenaire design et développement** : accompagnement mensuel à 1 800 €, sans engagement de durée, avec un préavis de 30 jours.

**H2 — Combien coûte un site web ou une boutique Shopify ?**

Nous pratiquons des prix fixes. Le tableau ci-dessous reprend nos prix de départ publiés en euros ; le devis final dépend du nombre de pages, de vos contenus, des intégrations et des langues.

| Projet | À partir de (EUR) | Délai |
| --- | --- | --- |
| Identité visuelle | 3 500 € | 3–4 semaines |
| Site web | 5 000 € | 4–6 semaines |
| Boutique Shopify | 6 500 € | 5–8 semaines |
| Partenaire design et développement | 1 800 € par mois | Continu, préavis de 30 jours |

Le paiement se fait à 50 % à la signature et 50 % à la mise en ligne. Les prix sont indiqués hors taxes. FormiqStudio étant établi en Inde, le traitement de la TVA française dépend de votre situation : validez-le avec votre comptable. Nous facturons en euros. Après un appel gratuit de 30 minutes, vous recevez un devis écrit. Le détail des prestations figure sur la page [services](/services) et notre guide sur les [tarifs d'une agence web en Europe](/blog/web-design-agency-cost-europe-2026) explique pourquoi les devis varient autant.

**H2 — Que faut-il pour une boutique en ligne en France ?**

Une boutique française doit rassurer avant la commande et rester conforme après la vente. Les points qui reviennent le plus souvent :

- Mentions légales, politique de confidentialité, conditions générales de vente et informations sur le droit de rétractation.
- Bandeau cookies conforme au RGPD : aucun script non essentiel ne se charge avant le consentement du visiteur.
- Prix affichés toutes taxes comprises pour les particuliers, avec TVA et frais de livraison clairement indiqués.
- Moyens de paiement attendus en France : carte bancaire, PayPal, virement, et solutions de paiement fractionné si votre prestataire les propose.
- Livraison : zones, tarifs et transporteurs que vous utilisez (Colissimo, Mondial Relay, Chronopost, etc.).
- Fiches produits et pages collections travaillées pour les clients comme pour les moteurs de recherche, avec suivi des commandes et e-mails de relance.

Nous sommes un studio de design et de développement, pas un cabinet juridique ou fiscal. Nous construisons les pages et configurons les outils ; les textes obligatoires définitifs sont à valider avec votre conseil. Pour les boutiques qui vendent en France et à l'étranger, nous pouvons aussi préparer les versions allemande ou anglaise de la boutique.

**H2 — Comment se déroule un projet à distance ?**

Nous travaillons depuis Durgapur, en Inde. Notre journée va de 10 h à 19 h IST, soit 5 h 30 à 14 h 30 CET en hiver (6 h 30 à 15 h 30 CEST en été). Les rendez-vous sont fixés le matin, heure de Paris.

1. **Appel de découverte (30 minutes).** Nous parlons de votre activité, de vos clients et de ce que le site doit produire. L'échange se fait en anglais.
2. **Devis fixe et planning.** Vous recevez le périmètre, le prix, les délais et les étapes par écrit. La première moitié est facturée à la validation.
3. **Design et développement.** Un lien de préproduction reste ouvert et évolue chaque semaine, accompagné d'un court compte rendu écrit. Les questions se règlent par e-mail ou WhatsApp.
4. **Mise en ligne et transfert.** Nous testons sur de vrais téléphones, vérifions les formulaires et la vitesse, puis transférons nom de domaine, hébergement, code et analytics à votre nom. Vous bénéficiez d'un accompagnement de 30 jours après le lancement.

Les échanges se tiennent en anglais. Les textes français sont relus avant la mise en ligne pour éviter l'effet « site traduit ».

**H2 — Pourquoi choisir un studio basé hors de France ?**

Autant le dire simplement : nous n'avons pas de bureau à Paris ni à Lyon, et nous ne venons pas en réunion sur place.

En contrepartie, vous ne payez pas les jours d'agence d'un bureau parisien et vous échangez directement avec les personnes qui dessinent et développent votre site. Nos prix de départ sont publics, ce qui facilite la comparaison. La contrepartie : notre présence commune se limite à la matinée, heure de Paris, et les questions juridiques ou fiscales doivent être traitées avec votre conseil local. Si des ateliers hebdomadaires en présentiel sont indispensables à votre projet, une agence locale sera plus adaptée. Pour la plupart des PME, des indépendants et des marques en ligne, un périmètre clair et des étapes tenues comptent davantage. Découvrez nos [réalisations web](/portfolio/websites) ou réservez un [appel gratuit](/contact).

### FAQs (visible on page, mirror in `FAQPage` JSON-LD)

1. **Combien coûte la création d'un site web ?**
   Un site sur mesure démarre à 5 000 € et une boutique Shopify à 6 500 €. Une identité visuelle démarre à 3 500 €. Après l'appel gratuit, vous recevez un devis fixe ; paiement 50 % à la signature et 50 % à la mise en ligne, hors taxes.
2. **Combien de temps faut-il pour mettre le site en ligne ?**
   Comptez 4 à 6 semaines pour un site web, 5 à 8 semaines pour une boutique Shopify et 3 à 4 semaines pour une identité visuelle. Les projets plus importants sont découpés en étapes.
3. **Travaillez-vous avec des entreprises à Paris, Lyon ou Marseille ?**
   Oui, à distance et partout en France : Paris, Lyon, Marseille, Bordeaux, Nantes, Toulouse, Rennes et au-delà. Les rendez-vous sont fixés le matin, heure de Paris.
4. **Pouvez-vous refondre un site existant ?**
   Oui. Nous réalisons d'abord un audit court pour dire si une refonte complète ou des corrections ciblées sont plus rentables. Les redirections 301 des anciennes URL sont incluses lors d'une refonte.
5. **Gérez-vous la TVA et les mentions légales ?**
   Nous mettons en place les pages, le bandeau cookies et les réglages de la boutique. La TVA et la validation des textes juridiques relèvent de votre comptable et de votre conseil.
6. **Dans quelle langue se passent les échanges ?**
   Les appels et e-mails sont en anglais. Les textes français sont relus avant la mise en ligne.

### Internal links

[développement web](/web) · [développement Shopify](/shopify) · [services et tarifs](/services) · [agence web pour l'Europe](/europe) · [tarifs d'une agence web en Europe](/blog/web-design-agency-cost-europe-2026) · [réalisations web](/portfolio/websites) · [contact](/contact)

### Notes and guardrails

- French copy needs a native proofreader; do not describe calls as French.
- Keep "mentions légales / CGV / rétractation" as general information; the "pas un cabinet juridique ou fiscal" line is required.
- No Paris/Lyon client claims. City names are coverage only.
- "sans engagement de durée, avec un préavis de 30 jours" matches the partner-plan terms.

---

## 5. Italy — `/agenzia-web-italia`

| Field | Value | Chars |
| --- | --- | --- |
| URL | `/agenzia-web-italia` | |
| Language | Italian (`it-IT`) | |
| Title | `Agenzia web e Shopify in Italia \| FormiqStudio` | 46 |
| Meta description | `FormiqStudio realizza siti web aziendali e negozi Shopify per aziende in Italia. Prezzi fissi da 5.000 €, consegna in 4–8 settimane, fatturazione in EUR.` | 153 |
| H1 | `Agenzia web e Shopify per aziende in Italia` | |
| Schema | `Service` + `FAQPage` + `BreadcrumbList`, `areaServed: Italy`, `og:locale: it_IT` | |

**Primary keyword:** agenzia web · creazione sito web aziendale
**Secondary:** agenzia siti web, agenzia Shopify, agenzia ecommerce, realizzazione sito web, agenzia web Milano / Roma / Napoli / Torino

### Answer-first opening

FormiqStudio progetta e sviluppa siti web aziendali e negozi Shopify per aziende in Italia. Un sito web parte da 5.000 € e va online in 4–6 settimane; un negozio Shopify parte da 6.500 € e richiede 5–8 settimane. Ricevi un preventivo fisso in euro, un piano a tappe e un unico referente. Lavoriamo da remoto dall'India, con call nelle mattine europee.

### Page copy

**H2 — Cosa realizza FormiqStudio per le aziende italiane?**

Lavoriamo con imprenditori, studi professionali, aziende di servizi e brand che vendono online. Un solo team segue il progetto dalla prima call al lancio.

- **Sito web aziendale**: struttura chiara, design su misura, pagine veloci e testi comprensibili. In Next.js o Webflow, da 5.000 €, in 4–6 settimane. Scopri lo [sviluppo web](/web).
- **Negozio Shopify**: tema personalizzato, schede prodotto, collezioni, checkout, metodi di pagamento, spedizioni e pagine obbligatorie. Da 6.500 €, in 5–8 settimane. Vedi lo [sviluppo Shopify](/shopify).
- **Identità di marca**: logo, tipografia, colori e linee guida. Da 3.500 €, in 3–4 settimane.
- **Partner design e sviluppo**: aggiornamenti mensili a 1.800 € al mese, con 30 giorni di preavviso per la disdetta.

**H2 — Quanto costa un sito web aziendale o un e-commerce Shopify?**

Applichiamo prezzi fissi. La tabella mostra i prezzi di partenza pubblicati in euro; il preventivo finale dipende dal numero di pagine, dai contenuti, dalle integrazioni e dalle lingue.

| Servizio | A partire da (EUR) | Tempi |
| --- | --- | --- |
| Identità di marca | 3.500 € | 3–4 settimane |
| Sito web | 5.000 € | 4–6 settimane |
| Negozio Shopify | 6.500 € | 5–8 settimane |
| Partner design e sviluppo | 1.800 € al mese | Continuativo, 30 giorni di preavviso |

Il pagamento è al 50% all'avvio e al 50% al lancio. I prezzi sono IVA esclusa. Poiché FormiqStudio ha sede in India, la gestione dell'IVA italiana va verificata con il tuo commercialista; le fatture sono emesse in euro. Dopo una call gratuita di 30 minuti ricevi un preventivo scritto. Trovi tutte le prestazioni nella pagina [servizi](/services) e nel nostro articolo sui [costi di un'agenzia web in Europa](/blog/web-design-agency-cost-europe-2026) spieghiamo perché i preventivi variano così tanto.

**H2 — Cosa serve per un e-commerce in Italia?**

Un negozio italiano deve essere chiaro prima dell'acquisto e corretto dopo la vendita. Questi sono gli elementi che controlliamo di più:

- Pagine informative su privacy e cookie, termini e condizioni di vendita, diritto di recesso e gestione dei resi.
- Cookie banner che carica gli script non necessari solo dopo il consenso dell'utente.
- Prezzi IVA inclusa per i consumatori, con costi di spedizione indicati prima del pagamento.
- Metodi di pagamento diffusi in Italia: carte di credito, PayPal, bonifico e, se il tuo provider lo consente, soluzioni di pagamento rateale.
- Spedizioni con corrieri come GLS, BRT o Poste Italiane, in base agli accordi che hai già attivato.
- Schede prodotto e categorie curate per i clienti e per i motori di ricerca, con email di recupero carrello e conferma ordine.

Siamo uno studio di design e sviluppo, non uno studio legale o fiscale. Prepariamo pagine e impostazioni tecniche; i testi definitivi e l'IVA vanno approvati con il tuo consulente. Se vendi anche all'estero, possiamo impostare versioni della lingua e dei mercati nella stessa boutique.

**H2 — Come funziona un progetto a distanza?**

Lavoriamo da Durgapur, in India. La nostra giornata va dalle 10:00 alle 19:00 IST, cioè dalle 05:30 alle 14:30 CET in inverno (06:30–15:30 CEST in estate). Le call si fissano al mattino, ora italiana.

1. **Call conoscitiva (30 minuti).** Parliamo di cosa vendi, a chi ti rivolgi e di cosa deve fare il sito. La call si tiene in inglese.
2. **Preventivo fisso e piano.** Ricevi per iscritto ambito, prezzo, tempi e tappe. Alla conferma fatturiamo il primo 50%.
3. **Design e sviluppo.** Un link di anteprima resta aperto e si aggiorna ogni settimana, con un breve riepilogo scritto. Le domande si risolvono via email o WhatsApp.
4. **Lancio e passaggio di consegne.** Testiamo su smartphone reali, controlliamo form e velocità, poi trasferiamo dominio, hosting, codice e analytics a tuo nome. Seguono 30 giorni di supporto.

Le call e le email sono in inglese. I testi italiani vengono riletti prima della pubblicazione, per evitare l'effetto sito tradotto.

**H2 — Perché scegliere uno studio fuori dall'Italia?**

Meglio dirlo subito: non abbiamo un ufficio a Milano o a Roma e non ci incontriamo di persona.

In cambio non paghi le tariffe giornaliere di un'agenzia milanese e parli direttamente con chi progetta e sviluppa, senza passaggi commerciali. I prezzi di partenza sono pubblici, quindi puoi confrontarli con altri preventivi. Il limite è chiaro: la sovrapposizione di orario è la mattina, ora italiana, e le questioni legali o fiscali restano in mano ai tuoi consulenti. Se il tuo progetto richiede workshop settimanali in presenza, un'agenzia locale è più adatta. Per molte PMI, professionisti e brand online contano di più un perimetro chiaro e scadenze rispettate. Guarda i nostri [casi di siti web](/portfolio/websites) o prenota una [call gratuita](/contact).

### FAQs (visible on page, mirror in `FAQPage` JSON-LD)

1. **Quanto costa un sito web aziendale?**
   Un sito su misura parte da 5.000 €, un negozio Shopify da 6.500 € e un'identità di marca da 3.500 €. Dopo la call gratuita ricevi un preventivo fisso; pagamento 50% all'avvio e 50% al lancio, IVA esclusa.
2. **Quanto tempo serve per andare online?**
   In genere 4–6 settimane per un sito web, 5–8 settimane per un negozio Shopify e 3–4 settimane per l'identità di marca. I progetti più grandi vengono divisi in tappe.
3. **Lavorate con aziende a Milano, Roma, Torino e Napoli?**
   Sì, da remoto in tutta Italia. Milano, Roma, Torino, Napoli, Bologna, Firenze, Padova e altre città: le call si fissano al mattino, ora italiana.
4. **Potete rifare un sito o un e-commerce esistente?**
   Sì. Facciamo prima una breve analisi per capire se conviene un nuovo sito o una lista mirata di interventi. In caso di rifacimento includiamo i redirect 301 dai vecchi URL.
5. **Vi occupate di IVA, cookie e pagine legali?**
   Prepariamo cookie banner, pagine tecniche e impostazioni del negozio. La verifica dei testi legali e dell'IVA spetta al tuo commercialista e al tuo consulente.
6. **In che lingua si svolgono i colloqui?**
   Call ed email sono in inglese. I testi italiani vengono riletti prima della pubblicazione.

### Internal links

[sviluppo web](/web) · [sviluppo Shopify](/shopify) · [servizi e prezzi](/services) · [agenzia web per l'Europa](/europe) · [costi di un'agenzia web in Europa](/blog/web-design-agency-cost-europe-2026) · [casi di siti web](/portfolio/websites) · [contatto](/contact)

### Notes and guardrails

- Italian copy needs a native proofreader — the site's current "native reviewer" claim covers German, French and Dutch only. Arrange an Italian reviewer before publishing.
- Do not promise Satispay or a specific carrier integration; keep couriers as "in base agli accordi che hai già attivato".
- No Italian client names; city names are coverage only.
- Do not describe calls as Italian.

---

## 6. Spain — `/agencia-diseno-web-espana`

| Field | Value | Chars |
| --- | --- | --- |
| URL | `/agencia-diseno-web-espana` | |
| Language | Spanish (`es-ES`) | |
| Title | `Agencia de diseño web y Shopify en España \| FormiqStudio` | 56 |
| Meta description | `FormiqStudio diseña webs corporativas y tiendas Shopify para empresas en España. Precios fijos desde 5.000 €, entrega en 4–8 semanas y facturación en EUR.` | 154 |
| H1 | `Agencia de diseño web y Shopify para empresas en España` | |
| Schema | `Service` + `FAQPage` + `BreadcrumbList`, `areaServed: Spain`, `og:locale: es_ES` | |

**Primary keyword:** agencia diseño web · diseño web para empresas
**Secondary:** creación de páginas web, desarrollo web, agencia Shopify España, agencia ecommerce España, diseño web Madrid / Barcelona / Valencia

### Answer-first opening

FormiqStudio diseña y desarrolla páginas web corporativas y tiendas Shopify para empresas en España. Una web corporativa parte de 5.000 € y está lista en 4–6 semanas; una tienda Shopify parte de 6.500 € y requiere 5–8 semanas. Recibes un presupuesto fijo en euros, un plan por fases y un único interlocutor. Trabajamos en remoto desde India, con reuniones por la mañana, hora peninsular.

### Page copy

**H2 — ¿Qué hace FormiqStudio para empresas en España?**

Trabajamos con pymes, autónomos, despachos profesionales y marcas que venden online. Un mismo equipo te acompaña desde la primera reunión hasta el lanzamiento.

- **Web corporativa**: estructura clara, diseño a medida, páginas rápidas y textos que explican lo que haces sin rodeos. En Next.js o Webflow, desde 5.000 €, en 4–6 semanas. Más sobre [desarrollo web](/web).
- **Tienda Shopify**: tema personalizado, fichas de producto, colecciones, checkout, métodos de pago, envíos y páginas legales. Desde 6.500 €, en 5–8 semanas. Ver [desarrollo Shopify](/shopify).
- **Identidad de marca**: logo, tipografía, colores y guía de uso. Desde 3.500 €, en 3–4 semanas.
- **Partner de diseño y desarrollo**: mejoras continuas por 1.800 € al mes, con 30 días de preaviso para darte de baja.

**H2 — ¿Cuánto cuesta una página web o una tienda Shopify?**

Trabajamos con precios fijos. La tabla recoge nuestros precios de partida publicados en euros; el presupuesto final depende del número de páginas, tus contenidos, las integraciones y los idiomas.

| Servicio | Desde (EUR) | Plazo |
| --- | --- | --- |
| Identidad de marca | 3.500 € | 3–4 semanas |
| Web corporativa | 5.000 € | 4–6 semanas |
| Tienda Shopify | 6.500 € | 5–8 semanas |
| Partner de diseño y desarrollo | 1.800 € al mes | Continuo, 30 días de preaviso |

El pago es del 50 % al inicio y el 50 % en el lanzamiento. Los precios no incluyen IVA. Como FormiqStudio tiene su sede en India, el tratamiento del IVA español depende de tu situación: confírmalo con tu asesor fiscal. Facturamos en euros. Tras una reunión gratuita de 30 minutos recibes un presupuesto por escrito. Tienes todos los servicios en la página de [servicios](/services) y explicamos por qué varían tanto los presupuestos en nuestra guía sobre [precios de una agencia web en Europa](/blog/web-design-agency-cost-europe-2026).

**H2 — ¿Qué necesita una tienda online en España?**

Una tienda española tiene que generar confianza antes de la compra y cumplir después de la venta. Estos son los puntos que más revisamos:

- Aviso legal, política de privacidad, condiciones de venta e información sobre el derecho de desistimiento.
- Banner de cookies conforme al RGPD y la LOPDGDD: los scripts no esenciales solo se cargan cuando el visitante da su consentimiento.
- Precios con IVA incluido para consumidores, con los gastos de envío visibles antes de pagar.
- Métodos de pago habituales en España: tarjeta, PayPal, transferencia y otras opciones que permita tu pasarela de pago.
- Envíos con Correos, SEUR, MRW, GLS u otro transportista con el que trabajes, con zonas y tarifas bien explicadas.
- Fichas de producto y categorías cuidadas para clientes y buscadores, además de correos de carrito abandonado y confirmación de pedido.

Somos un estudio de diseño y desarrollo, no una asesoría legal ni fiscal. Preparamos las páginas y la configuración técnica; los textos definitivos y el IVA debes validarlos con tu asesor. Si vendes fuera de España, podemos preparar versiones de idioma y mercado dentro de la misma tienda.

**H2 — ¿Cómo funciona un proyecto a distancia?**

Trabajamos desde Durgapur, India. Nuestra jornada va de 10:00 a 19:00 IST, es decir, de 05:30 a 14:30 CET en invierno (06:30–15:30 CEST en verano). Las reuniones se fijan por la mañana, hora peninsular.

1. **Reunión inicial (30 minutos).** Hablamos de lo que vendes, de tu cliente y de lo que debe conseguir la web. La reunión es en inglés.
2. **Presupuesto fijo y plan.** Recibes por escrito el alcance, el precio, los plazos y las fases. Al confirmar se factura el primer 50 %.
3. **Diseño y desarrollo.** Tendrás un enlace de pruebas que se actualiza cada semana, junto con un breve resumen escrito. Las dudas se resuelven por email o WhatsApp.
4. **Lanzamiento y entrega.** Probamos en móviles reales, revisamos formularios y velocidad y pasamos dominio, hosting, código y analítica a tu nombre. Incluye 30 días de soporte.

Las reuniones y los correos son en inglés. Los textos en español se revisan antes de publicar para que la web no suene a traducción automática.

**H2 — ¿Por qué elegir un estudio fuera de España?**

Conviene decirlo claro: no tenemos oficina en Madrid ni en Barcelona y no hacemos reuniones presenciales.

A cambio, no pagas las tarifas diarias de una agencia madrileña y hablas directamente con quienes diseñan y programan tu web, sin intermediarios comerciales. Los precios de partida son públicos, así que puedes compararlos con cualquier presupuesto que tengas encima de la mesa. La contrapartida es que el horario común se limita a la mañana, hora peninsular, y que las cuestiones legales o fiscales las debes tratar con tu asesor local. Si tu proyecto necesita talleres presenciales cada semana, una agencia local encajará mejor. Para muchas pymes, autónomos y marcas online pesa más un alcance claro y plazos que se cumplen. Puedes ver nuestros [casos de webs](/portfolio/websites) o reservar una [reunión gratuita](/contact).

### FAQs (visible on page, mirror in `FAQPage` JSON-LD)

1. **¿Cuánto cuesta una página web corporativa?**
   Una web a medida parte de 5.000 €, una tienda Shopify de 6.500 € y una identidad de marca de 3.500 €. Tras la reunión gratuita recibes un presupuesto fijo; se paga 50 % al inicio y 50 % en el lanzamiento, sin IVA.
2. **¿Cuánto tarda el proyecto?**
   Lo habitual es 4–6 semanas para una web, 5–8 semanas para una tienda Shopify y 3–4 semanas para la identidad de marca. Los proyectos grandes se dividen en fases.
3. **¿Trabajan con empresas de Madrid, Barcelona, Valencia y otras ciudades?**
   Sí, en remoto para toda España. Atendemos empresas de Madrid, Barcelona, Valencia, Sevilla, Bilbao y otras ciudades, con reuniones por la mañana, hora peninsular.
4. **¿Pueden rediseñar una web o una tienda que ya existe?**
   Sí. Primero hacemos una revisión breve para decidir si conviene un rediseño completo o una lista de mejoras concretas. En un rediseño incluimos redirecciones 301 desde las URL antiguas.
5. **¿Se encargan del IVA, las cookies y las páginas legales?**
   Preparamos el banner de cookies, las páginas técnicas y la configuración de la tienda. La revisión de los textos legales y del IVA corresponde a tu asesor.
6. **¿En qué idioma son las reuniones?**
   Las reuniones y los correos son en inglés. Los textos en español se revisan antes de publicar.

### Internal links

[desarrollo web](/web) · [desarrollo Shopify](/shopify) · [servicios y precios](/services) · [agencia web para Europa](/europe) · [precios de una agencia web en Europa](/blog/web-design-agency-cost-europe-2026) · [casos de webs](/portfolio/websites) · [contacto](/contact)

### Notes and guardrails

- Spanish copy needs a native proofreader — the site's current "native reviewer" claim covers German, French and Dutch only. Arrange a Spanish (Spain) reviewer before publishing.
- Keep the page Spain-focused: do not add Latin America country names or currencies.
- Do not promise Bizum or a specific courier; the copy names couriers only as examples contingent on the client's existing accounts.
- No Spanish client names; city names are coverage only.
- Do not describe calls as Spanish.

---

## Implementation checklist (only after approval)

1. **Approve scope and order** — and confirm whether all six pages ship together or Berlin + Netherlands first.
2. **Native proofread** for all six pages (especially Italian and Spanish, which are outside the current reviewer claim).
3. **Choose the implementation pattern:** either extend `MarketLandingPage` / `content/seo/market-pages.ts` to handle non-English `lang`, `og:locale` and native `auto` labels, or create a dedicated `NativeMarketPage` content type with the same components. Do not hard-code a second layout.
4. **Language attribute:** decide how localized routes get `<html lang="nl-NL">` etc. (root layout currently hard-codes English; this is a technical prerequisite for native-language SEO/accessibility).
5. **Add routes** under `app/(routes)/website-laten-maken/page.tsx`, `webdesign-agentur-berlin/page.tsx`, `webdesign-agentur-muenchen/page.tsx`, `agence-web-france/page.tsx`, `agenzia-web-italia/page.tsx`, `agencia-diseno-web-espana/page.tsx`.
6. **Site wiring:** sitemap entries + `lastmod`, `robots.txt` allow rules, `llms.txt` native-language section/links, homepage market hub / header Regions / footer links, and contextual links from `/europe` and `/shopify-agency-germany`.
7. **Schema:** `Service` (`areaServed` country/city), `FAQPage` mirroring the six visible FAQs, `BreadcrumbList` (all English labels or native labels consistently).
8. **QA per page:** HTTP 200, title 30–60 chars, meta 120–160 chars, exactly one H1, clean H1→H2→H3, visible FAQ matching JSON-LD, 5+ internal links, word count 600+, canonical self, `og:locale`, correct `lang`.
9. **Then:** `npm run build`, signed commit, push, `vercel --prod --yes`, live verification, IndexNow submission for the six new URLs, and Google Search Console sitemap resubmission.
