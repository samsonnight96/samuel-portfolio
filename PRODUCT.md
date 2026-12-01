# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: producers and production companies evaluating Samuel Ferla as a director/screenwriter to hire, or looking for projects to option. They arrive from a direct link (email, FilmFreeway, LinkedIn, Instagram) and judge quickly, usually on desktop, sometimes on a phone between meetings.

Secondary (confirmed as present, not prioritised): broadcasters and TV/doc editorial teams, festival selectors.

## Product Purpose

The personal portfolio of Samuel Ferla — regista, sceneggiatore, scrittore e story editor freelance based in Rome (from Siracusa). The site exists so the work can speak first: the primary visitor action is **watching the films** (trailers, teasers, stills). Contact and pitch requests follow from that, they do not lead.

Success: a producer watches at least one trailer, understands the range (shorts, docufilm for Rai, TV writing, unproduced scripts), and has an obvious path to get in touch.

## Positioning

A working filmmaker with produced and broadcast credits (Rai 1, Rai 3, Rai Documentari, Torino Film Festival selection, LuxVide, AutAut, Fargo, Onirika, Tersite distribution) who also keeps a drawer of award-winning, production-ready unproduced scripts — the "Progetti nel Cassetto". Few portfolios pair finished work with an optionable slate in one place.

## Operating Context

- Visitors watch YouTube trailers in-page (embedded, youtube-nocookie), browse stills in a lightbox, page through pitch decks (image sequences), read synopses.
- Contact goes through a form (Web3Forms → samuel@samuelferla.it); pitch requests prefill the subject.
- Site: React + Vite + Tailwind, static, deployed to GitHub Pages on push to `main`, domain www.samuelferla.it.

## Capabilities and Constraints

- Sections today: Hero (featured work 6-1-5 A Girare), Lavori (filmography with filters), Progetti nel Cassetto (scripts + Trailer Room), Galleria (stills), Biografia, Contatti, Footer.
- **Binding:** the section name and concept "Progetti nel Cassetto" stays.
- **Binding:** light/dark mode toggle stays.
- Some drawer projects can be `hidden`: blurred card, no data, only "Lungometraggio inedito — per maggiori info, contattami". No project details may appear in the DOM or bundle for hidden entries.
- Content lives in `src/data/portfolioData.ts`; factual copy (synopses, credits, awards, bio) is not to be rewritten. UI labels and microcopy may be refined.
- Language: Italian.

## Brand Commitments

- Name: Samuel Ferla. Roles line: Regista • Sceneggiatore • Scrittore • Story Editor.
- Logo: `public/logo.png` (favicon).
- The current red #C81D11 / paper palette is **not** binding.
- **Binding:** photographs and images are always shown in their original colours, never tinted, duotoned or filtered.

## Evidence on Hand

- Posters and stills: `public/Poster_1.jpg`, `public/1.jpg`–`9.jpg` (6-1-5 A Girare), `public/primavera.jpg`, `public/p1–p6.png` (Primavera), `public/stills/all-ombra-del-cipresso/`, `public/juventus.jpg`, `public/puccini.png`, `public/viva_puccini.jpg`, `public/tennis.jpg`, `public/super_g.jpg`, `public/innesti.png`.
- Pitch decks: `public/pitches/<id>/NN.jpg`.
- Trailers (YouTube): 6-1-5 A Girare `aWCxB5Ne43I`, All'Ombra del Cipresso `ceVm-qHQ7uQ`, Super G `gnkwh0DjhVM`.
- Portrait: `public/fotoprofilo.jpg`.
- Awards and selections listed in the data file. No testimonials, press quotes or client logos exist; do not fabricate them.

## Product Principles

1. The films lead. Moving image and stills come before words in every section.
2. Finished work and the drawer are distinct: credits prove capability, the drawer invites a deal.
3. Never fabricate: no invented quotes, press, numbers or claims.
4. A producer should reach a trailer in one click and contact in two, from anywhere on the site.
