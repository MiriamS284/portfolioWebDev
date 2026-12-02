# Referenzen – Texte für Sanity (Typ `project`)

Das Seed-Skript `scripts/seed-projects.mjs` liest diese Datei direkt ein.

Aufbau:
- `# Project N` beginnt ein Projekt. Darunter Metadaten als `schlüssel: wert`:
  - `id` (bestehende Sanity-ID oder neue), `slug`, `year`, `order`, `projectType`, `status`, `mediaType`
  - `caseStudy` (Slug der passenden Case Study), optional `live`, `github`, `demo` (z. B. Vercel-Vorschau);
    Links erscheinen nur, wenn sie hier oder im Studio eingetragen sind
  - `stack` (max. 5, kommagetrennt), `technologies` (kommagetrennt)
  - `clear` (optional): Felder, die geleert werden, z. B. `problem, solution`
- Felder je Sprache: `## title.de`, `## tagline.de` (max. 80 Zeichen), `## role.de`, `## teamSize.de`, `## description.de`,
  `## features.de`, `## challenges.de`, `## results.de`, `## learnings.de` (und jeweils `.en`).
- `features`: eine Zeile je Funktion im Format `Titel :: Beschreibung`.
- `learnings`: eine Zeile je Punkt, mit `- ` beginnend.
- `description` und `challenges`: Markdown (`###` = Zwischenüberschrift, `-` = Aufzählung).
- Medien (optional, Pfade relativ zu `docs/`):
  - `logo: screenshots/<projekt>/logo.png` und `cover: screenshots/<projekt>/<datei>.png` als Metadaten
  - `## gallery.de` / `## gallery.en`: höchstens 3 Einblicke, je Zeile `pfad :: Alt-Text :: Bildunterschrift`,
    in beiden Sprachen in derselben Reihenfolge. Handy-Screenshots (Hochformat) erscheinen nebeneinander.
  - Beispiel:
    ```
    ## gallery.de
    screenshots/coaching/bibliothek-desktop.png :: Bibliothek mit Trainingsvorlagen :: Pläne entstehen aus Vorlagen der Bibliothek
    ## gallery.en
    screenshots/coaching/bibliothek-desktop.png :: Library with training templates :: Plans are built from library templates
    ```
- Bestehende Projekte werden als Entwurf überschrieben. Logo, Titelbild, Galerie und Links bleiben erhalten,
  solange sie hier nicht angegeben sind; angegebene Medien ersetzen die bisherigen.

Grundsatz: nur belegbare Angaben, keine Zahlen ohne Quelle. Ausführliches steht in der Case Study.

---

# Project 1

id: 014db91c-5c4b-404a-bf47-2771a10d9cb5
slug: personal-trainer-management-platform
logo: screenshots/coaching/logo-health-coach.png
year: 2025
order: 1
projectType: client-work
caseStudy: kundenportal-und-verwaltung-health-coach
clear: problem, solution, images, coverImage
stack: Next.js, React, Supabase, Resend
technologies: Next.js, React, Supabase (PostgreSQL), Tailwind CSS, Headless UI, React Hook Form, Zod, Jose (JWT), Argon2, React PDF, html2pdf.js, Quill, Recharts, React Big Calendar, SWR, Resend

## title.de
Kundenportal und Verwaltung für einen Health Coach

## title.en
Client portal and back office for a health coach

## tagline.de
Termine, Angebote, Rechnungen, Kunden und Pläne in einer Anwendung

## tagline.en
Appointments, quotes, invoices, clients and plans in one application

## role.de
Konzept, Entwicklung und Betreuung

## role.en
Concept, development and support

## teamSize.de
Einzelprojekt

## teamSize.en
Solo project

## description.de
Für Health Coach Karsten Gerth habe ich eine Anwendung mit zwei Bereichen entwickelt. Im Verwaltungsbereich laufen Kunden, Termine, Angebote, Rechnungen und Blogbeiträge zusammen. Seine Kunden haben einen eigenen, geschützten Zugang mit ihren Plänen, Zielen und ihrem Fortschritt und füllen dort auch den Anamnesebogen online aus.

