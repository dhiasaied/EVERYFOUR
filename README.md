# EVERYFOUR

**The history of the men's FIFA World Cup, from 1930 to 2026, in order.**

![The EVERYFOUR home page: a row of poster boards beside a pitch, one for each World Cup](docs/screenshots/home.jpg)

## Table of Contents

- [Overview](#overview)
- [Project Objectives](#project-objectives)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [UI/UX Design](#uiux-design)
- [Project Architecture](#project-architecture)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Screenshots & Preview](#screenshots--preview)
- [Video Presentation](#video-presentation)
- [Performance & Optimization](#performance--optimization)
- [Responsive Design](#responsive-design)
- [Security](#security)
- [Future Improvements](#future-improvements)
- [Author](#author)
- [License](#license)

## Overview

EVERYFOUR is an educational website about the men's FIFA World Cup. The name comes from the rhythm of the tournament: every four years since 1930, except for the two editions lost to the Second World War.

It covers all 23 tournaments in chronological order, with their host countries, champions, finals, leading players, historic moments, match balls and figures. Illustrated posters, 3D scenes and a quiz make the history easier to explore and remember.

The site also includes the album, a 3D football scrapbook bound in turf. It was the first version of this project, when it was called FOOTORA, and its concept was inspired by a [3D football scrapbook shared on LinkedIn](https://www.linkedin.com/posts/nihal-kappungal_threejs-webdevelopment-creativecoding-ugcPost-7541481799181537280-9Ynz/). The code, artwork, pictures and 3D models are an original implementation.

EVERYFOUR is an independent project. It has no link to FIFA, any federation, club or player.

## Project Objectives

- Tell the complete history of the World Cup in the order it happened.
- Connect the facts, so that a tournament leads to its players, moments, host and ball.
- Teach through interaction as well as reading.
- Give every page the same design system, components and navigation.
- Use original artwork only, without press photographs, club crests or sponsor logos.

## Features

| Page | What it offers |
| --- | --- |
| **Home** | A 3D touchline with one poster board per edition, the five eras of the tournament, a goals-per-match chart, the eight champions and a selection of players |
| **Tournaments** | All 23 editions as posters or as a comparison table, filtered by period |
| **Tournament** | The final, the story, key figures, pictures, a 3D match ball, moments and players, with links to the previous and next editions |
| **Champions** | The titles of eight countries as 3D blocks, every final, and the leading goalscorers |
| **Players** | 32 players with search by name or country and a filter by period, each with a page of their own |
| **Moments** | 40 goals, matches, shocks and milestones on a timeline |
| **Hosts** | A 3D globe on which the ball travels from one host to the next |
| **Quiz** | Ten questions drawn at random, some about the illustrated posters. Each answer comes with an explanation and a link to read more. The best score is kept in the browser |
| **Album** | A 3D scrapbook with pages to turn, items to lift, and stickers, ink and notes to add |
| **About** | How the site was made, and its sources |

### The Album

| Feature | Description |
| --- | --- |
| **Page turning** | Pages curl as they turn, follow the pointer and can be held midway |
| **Items to lift** | Any cut-out comes forward with its caption. The cup, ball and medal become 3D models that can be turned |
| **Decorate mode** | 22 stickers, a pen in four colours and handwritten notes, with up to 30 steps of undo |
| **Look mode** | Orbit around the album, zoom in, and pan while zoomed |
| **Contents panel** | Jump to a chapter, or pick from a list of the items on the current pages |
| **Sound** | Paper sounds synthesised in the browser, with an on/off control |

Decorations are kept in the browser and restored on the next visit.

### Controls

| Where | Mouse and touch | Keyboard |
| --- | --- | --- |
| Home touchline | Drag, or choose a year. Click the front board to open it | `←` `→` while a control in the scene has focus |
| Match ball | Drag to turn it | Not available |
| Quiz | Choose an answer | `Tab` and `Enter` |
| Album: turn a page | Drag, swipe, scroll or click the arrows | `←` `→`, `Page Up` `Page Down`, `Home` `End` |
| Album: zoom | On-screen buttons, `Ctrl` + wheel, or pinch | `+` `-`, and `0` to reset |
| Album: edit a sticker | Drag it, or use its handles | Arrow keys, `Delete`, and `Ctrl` + `Z` to undo |
| Album: close or step back | On-screen button | `Esc` |

## Technologies Used

| Technology | Version | Role |
| --- | --- | --- |
| [React](https://react.dev) | 19 | Interface and component model |
| [Vite](https://vite.dev) | 6 | Development server and production build |
| [Three.js](https://threejs.org) | 0.170 | WebGL rendering |
| [React Three Fiber](https://r3f.docs.pmnd.rs) | 9 | Declarative Three.js scene |
| [Drei](https://drei.docs.pmnd.rs) | 10 | Studio environment and light formers in the album |
| [GSAP](https://gsap.com) | 3.15 | Page, scroll, camera and item animation |
| [Zustand](https://zustand.docs.pmnd.rs) | 5 | Album state |
| [Fontsource](https://fontsource.org) | 5 | Self-hosted typefaces |
| [world-atlas](https://github.com/topojson/world-atlas) and [topojson-client](https://github.com/topojson/topojson-client) | 2 and 3 | Country outlines on the globe |
| [Playwright Core](https://playwright.dev) | 1.66 | Development only: renders the album photographs |

The project also uses the browser's Canvas 2D, SVG, Web Audio, Intersection Observer and Local Storage APIs, and the Node.js built-in test runner.

## UI/UX Design

The interface uses solid colours only, without gradients. All pages share one design system, defined in `src/styles/site.css`. The album adds `album.css` for its own controls.

| Token | Colour | Use |
| --- | --- | --- |
| Paper | `#f4f6f0` | Page background |
| Ink | `#12211a` | Text, header and footer |
| Pitch green | `#0f7b3e` | Page headings and charts |
| Yellow | `#ffc928` | Main actions and the current item |
| Red | `#c92e22` | Accents and wrong answers |
| Blue | `#2457d6` | Match balls, accents and keyboard focus |
| Sky | `#9fd3f2` | The home and hosts scenes |

- **Shared structure.** Every page has the same header and navigation. All pages except the home page and the album open with the same pitch-green heading, and all except the album end with the same footer.
- **Typography.** Anton sets headings and figures, and Archivo sets text. The album adds three typefaces for its printed and handwritten items.
- **Illustration.** Each tournament has its own flat poster, drawn as SVG for this project. Shirts in national colours identify teams throughout.
- **3D with a purpose.** The touchline shows order, the blocks show titles, the globe shows place and the ball shows design. The same information is available as text.
- **Pictures.** The photographs show clay-style figures rendered for the project. They illustrate events and are not historical photographs.
- **Accessibility.** The site has a skip link, visible keyboard focus, labelled controls and page titles, and it respects the `prefers-reduced-motion` setting.

## Project Architecture

EVERYFOUR is a client-side application with no backend.

```mermaid
flowchart LR
  Router["lib/router<br/>hash routes"] --> Pages["pages"]
  Data["data<br/>cups, players, moments, nations, quiz"] --> Pages
  Data --> World
  Art["art<br/>SVG posters and canvas painters"] --> UI["ui<br/>layout, cards, marks"]
  UI --> Pages
  World["world<br/>touchline, titles, globe, match ball"] --> Pages
  Pages --> Album["Album page"]
  Book["book, three, components<br/>3D scrapbook"] --> Album
  Studio["studio<br/>offline renderer"] -. "public/photos" .-> Pages
```

- **Content is data.** Tournaments, players, moments and questions are plain modules in `src/data`. Pages, charts and 3D scenes all read from them, so a fact is corrected in one place.
- **Small router.** `src/lib/router.jsx` maps addresses such as `#/tournaments/1930` to pages, so no server rewrite rules are needed.
- **One drawing, several uses.** Each poster is an SVG that appears on cards, in the quiz and, converted to a texture, on the 3D boards.
- **Album kept separate.** The scrapbook has its own store, scene and styles, and loads only when it is opened.

## Installation

### Requirements

- [Node.js](https://nodejs.org) 22 or later, with npm
- A modern browser with WebGL 2

From the project root, install the dependencies:

```bash
npm install
```

## Getting Started

Start the development server, then open `http://localhost:5245`:

```bash
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the development server on port 5245 |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build on port 5245 |
| `npm test` | Runs 14 unit tests: seven for the history data, posters and quiz, and seven for the album |

The development and preview servers share a port, so stop one before starting the other.

### Rendering the album pictures again

This is needed only after editing a scene in `studio/`. Keep the development server running and use a second terminal. Microsoft Edge is used by default.

```bash
# All scenes
node studio/render.mjs

# The cup, ball and medal images
node studio/render.mjs --models
```

Add `--draft` for a faster, lower-quality render.

## Project Structure

```text
footora/
├── docs/screenshots/     Images used in this README
├── public/
│   ├── favicon.svg
│   └── photos/           Pictures and model images (WebP)
├── src/
│   ├── art/              Posters, palette, flags and canvas painters
│   ├── book/             Album: page geometry, textures and 3D models
│   ├── components/       Album: bars, tray, panels, notes and loader
│   ├── data/             Tournaments, players, moments, nations, quiz and album content
│   ├── lib/              Router, reveal effect, and album state, motion and sound
│   ├── pages/            One component per page
│   ├── styles/           site.css (design system) and album.css
│   ├── three/            Album: 3D scene
│   ├── ui/               Header, footer, headings, cards, shirts and posters
│   ├── world/            3D scenes of the site
│   ├── App.jsx
│   └── main.jsx
├── studio/               Offline renderer for the pictures
├── tests/                Unit tests
├── index.html
├── package.json
└── vite.config.js
```

## Configuration

No environment variables or API keys are needed to run the site.

| Setting | Location |
| --- | --- |
| Development and preview port | `scripts` in `package.json` |
| Base path and bundle splitting | `vite.config.js` |
| Tournaments, scorers and eras | `src/data/cups.js` |
| Players, moments and questions | `src/data/players.js`, `moments.js`, `quiz.js` |
| Site name and navigation | `src/ui/Layout.jsx` |
| Colours, typography and breakpoints | `src/styles/site.css` |
| Album chapters, pages and captions | `src/data/album.js` |
| Sticker set and pen colours | `src/data/stickers.js` |
| Album texture, shadow and turf quality | `src/lib/device.js` |

The base path is relative (`./`), so the build can be served from a domain root or a subfolder. It must be served over HTTP, not opened directly from disk.

The photograph renderer accepts two optional environment variables: `CHANNEL` selects the browser (for example `chrome`), and `OUT` sets the output folder.

## Screenshots & Preview

| Tournaments | A tournament page |
| --- | --- |
| ![Illustrated posters for each World Cup](docs/screenshots/tournaments.jpg) | ![The 1986 World Cup page with its poster and the final score](docs/screenshots/tournament-1986.jpg) |
| **Champions** | **Hosts** |
| ![World Cup titles shown as stacked 3D blocks](docs/screenshots/champions.jpg) | ![A 3D globe showing the host of the 1978 World Cup](docs/screenshots/hosts.jpg) |

![The album open at the Pelé pages](docs/screenshots/album.jpg)

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" alt="The EVERYFOUR home page on a phone-sized screen" width="280">
</p>

## Video Presentation

No video presentation has been published for this project yet. The screenshots above show the main screens and interactions.

## Performance & Optimization

- **Scenes start when needed.** A 3D scene is created only when it comes near the screen, and it draws only while something is moving.
- **Code splitting.** Each 3D scene and the album load separately. Three.js, React Three Fiber and GSAP have their own bundles.
- **Light artwork.** Posters and shirts are SVG, so they stay sharp at any size without image downloads.
- **Capped resolution.** Pixel ratio is limited to 1.75 in all 3D scenes.
- **Album quality by device.** Texture density, shadows and grass layers are chosen at load time, and shaders are compiled behind the loader.

| Production bundle | Minified | Gzip |
| --- | --- | --- |
| Three.js | 687.89 kB | 177.40 kB |
| Application, React and history data | 318.68 kB | 105.29 kB |
| React Three Fiber | 194.08 kB | 61.81 kB |
| Album | 121.13 kB | 44.99 kB |
| Globe with country outlines | 114.48 kB | 42.50 kB |
| GSAP | 70.89 kB | 27.95 kB |

## Responsive Design

| Context | Behaviour |
| --- | --- |
| Up to 1080 px | The hosts list becomes a scrolling row, and the year strip on the home page scrolls |
| Up to 900 px | The navigation moves into a full-screen menu, and columns stack |
| Up to 640 px | Cards form two columns, and finals and charts use compact layouts |
| Phones in landscape | The home scene and its controls become shorter |
| Album on portrait screens | One page is shown at a time |

Layouts were checked in Microsoft Edge at 1440 × 860, 820 × 1180, 390 × 844 and 844 × 390. The phone and tablet sizes were emulated, not tested on physical devices.

## Security

- **No data collection.** There are no accounts, analytics, cookies or backend.
- **Local data only.** The best quiz score and album decorations stay in the browser's Local Storage and are never sent to a server.
- **No third-party requests at runtime.** Fonts, images and scripts are served with the site.
- **Safe note rendering.** Notes are drawn to a canvas as text and are never inserted as HTML.
- **Tolerant loading.** Damaged saved data is ignored, and the album starts clean.

When publishing the site, serve it over HTTPS and set suitable security headers, such as a Content Security Policy, on the host.

## Future Improvements

- Add the history of the FIFA Women's World Cup
- Add freely licensed historical photographs, with credits
- Offer the site in more languages
- Test on physical phones and tablets, and in Safari and Firefox
- Add automated browser tests for the main interactions

## Author

Dhia Eddine Saied - Full Stack Developer and UI/UX Designer

* GitHub: [@dhiasaied](https://github.com/dhiasaied)
* LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia)
* TikTok: [@devdhia](https://www.tiktok.com/@devdhia)

## License

© Dhia Eddine Saied — All Rights Reserved.
