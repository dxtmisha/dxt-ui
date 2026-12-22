### Development Standards (`@dxtmisha/demo`)

Guidelines for organizing and registering API response emulators in `@dxtmisha/demo`.

---

#### 1. API Response Emulators (`ApiResponseEmulator`)

- **Nested Folder Structure**: Organize emulators in `src/media/emulators/` grouped by API namespace and domain subfolder (for CMS endpoints, mirror `packages/cms-api/src/functions/api` under `src/media/emulators/cms/`):
  - `src/media/emulators/emulators.ts` — root master registry aggregating all domain groups.
  - `src/media/emulators/cms/cmsEmulators.ts` — CMS aggregator combining `auth`, `createdOrigin`, `permission`, and `role`.
  - `src/media/emulators/cms/fixtures/cmsEmulatorFixtures.ts` — shared deterministic fixtures, pagination helpers, and response envelope factories.
  - `src/media/emulators/cms/<domain>/<apiFunctionName>Emulator.ts` — one file per endpoint handler, aggregated in `<domain>/<domain>Emulators.ts`.
- **Master Registry (`src/media/emulators/emulators.ts`)**: Do **NOT** register emulators inside demo pages (`src/pages/**`) or Vue components. Export each emulator definition (typed as `ApiResponseEmulatorItem` or `ApiResponseEmulatorList` from `@dxtmisha/functional-basic`), aggregate it into its domain `*Emulators.ts`, and include the group in `emulatorsList`.
- **Single Initialization Point**: `registerEmulators()` (which calls `ApiResponseEmulator.add(emulatorsList)` and `ApiResponseEmulator.registerWindow()`) is invoked once in `src/main.ts`. Never call `ApiResponseEmulator.add(...)` or `ApiResponseEmulator.registerWindow()` elsewhere in the app.
- **No Backend Package Imports**: Never import `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro` inside `packages/demo`. Reuse frontend types from `packages/cms/src/types/` and define request/response helper interfaces locally in `fixtures/`.
- **Scenario & Payload Rules**: Follow `@dxtmisha/functional-basic:api-mock-responses-for-testing-and-demos.md` for deterministic fixtures (no `Math.random()`, `Date.now()`, or `new Date()`), realistic response shapes, error payloads (`success: false`, `status: 'error'`), and browser switching via `window.__apiResponseEmulator`.