Ziele, Trainings- und Ernährungspläne legt er einmal in einer zentralen Bibliothek an und stellt sie daraus für jeden Kunden zusammen.

## description.en
For health coach Karsten Gerth, I built an application with two areas. The back office brings together clients, appointments, quotes, invoices and blog posts. His clients have their own protected login with their plans, goals and progress, where they also fill in the health questionnaire online.

He creates goals, training and nutrition plans once in a central library and puts them together from there for each client.

## features.de
Bibliothek für Pläne :: SMART-Ziele, Trainingsvorlagen, Rezepte und Ernährungsstrategien werden einmal angelegt und für jeden Kunden angepasst.
Angebote und Rechnungen :: Fortlaufend nummeriert und als PDF; ein angenommenes Angebot wird mit einem Klick zur Rechnung.
Kundenportal :: Trainings- und Ernährungspläne, SMART-Ziele, Fortschritt, Tagebuch und Feedback; Anamnesebogen online statt per E-Mail.
Terminkalender :: Termine im Überblick, auch als Abo im eigenen Kalender.

## features.en
Plan library :: SMART goals, training templates, recipes and nutrition strategies are created once and adapted for each client.
Quotes and invoices :: Numbered consecutively and as PDF; an accepted quote becomes an invoice with one click.
Client portal :: Training and nutrition plans, SMART goals, progress, diary and feedback; health questionnaire online instead of by email.
Appointment calendar :: All appointments at a glance, also as a subscription in your own calendar.

## challenges.de
### Zwei Bereiche, klare Rechte
Coach und Kunden arbeiten in derselben Anwendung, sehen aber Unterschiedliches. Die Anmeldung läuft über signierte Tokens, Passwörter werden mit Argon2 gehasht, und jeder Bereich prüft, wer zugreifen darf.

### PDF auf dem Rechner und auf dem Handy
Angebote und Rechnungen entstehen auf dem Server als PDF. Pläne können Kunden zusätzlich direkt im Browser exportieren. Beide Wege sollten dasselbe Erscheinungsbild liefern.

## challenges.en
### Two areas, clear permissions
Coach and clients work in the same application but see different things. Login uses signed tokens, passwords are hashed with Argon2, and each area checks who may access it.

### PDF on desktop and on mobile
Quotes and invoices are generated as PDFs on the server. Clients can also export plans directly in the browser. Both paths had to produce the same look.

## results.de
Die Anwendung ist im Einsatz und wird von mir betreut. Aus der Arbeit damit entsteht derzeit eine Plattform für mehrere Coaches, mit ausgebautem Kundenbereich und geplanter KI-Unterstützung für Pläne und Auswertungen.

## results.en
The application is in use and I look after it. Working with it has led to a platform for several coaches, currently in development, with an expanded client area and planned AI support for plans and evaluations.

## learnings.de
- Rollen und Rechte von Anfang an mitdenken
- Wiederverwendbare Vorlagen statt Einzelanfertigungen
- PDF-Erzeugung auf dem Server und im Browser
- Für die Nutzung auf dem Handy planen

## learnings.en
- Think about roles and permissions from the start
- Reusable templates instead of one-off work
- PDF generation on the server and in the browser
- Plan for use on mobile devices

---

# Project 2

id: ad4febd2-2a41-4f05-a82c-5719bba09be3
slug: linkedgen
year: 2024
order: 4
projectType: client-work
caseStudy: linkedin-beitraege-im-eigenen-stil
stack: React, Node.js, Express, MongoDB, OpenAI API
technologies: React (Vite), React Query, styled-components, Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Helmet, OpenAI API

## title.de
LinkedGen

## title.en
LinkedGen

## tagline.de
KI-gestützte LinkedIn-Beiträge auf Grundlage eines persönlichen Stil-Leitfadens

