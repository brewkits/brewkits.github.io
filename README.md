<div align="center">

# brewkits.dev

**Official documentation portal for BrewKits open-source libraries and the LAM film camera web experience.**

[![Website](https://img.shields.io/badge/Live_Site-brewkits.dev-111827?style=flat-square)](https://brewkits.dev)
[![Library Catalog](https://img.shields.io/badge/Catalog-brewkits.dev%2Flibraries-4F46E5?style=flat-square)](https://brewkits.dev/libraries)
[![LAM Web](https://img.shields.io/badge/LAM_Film_Camera-brewkits.dev%2Flam-D97706?style=flat-square)](https://brewkits.dev/lam/)
[![Docusaurus](https://img.shields.io/badge/Docusaurus-3.9-059669?style=flat-square&logo=docusaurus&logoColor=white)](https://docusaurus.io)

[Live Website](https://brewkits.dev) &nbsp;·&nbsp; [Library Catalog](https://brewkits.dev/libraries) &nbsp;·&nbsp; [LAM Film Camera](https://brewkits.dev/lam/) &nbsp;·&nbsp; [GitHub Organization](https://github.com/brewkits)

</div>

---

## Repository Scope

This repository serves two production surfaces under [`https://brewkits.dev`](https://brewkits.dev):

1. **BrewKits Engineering Portal (`/`, `/libraries`, `/docs`, `/blog`)** — Built with Docusaurus 3 and TypeScript. Hosts technical guides, publishing playbooks, security policies, and the canonical open-source library catalog generated from [`src/data/libraries.ts`](src/data/libraries.ts).
2. **LAM Film Camera Web Experience (`static/lam/` → `/lam/`)** — Static multilingual product site (28-locale pricing & UI strings, prerendered `ja`/`ko`/`zh-tw` entry points), interactive WebGL 33³ LUT + True Skin v2 film simulator, camera manual, and release manifest (`version.json`).

---

## Indexed Open-Source Libraries

Every library entry in [`src/data/libraries.ts`](src/data/libraries.ts) generates a dedicated route at `/libraries/<slug>` via [`plugins/libraries-routes.ts`](plugins/libraries-routes.ts):

| Library | Ecosystem | Registry | Source |
| :--- | :--- | :--- | :--- |
| **kmpworkmanager** | Kotlin Multiplatform | [Maven Central](https://central.sonatype.com/artifact/dev.brewkits/kmpworkmanager) | [brewkits/kmpworkmanager](https://github.com/brewkits/kmpworkmanager) |
| **Grant** | Kotlin Multiplatform | [Maven Central](https://central.sonatype.com/artifact/dev.brewkits/grant-core) | [brewkits/Grant](https://github.com/brewkits/Grant) |
| **KRelay** | Kotlin Multiplatform | [Maven Central](https://central.sonatype.com/artifact/dev.brewkits/krelay) | [brewkits/KRelay](https://github.com/brewkits/KRelay) |
| **hyper_render** | Flutter | [pub.dev](https://pub.dev/packages/hyper_render) | [brewkits/hyper_render](https://github.com/brewkits/hyper_render) |
| **native_workmanager** | Flutter | [pub.dev](https://pub.dev/packages/native_workmanager) | [brewkits/native_workmanager](https://github.com/brewkits/native_workmanager) |
| **flutter_debounce_throttle** | Flutter | [pub.dev](https://pub.dev/packages/flutter_debounce_throttle) | [brewkits/flutter_debounce_throttle](https://github.com/brewkits/flutter_debounce_throttle) |
| **dart_debounce_throttle** | Pure Dart | [pub.dev](https://pub.dev/packages/dart_debounce_throttle) | [brewkits/flutter_debounce_throttle](https://github.com/brewkits/flutter_debounce_throttle/tree/main/packages/dart_debounce_throttle) |

---

## Directory Layout

```text
.
├── docs/                       # Engineering & publishing guides (KMP & Flutter)
├── blog/                       # Technical articles & release notes
├── plugins/libraries-routes.ts # Dynamic static route generator for /libraries/<slug>
├── src/
│   ├── components/             # LibraryGrid, LibraryPage, UI components
│   ├── data/libraries.ts       # Single source of truth for open-source library metadata
│   └── pages/                  # Home, /libraries, /about, /security, /contributing
├── static/
│   └── lam/                    # LAM Film Camera product site, WebGL simulator & version.json
└── docusaurus.config.ts        # Site configuration (strict onBrokenLinks: 'throw')
```

---

## Local Development & Verification

Requirements: **Node.js 20+** and **Yarn 1** (the lockfile is `yarn.lock`, the same one CI installs from).

```bash
# Install dependencies
yarn install --frozen-lockfile

# Start local development server
yarn start

# Type-check TypeScript sources
yarn typecheck

# Check prep/registry.json against the /prep pages
yarn check:prep

# Production build (enforces strict broken-link checking across all routes)
yarn build
```

---

## Contact & Security

- **General Inquiries:** [datacenter111@gmail.com](mailto:datacenter111@gmail.com)
- **Vulnerability Disclosure:** [brewkits.dev/security](https://brewkits.dev/security)

<div align="center">
  <sub>&copy; 2026 BrewKits. Documentation and website source maintained by BrewKits Engineering.</sub>
</div>
