# Changelog

All notable changes to this project will be documented in this file.

## [0.3.0] - 2027-01-01

### Added
- **`DxtTestShowcaseItem`** component and its types.

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.9.0`), `@dxtmisha/functional-basic` (`>=2.7.0`), `@dxtmisha/styles` (`>=1.3.0`), and `@dxtmisha/wiki` (`>=1.8.0`).

## [0.2.2] - 2026-12-19

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.8.0`), `@dxtmisha/functional-basic` (`>=2.6.0`), `@dxtmisha/styles` (`>=1.2.0`), and `@dxtmisha/wiki` (`>=1.7.0`).

## [0.2.1] - 2026-12-08

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.1`), `@dxtmisha/functional-basic` (`>=2.5.0`), and `@dxtmisha/wiki` (`>=1.6.1`).

## [0.2.0] - 2026-12-07

### Added
- **`useWikiPropsHide`**: Added `isHiddenComponent` and `addHiddenComponent` methods to track and query hidden AI wiki components (`src/composables/useWikiPropsHide.ts`).

### Changed
- **AI Wiki Layout & Visibility (`DxtTestWiki*`)**: Registered `ai.hide` components via `addHiddenComponent`, guarded the property list block with `list.length > 0`, and updated `.dxt-test-wiki__props` layout with `dxt.flexStretchY` (`DxtTestWiki.vue`); filtered hidden components in `DxtTestWikiAnchor.vue`; changed `.dxt-test-wiki-demo--compact` width to `max-content` (`DxtTestWikiDemo.vue`); and refined hidden property display in `DxtTestWikiPropItem.vue`.
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.0`), `@dxtmisha/functional-basic` (`>=2.4.0`), and `@dxtmisha/wiki` (`>=1.6.0`).

## [0.1.12] - 2026-12-03

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.6.0`), `@dxtmisha/functional-basic` (`>=2.3.0`), and `@dxtmisha/wiki` (`>=1.5.0`).

## [0.1.11] - 2026-12-01

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.5.0`), `@dxtmisha/functional-basic` (`>=2.2.1`), `@dxtmisha/wiki` (`>=1.4.0`), and `vue` (`>=3.5.46`).

## [0.1.10] - 2026-11-30

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.4.0`), `@dxtmisha/functional-basic` (`>=2.2.0`), `@dxtmisha/styles` (`>=1.1.0`), `@dxtmisha/wiki` (`>=1.3.0`), and `vue` (`>=3.5.45`) in `package.json`.

## [0.1.9] - 2026-11-09

### Changed
- **`DxtTestWiki`**: Connected `useWikiPropsHide()` to control the rendering of components marked with `ai.hide` (`getAiHide()`) and filtered hidden properties (`isHide()`) out of the rendered property list when hiding is active so hidden items are completely omitted from the DOM.
- **`DxtTestWikiPropItem`**: Removed the `.dxt-test-wiki-prop-item--hide` (`opacity: .32`) visual dimming style in favor of strict conditional rendering (`v-if="show"`).
- **Library Exports**: Reordered exports in `library.ts` to export composables and types before components.
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.1.0`), `@dxtmisha/functional-basic` (`>=2.1.4`), `@dxtmisha/styles` (`>=1.0.14`), `@dxtmisha/wiki` (`>=1.2.0`), and `vue` (`>=3.5.44`) dependency version constraints in `package.json`.

## [0.1.8] - 2026-09-07

### Changed
- **Dependencies**: Updated workspace package dependencies to explicit `>=` semver ranges (`@dxtmisha/functional`, `@dxtmisha/functional-basic`, `@dxtmisha/styles`, `@dxtmisha/wiki`, `vue`).

## [0.1.7] - 2026-08-05

### Changed
- **Dependencies & Metadata**: Updated `package.json` with workspace dependencies (`@dxtmisha/functional`, `@dxtmisha/functional-basic`, `@dxtmisha/styles`, `@dxtmisha/wiki`, `vue`), updated package description and keywords, and generated AI documentation (`ai-memory.md`).
- **Documentation**: Overhauled `README.md` with structured testing container highlights, visual regression overview, and interactive documentation usage.