## tagline.en
AI-assisted LinkedIn posts based on a personal style guide

## role.de
Entwicklung von Frontend, Backend und KI-Anbindung

## role.en
Development of frontend, backend and AI integration

## description.de
Eines meiner ersten Kundenprojekte (2024), für einen Auftraggeber, den ich hier nicht nenne. Die Anwendung erarbeitet mit jeder Person einen Stil-Leitfaden und schreibt darauf abgestimmte LinkedIn-Beiträge, damit sie auch mit Unterstützung eines Sprachmodells nach ihren Verfassern klingen.

## description.en
One of my first client projects (2024), for a client I don't name here. The application works out a style guide with each person and writes LinkedIn posts based on it, so that they still sound like their authors when a language model helps write them.

## features.de
Stil-Leitfaden-Assistent :: Ein mehrstufiges Formular führt durch Tonalität, Zielgruppe, Themen und Beispiele.
Beiträge mit KI :: Die OpenAI API erzeugt Beiträge auf Grundlage des gespeicherten Stil-Leitfadens.
Beitragsverwaltung :: Beiträge erstellen, bearbeiten und löschen, bevor sie veröffentlicht werden.
Anmeldung und Profil :: Sichere Anmeldung, Passwörter gehasht, Passwortänderung mit doppelter Eingabe.

## features.en
Style guide wizard :: A multi-step form guides users through tone, audience, topics and examples.
AI-assisted posts :: The OpenAI API generates posts based on the saved style guide.
Post management :: Create, edit and delete posts before publishing them.
Login and profile :: Secure login, hashed passwords, password change with double entry.

## challenges.de
### Ein gleichbleibender Ton
Ohne feste Vorgaben klingt jeder erzeugte Beitrag ein wenig anders. Der Stil-Leitfaden wird deshalb einmal erarbeitet, gespeichert und bei jeder Generierung mitgegeben.

## challenges.en
### A consistent tone
Without fixed guidelines, every generated post sounds a little different. The style guide is therefore worked out once, saved and included with every generation.

## results.de
Die Anwendung wurde vollständig umgesetzt und an den Auftraggeber übergeben.

## results.en
The application was fully implemented and handed over to the client.

## learnings.de
- Sprachmodelle über eine API einbinden
- Prompts mit festen Vorgaben strukturieren
- REST-API mit Node.js und Express
- Heute prüfe ich Ausgaben strenger und versioniere Prompts

## learnings.en
- Integrating language models via an API
- Structuring prompts with fixed guidelines
- REST API with Node.js and Express
- Today, I check output more strictly and version prompts

---

# Project 3

id: project-fachportal-kinderschutz
slug: fachportal-kinderschutz-altenburger-land
live: https://kinderschutz-fruehe-hilfen-abg.vercel.app/de
year: 2026
order: 0
projectType: client-work
status: dev
mediaType: text
caseStudy: fachportal-netzwerk-kinderschutz-fruehe-hilfen
stack: Next.js, TypeScript, Supabase, Playwright
technologies: Next.js, TypeScript, Tailwind CSS, next-intl, Leaflet, Tiptap, React Hook Form, Jose (JWT), bcrypt, Supabase (PostgreSQL), Row Level Security, Vercel, Zod, Playwright, axe-core

## title.de
Fachportal Netzwerk Kinderschutz & Frühe Hilfen

## title.en
Specialist portal for the Child Protection & Early Support Network

## tagline.de
Angebote, Termine und Anlaufstellen für Familien und Fachkräfte an einem Ort

## tagline.en
Services, events and contact points for families and professionals

## role.de
Konzept, Entwicklung, Wartung und Weiterentwicklung

## role.en
Concept, development, maintenance and further development

