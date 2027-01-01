# Changelog

All notable changes to this project will be documented in this file.

## [0.1.6] - 2027-01-01

### Changed
- **Dependencies**: Updated `@dxtmisha/figma` (`>=0.1.7`), `@dxtmisha/functional` (`>=2.9.0`), and `@dxtmisha/functional-basic` (`>=2.7.0`).

## [0.1.5] - 2026-12-19

### Changed
- **Dependencies**: Updated `@dxtmisha/figma` (`>=0.1.6`), `@dxtmisha/functional` (`>=2.8.0`), and `@dxtmisha/functional-basic` (`>=2.6.0`).

## [0.1.4] - 2026-11-10

### Added
- **Multi-Storage Composable**: Added `useFigmaStorageMulti` for combined synchronization across Figma document storage and client storage with reactive flags (`inDocument`, `inLocal`) and fallback support.
- **Storybook Documentation**: Added full MDX documentation for `useFigmaStorageMulti` in English, Russian, and Vietnamese.
- **Unit Testing**: Added dedicated test suite for `useFigmaStorageMulti` covering loading fallback, dynamic flags, and value persistence.

### Fixed
- **Falsy Boundary Traps**: Guarded `useFigmaStorageMulti` against falsy boundary traps, ensuring valid `0` and `false` values are preserved instead of being cleared.
- **Type Stability in Selection**: Stabilized return type of `useFigmaUiSelected.isSelected(id)` to return strict `ComputedRef<boolean>` instead of `boolean | undefined`.
- **Memory & Listener Cleanup**: Added singleton lifecycle guard (`start`) to `useFigmaFrameStyles` to prevent listener accumulation on repeated invocations.

### Changed
- **Strict TypeScript**: Removed all `any` types in favor of `unknown` and generics; added explicit return types (`UseFigma...Return`) across all composables.
- **Unit Testing**: Expanded comprehensive unit test suites across all 7 composables to 46 passing tests with 100% pass rate.
- **Review Registry**: Registered all composables in `packages/figma-ref/ai-review.md`.

## [0.1.3] - 2026-09-07

### Changed
- **Dependencies**: Updated workspace package dependencies to explicit `>=` semver ranges.
- **AI Types**: Reorganized type definitions to use `ai-types-list/` directory structure.

## [0.1.2] - 2026-08-30

### Added
- **Documentation**: Migrated package documentation to `src/storybook/` with comprehensive guides across English, Russian, and Vietnamese.
- **LLM Configuration (`llms.txt`)**: Added `llms.txt` summarizing Figma composables and state synchronization architecture.
- **Exports & Distribution**: Added `ai-screenshot` to package `files` and configured explicit export mappings for `./ai-types.md`, `./ai-description.md`, `./ai-resources/*`, and `./ai-screenshot/*` in `package.json`.

### Changed
- **Build Configuration**: Migrated `vite.config.ts` to use `viteBasicFunction()` from `@dxtmisha/configuration`.

## [0.1.1] - 2026-05-13

### Fixed
- **Types Export**: Corrected TypeScript declaration entry point in `package.json` to `dist/src/library.d.ts`.

## [0.1.0] - 2026-05-10

### Added
- **Figma Composables**: Implemented a comprehensive suite of Vue composables for Figma plugin development:
  - `useFigmaFrameSelection` — reactive management of Figma frame selection.
  - `useFigmaFrameStyles` — synchronization of Figma styles within the UI.
  - `useFigmaStorage` & `useFigmaClientStorage` — reactive storage interfaces for Figma data.
  - `useFigmaUiFrames` & `useFigmaUiSelected` — management of UI frames and selection states.
- **Recursive AI Prompt Generator**: Implemented a recursive AI prompt generator to streamline design-to-code workflows.
- **Figma Styles Synchronization**: Added support for direct synchronization of Figma styles.
- **Zip Export**: Integrated Zip archiving for exporting assets and styles.
- **Translate Settings**: Added functionality for managing translation settings within Figma.
- **Unit Testing**: Added a robust testing suite for all composables using Vitest.
- **AI-Assisted Documentation**: Integrated AI-assisted documentation metadata across the package.

### Changed / Improved
- **Checkbox Design Refactor**: Refactored Checkbox design integration for better consistency.
- **Selection Logic**: Consolidated and standardized frame selection logic across all composables.
- **Reactivity Optimization**: Improved the reactivity and performance of storage and selection hooks.
- **Internal Architecture**: Refined the structure of composables to be more modular and reusable.

### Fixed
- **Reactivity Issues**: Fixed minor bugs related to state synchronization and reactivity in storage hooks.
- **Type Safety**: Improved TypeScript type definitions for all exported composables and utility functions.
- **Event Propagation**: Fixed issues with event handling in selection hooks.