## description.de
Für das Netzwerk Kinderschutz & Frühe Hilfen des Landratsamts Altenburger Land habe ich ein Portal entwickelt, das bisher verstreute Informationen an einem Ort bündelt. Familien, Fachkräfte und Netzwerkpartner finden dort Angebote, Termine und Anlaufstellen. Die Verwaltung pflegt alle Inhalte selbst, auf Deutsch und Englisch.

## description.en
For the Child Protection & Early Support Network of the Altenburger Land district office, I built a portal that brings previously scattered information together in one place. Families, professionals and network partners find services, events and contact points there. The administration maintains all content itself, in German and English.

## features.de
Einstieg nach Zielgruppen :: Eltern, Kinder und Jugendliche oder Fachkräfte kommen über ihren eigenen Einstieg in wenigen Schritten zur passenden Information.
Familiennavi :: Interaktive Karte mit Anlaufstellen, filterbar nach Kategorien.
Termine :: Wiederkehrende Serien und Übernahme in den eigenen Kalender.
Geschützter Fachkräftebereich :: Interne Unterlagen nur für berechtigte Fachkräfte, mit Prüfung bei jedem Abruf.
Redaktionsbereich :: Termine, Neuigkeiten, Anlaufstellen, Angebote und Dokumente in zwei Sprachen pflegen.

## features.en
Entry by audience :: Parents, children and young people, or professionals reach the right information in a few steps through their own entry point.
Familiennavi :: Interactive map of contact points, filterable by category.
Events :: Recurring series and adding events to your own calendar.
Protected area for professionals :: Internal documents only for authorised professionals, checked on every request.
Editorial area :: Maintain events, news, contact points, services and documents in two languages.

## challenges.de
### Orientierung in belastenden Situationen
Wer Hilfe sucht, braucht schnelle Antworten. Das Portal ist deshalb nach den Menschen geordnet, die es nutzen, und erst danach nach Themen.

### Zugriffsrechte in der Datenbank
Welche Person welche Inhalte sehen darf, ist direkt in der Datenbank festgelegt. So gelten die Regeln an jeder Stelle des Portals.

## challenges.en
### Orientation in stressful situations
People looking for help need quick answers. The portal is therefore organised around the people who use it, and only then by topic.

### Access rights in the database
Who may see which content is defined directly in the database, so the rules apply everywhere in the portal.

## results.de
Ein gemeinsamer Ort statt mehrerer Portale. Die Redaktion pflegt Inhalte, Termine und Karte selbst. Wartung und Weiterentwicklung sind über einen mehrjährigen Rahmen vereinbart.

## results.en
One shared place instead of several portals. The editorial team maintains content, events and the map itself. Maintenance and further development are agreed under a multi-year framework.

## learnings.de
- Zuerst klären, wer was in welcher Lage sucht
- Zugriffsregeln von Anfang an in der Datenbank festlegen
- Barrierefreiheit automatisiert mittesten
- Redaktionsabläufe so einfach wie möglich halten

## learnings.en
- First clarify who is looking for what, in which situation
- Define access rules in the database from the start
- Test accessibility automatically
- Keep editorial workflows as simple as possible

## gallery.de
screenshots/kinderschutz/startseite-desktop.png :: Startseite des Netzwerks Kinderschutz und Frühe Hilfen Altenburger Land :: Die Startseite stellt das Netzwerk und seine Grundsätze vor
screenshots/kinderschutz/familiennavi-desktop.png :: Familien-Navi mit Themenfiltern, Liste der Anlaufstellen und Karte des Landkreises :: Im Familien-Navi finden Eltern Anlaufstellen in ihrer Nähe, nach Themen gefiltert
screenshots/kinderschutz/angebote-eltern-mobile.png :: Seite „Für Eltern & Familien“ in der Handy-Ansicht :: Alle Seiten sind fürs Handy ausgelegt, hier die Angebote für Eltern

## gallery.en
screenshots/kinderschutz/startseite-desktop.png :: Home page of the Child Protection & Early Support Network Altenburger Land :: The home page introduces the network and its principles
screenshots/kinderschutz/familiennavi-desktop.png :: Family navigator with topic filters, list of contact points and a map of the district :: In the family navigator, parents find contact points near them, filtered by topic
screenshots/kinderschutz/angebote-eltern-mobile.png :: Page “For parents & families” on a phone :: Every page is designed for phones, here the services for parents

---

# Project 4

id: project-webpraesenz-konzertpianist
slug: webpraesenz-konzertpianist
logo: screenshots/pianist/logo.png
live: https://musician-web-app.vercel.app/de
year: 2026
order: 3
projectType: client-work
status: prod
mediaType: text
caseStudy: von-wordpress-zur-dreisprachigen-plattform-konzertpianist
stack: Next.js, TypeScript, Sanity, next-intl
technologies: Next.js, TypeScript, Tailwind CSS, Sanity (Headless CMS), next-intl, jsPDF, React Hook Form, Zod, Resend

## title.de
Webpräsenz für einen Konzertpianisten

## title.en
Web presence for a concert pianist

## tagline.de
Dreisprachige Website mit eigenem Redaktionssystem und Repertoire-PDF

## tagline.en
Trilingual website with its own editing system and repertoire PDF

## role.de
Konzept, Entwicklung, Datenübernahme und Übersetzung

## role.en
Concept, development, data migration and translation

## teamSize.de
Einzelprojekt

## teamSize.en
Solo project

## description.de
Die WordPress-Seite eines international auftretenden Konzertpianisten habe ich durch eine moderne, dreisprachige Website ersetzt, auf Deutsch, Englisch und Russisch. Die komplette Website pflegt er selbst: Konzerte, Repertoire, Aufnahmen, Pressestimmen und Empfehlungen, Biografie, Kontakt und Einstellungen, in einem Redaktionssystem, das auf seinen Alltag zugeschnitten ist.

## description.en
I replaced the WordPress site of an internationally performing concert pianist with a modern, trilingual website in German, English and Russian. He maintains the entire website himself: concerts, repertoire, recordings, reviews and endorsements, biography, contact and settings, in an editing system tailored to his daily routine.

## features.de
Vollständiges Redaktionssystem :: Alle Inhalte der Website an einem Ort, direkt in die Seite eingebunden; was oft gepflegt wird, steht oben.
Konzert eintragen, Repertoire pflegt sich mit :: Beim Veröffentlichen werden markierte Werke automatisch ins Repertoire übernommen.
Repertoire als PDF :: Jederzeit aktuell und in jeder der drei Sprachen herunterladbar.
Drei Sprachen :: Alle Inhalte auf Deutsch, Englisch und Russisch, aus einem gemeinsamen Datenmodell.
Handbuch :: Schritt-für-Schritt-Anleitungen und Glossar für die Pflege ohne technische Vorkenntnisse.

## features.en
Complete editing system :: All website content in one place, built directly into the site; frequently updated content is at the top.
Enter a concert, the repertoire updates itself :: When publishing, selected works are automatically added to the repertoire.
Repertoire as PDF :: Always up to date and downloadable in each of the three languages.
Three languages :: All content in German, English and Russian, from one shared data model.
Handbook :: Step-by-step guides and a glossary for maintenance without technical knowledge.

## challenges.de
### Pflege ohne Doppelarbeit
Neue Stücke sollten nach einem Konzert auch im Repertoire stehen, ohne dass sie zweimal erfasst werden. Dafür habe ich die Veröffentlichen-Aktion im CMS erweitert.

### Inhalte übernehmen
Die vorhandenen Inhalte habe ich per Skript aus der alten Seite übernommen. Russische Empfehlungsschreiben habe ich selbst ins Deutsche und Englische übersetzt.

## challenges.en
### Maintenance without duplicate work
After a concert, new pieces should also appear in the repertoire without being entered twice. To do this, I extended the publish action in the CMS.

### Migrating content
I migrated the existing content from the old site by script. I translated Russian letters of recommendation into German and English myself.

## results.de
Der Pianist pflegt seine komplette Website selbst, in drei Sprachen und auf jedem Gerät gut lesbar. Sein Repertoire hat er für Veranstalter jederzeit als aktuelles PDF zur Hand.

## results.en
The pianist maintains his entire website himself, in three languages and easy to read on any device. He always has his repertoire to hand as a current PDF for promoters.

## learnings.de
- Ein Redaktionssystem an die Person anpassen, die es täglich nutzt
- Wiederkehrende Pflege automatisieren
- Mehrsprachigkeit im Datenmodell verankern
- Dokumentation für Menschen ohne Technikhintergrund schreiben

## learnings.en
- Adapt an editing system to the person who uses it every day
- Automate recurring maintenance
- Build multilingual support into the data model
- Write documentation for people without a technical background

## gallery.de
screenshots/pianist/startseite-desktop.png :: Startseite der Website von Konzertpianist Alexander Stepanov :: Die Startseite: zurückhaltend gestaltet, damit die Musik im Vordergrund steht
screenshots/pianist/repertoire-desktop.png :: Repertoire mit Reitern für Soloklavier, Konzert und Kammermusik, geordnet nach Epochen und Komponisten :: Sein Repertoire pflegt der Pianist selbst, geordnet nach Epochen und Komponisten
screenshots/pianist/konzerte-ru-mobile.png :: Konzerttermine auf Russisch in der Handy-Ansicht :: Jede Seite gibt es auf Deutsch, Englisch und Russisch, hier die Konzerttermine

## gallery.en
screenshots/pianist/startseite-desktop.png :: Home page of concert pianist Alexander Stepanov’s website :: The home page: restrained design that keeps the focus on the music
screenshots/pianist/repertoire-desktop.png :: Repertoire with tabs for solo piano, concerto and chamber music, ordered by period and composer :: The pianist maintains his repertoire himself, ordered by period and composer
screenshots/pianist/konzerte-ru-mobile.png :: Concert dates in Russian on a phone :: Every page exists in German, English and Russian, here the concert dates

---

# Project 5

id: project-plattform-fuer-coaches
slug: plattform-fuer-coaches
logo: screenshots/coaching/logo.png
year: 2026
order: 2
projectType: web-app
status: dev
mediaType: text
caseStudy: von-der-einzelloesung-zur-plattform-coaching-app
stack: Next.js, TypeScript, Supabase, Turborepo, Stripe
technologies: Next.js, TypeScript, Turborepo, pnpm, Supabase (PostgreSQL), Row Level Security, Tailwind CSS, Zod, Stripe, Tiptap, Vitest, Playwright, Docker, Caddy

## title.de
Mandantenfähige Plattform für Coaches

## title.en
Multi-tenant platform for coaches

## tagline.de
Plattform für viele Coaches: getrennte Daten, Kundenbereich, Fortschritt

## tagline.en
A platform for many coaches: separate data, client area, progress

## role.de
Konzept, Architektur, Entwicklung und Betrieb

## role.en
Concept, architecture, development and operation

## teamSize.de
Einzelprojekt

## teamSize.en
Solo project

## description.de
Aus der Anwendung, die ich für Health Coach Karsten Gerth entwickelt habe, entsteht eine Plattform, die mehrere Coaches unabhängig voneinander nutzen können. Jeder Coach bekommt einen eigenen Bereich mit eigenen Kunden, eigenen Daten und eigenem Erscheinungsbild. Seine Kunden verfolgen Pläne, Ziele und Fortschritt in einem eigenen Zugang.

Als nächster Ausbauschritt ist eine KI-Unterstützung geplant, die Entwürfe für Trainings- und Ernährungspläne erstellt und Fortschritt und Rückmeldungen auswertet. Die Entscheidung bleibt beim Coach.

## description.en
The application I built for health coach Karsten Gerth is becoming a platform that several coaches can use independently of each other. Each coach gets their own space with their own clients, their own data and their own branding. Their clients follow plans, goals and progress through their own login.

The next planned expansion is AI support that drafts training and nutrition plans and evaluates progress and feedback. The decision stays with the coach.

## features.de
Eigener Bereich je Coach :: Getrennte Kunden und Daten, eigenes Erscheinungsbild mit Farben, Logo und Texten.
Kundenbereich :: Ziele, Trainings- und Ernährungspläne, Tagesziele, Wochen-Check, Tagebuch und Aufgaben.
Fortschritt :: Kunden tragen Werte ein und protokollieren ihr Training; die Entwicklung wird in vier Bereichen über die Zeit sichtbar.
Rollen und Rechte :: Admins sehen alles, Trainer nur die ihnen zugewiesenen Kunden; Gesundheitsdaten erst nach Einwilligung.
Buchung und Bezahlung :: Vom Erstgespräch über das Angebot bis zur Zahlung über Stripe in einem durchgängigen Ablauf.
KI-Unterstützung (geplant) :: Entwürfe für Trainings- und Ernährungspläne sowie Auswertungen von Fortschritt und Rückmeldungen, geprüft und freigegeben vom Coach.

## features.en
Own space for each coach :: Separate clients and data, individual branding with colours, logo and texts.
Client area :: Goals, training and nutrition plans, daily goals, weekly check-in, diary and tasks.
Progress :: Clients enter measurements and log their training; their development becomes visible over time in four areas.
Roles and permissions :: Admins see everything, trainers only their assigned clients; health data only after consent.
Booking and payment :: From the first consultation through the offer to payment via Stripe in one continuous flow.
AI support (planned) :: Drafts of training and nutrition plans and evaluations of progress and feedback, reviewed and approved by the coach.

## challenges.de
### Getrennte Daten für jeden Coach
Jede Tabelle trägt eine Mandanten-ID, und die Datenbank sorgt selbst dafür, dass niemand Daten eines anderen Coaches sieht. Automatisierte Tests prüfen, ob diese Regeln greifen.

### Jede Änderung durch dieselbe Prüfung
Wer ist angemeldet, mit welcher Rolle, für welchen Coach, und sind die Eingaben gültig? Diese Fragen werden an einer zentralen Stelle in fester Reihenfolge geprüft, damit sie in keiner Funktion fehlen.

### KI mit klaren Grenzen
Für die geplante KI-Unterstützung gilt: Sie schlägt vor, der Coach entscheidet. Gesundheitsdaten werden nur im Rahmen der Einwilligung und so sparsam wie möglich verwendet.

## challenges.en
### Separate data for every coach
Every table carries a tenant ID, and the database itself ensures that no one sees another coach's data. Automated tests check that these rules hold.

### Every change through the same check
Who is logged in, with which role, for which coach, and is the input valid? These questions are checked in one central place in a fixed order, so they cannot be missing from any function.

### AI with clear limits
For the planned AI support: it suggests, the coach decides. Health data is only used within the scope of consent and as sparingly as possible.

## results.de
In Entwicklung. Das Datenbankschema steht, die wichtigsten Module laufen, auch der Kundenbereich mit Fortschritt. Als Nächstes folgen das Erscheinungsbild je Coach, eigene Domains und danach die KI-Unterstützung.

## results.en
In development. The database schema is in place and the main modules are running, including the client area with progress tracking. Next come branding per coach, custom domains and then the AI support.

## learnings.de
- Mandantenfähigkeit von Anfang an im Datenmodell verankern
- Sicherheitsregeln in der Datenbank und zusätzlich automatisiert testen
- Gemeinsame Pakete für Design, Fachlogik und E-Mails im Monorepo
- KI als Unterstützung planen, nicht als Ersatz für fachliche Entscheidungen

## learnings.en
- Build multi-tenancy into the data model from the start
- Security rules in the database, additionally tested automatically
- Shared packages for design, business logic and emails in a monorepo
- Plan AI as support, not as a replacement for professional decisions

