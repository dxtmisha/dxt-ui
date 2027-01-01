# Changelog

All notable changes to this project will be documented in this file.

## [0.2.0] - 2027-01-01

### Added
- `initPluginBasic` bootstraps server storages and isolates each request with an H3 middleware.
- `uiCreateApp` accepts `plugins` and an `init` callback.

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.9.0`) and `@dxtmisha/functional-basic` (`>=2.7.0`).

## [0.1.28] - 2026-12-19

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.8.0`) and `@dxtmisha/functional-basic` (`>=2.6.0`).

## [0.1.27] - 2026-12-08

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.1`) and `@dxtmisha/functional-basic` (`>=2.5.0`).

## [0.1.26] - 2026-12-07

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.0`) and `@dxtmisha/functional-basic` (`>=2.4.0`).

## [0.1.25] - 2026-12-03

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.6.0`) and `@dxtmisha/functional-basic` (`>=2.3.0`).

## [0.1.24] - 2026-12-01

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.5.0`), `@dxtmisha/functional-basic` (`>=2.2.1`), `vue` (`>=3.5.46`), and `vue-router` (`>=5.6.0`).

## [0.1.23] - 2026-11-30

### Fixed
- **`uiIdClient` & `uiIdServer`**: Called `resetGetElementId()` before `initGetElementId()` in `src/functions/uiIdClient.ts` and `src/functions/uiIdServer.ts` to ensure deterministic element ID generator re-initialization.

### Changed
- **Documentation & Types**: Updated client entry import paths in `README.md` and setup MDX guides (`setup.en.mdx`, `setup.ru.mdx`, `setup.vi.mdx`) to `@dxtmisha/nitro-basic/client`, and updated AI type declarations (`ai-types-list/functions/uiCookieStorage.d.ts`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.4.0`), `@dxtmisha/functional-basic` (`>=2.2.0`), `nitro` (`>=3.0.261103-rc`), `vue` (`>=3.5.45`), and `vue-router` (`>=5.5.1`).

## [0.1.22] - 2026-11-09

### Added
- **`setResponseCookie`**: Added exported helper method to append or replace a cookie in response `Headers` instances, updating existing cookies in-place without duplicate headers.

### Fixed
- **`uiCookieStorage`**: Fixed an issue where setting multiple cookies sequentially in SSR response headers would overwrite previous cookies due to `headers.set('Set-Cookie')`. Now correctly appends multiple cookies and preserves existing headers.

### Changed
- **Tests**: Expanded unit test suite in `uiCookieStorage.test.ts` to 24 tests covering multiple cookies, in-place updates, cookie deletions (`Max-Age=-1`), key prefix isolation, special/encoded characters, and runtime header fallbacks.

## [0.1.21] - 2026-11-08

### Changed
- **`useHeaders`**: Replaced function overloads with a single generic conditional signature `useHeaders<T extends string | undefined = undefined>(name?: T): (T extends string ? string : Headers) | undefined` and refined empty/undefined header name handling.
- **`getContextValue`**: Changed default generic parameter from `any` to `unknown` (`getContextValue<T = unknown>(key: string): T | undefined`) for stricter type safety.
- **`initServerStorage` & `uiServerStorage`**: Replaced `Record<string, any>` with `Record<string, unknown>` and refined the explicit return type of `initServerStorage` to `{ storage: { storage: Record<string, unknown> } }`.
- **`uiCreateApp`**: Constrained the root component generic parameter to `A extends Component = Component` and added an explicit return type `{ app: App<Element>; router: Router | undefined; options: NitroAppOptions }`.
- **`initPluginBasic`**: Simplified generic signature to `initPluginBasic<N = NitroApp>(_?: N, config: NitroAppBasicConfig = {}): void`, making the Nitro application instance parameter optional.
- **`initClientRouter` & `initServerRouter`**: Updated the `router?: Router` parameter to be optional.
- **`initContext`**: Added `/* #__PURE__ */` annotation to `appContext` creation for better tree-shaking.
- **Type Safety & JSDoc**: Added explicit return types and bilingual `@returns` JSDoc tags across `getRequestOrigin`, `getRequestUrl`, `initApi`, `initCookieStorage`, `initHeaders`, `initPluginApiCache`, `initScriptsJson`, `initSsrApp`, `uiCreateClientApp`, `uiCreateServerApp`, and `uiCreateSsrRouter`.
- **Tests & Documentation**: Expanded unit test coverage across all composables and SSR functions, updated Storybook MDX documentation (`en`, `ru`, `vi`), and synchronized AI type declarations.
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.0.3`) and `@dxtmisha/functional-basic` (`>=2.1.4`) dependency version ranges.

### Fixed
- **`uiCreateServerApp`**: Switched `String.prototype.replace` replacements for SSR HTML placeholders (`<!--ssr-lang-->`, `<!--ssr-title-->`, `<!--ssr-meta-->`, `<!--ssr-scriptsJson-->`, `<!--ssr-outlet-->`, `<!--ssr-teleports-->`) to callback functions (`() => value`) to prevent unintended `$` replacement pattern evaluation in rendered HTML and hydration scripts.

## [0.1.20] - 2026-11-03

### Changed
- **Dependencies**: Updated `@dxtmisha/functional`, `@dxtmisha/functional-basic`, `nitro`, `vue`, and `vue-router` dependency version ranges.

## [0.1.19] - 2026-09-07

### Changed
- **Dependencies**: Updated workspace package dependencies to explicit `>=` semver ranges.
- **Repository Maintenance**: Updated `.gitignore` to ignore AI type list build caches.

## [0.1.18] - 2026-08-30

### Added
- **LLM Configuration (`llms.txt`)**: Added `llms.txt` summarizing SSR bootstrapping architecture, client/server entrypoints, and AI resource discovery.
- **Exports & Distribution**: Added `ai-screenshot` to package `files` and configured explicit export mappings for `./ai-types.md`, `./ai-description.md`, `./ai-resources/*`, and `./ai-screenshot/*` in `package.json`.
- **Documentation**: Migrated package documentation to `src/storybook/` with comprehensive guides across English, Russian, and Vietnamese.

### Changed
- **Build Configuration**: Migrated `vite.config.ts` to `viteBasicFunction({ entry: ['src/library.ts', 'src/library-client.ts', 'src/library-plugin.ts'] })` and cleaned up config merging.

## [0.1.17] - 2026-08-05

### Changed
- **AI Documentation & Plugin**: Refactored `initPluginBasic` context handling, added MCP resource definitions (`ai-mcp.json`), updated `ai-memory.md`, and cleaned up documentation structure.

## [0.1.16] - 2026-08-05

### Changed
- **NitroAppBasicConfig & NitroAppOptions**: Added `api` configuration (cache storage key prefix and cache cleanup threshold) and router options interfaces to `nitroAppTypes`.
- **AI Documentation**: Modularized package documentation and added `ai-mcp.json` resource declarations.

## [0.1.15] - 2026-08-05

### Changed
- **Documentation**: Modularized AI documentation into `ai-prompts/` directory (`app-bootstrap.md`, `request-context.md`) and updated package exports.

## [0.1.14] - 2026-07-31

### Added
- **`appRouter.base` Option**: Added optional `base?: string` property to `NitroAppOptions.appRouter` interface to support base path configuration for routing.

### Changed / Improved
- **`uiCreateSsrRouter`**: Updated `uiCreateSsrRouter` to accept an optional `base` parameter and forward it to `createWebHistory(base)` and `createMemoryHistory(base)`.
- **`uiCreateApp`**: Updated `uiCreateApp` initialization logic to pass `options.appRouter.base` to `uiCreateSsrRouter`.

## [0.1.13] - 2026-07-15

### Added
- **`client` Entry Point**: Added a dedicated client-side entry point (`src/library-client.ts`) exporting client-focused utilities (`uiBootstrapClient`, `uiCreateApp`, `uiCreateClientApp`) and types (`nitroAppTypes`).
- **Exports**: Exposed the `./client` path in `package.json` pointing to the client-specific build.

### Changed / Improved
- **Vite Configuration**: Updated `vite.config.ts` to include `src/library-client.ts` as a library build entry point.

## [0.1.12] - 2026-07-14

### Changed / Improved
- **`uiId`**: Split the unified `uiId` element ID generator into two separate, environment-specific functions in separate files:
  - **`uiIdClient`** (in `uiIdClient.ts`): Client-side unique ID generator using an incremental counter starting from `10000`.
  - **`uiIdServer`** (in `uiIdServer.ts`): Server-side unique ID generator using request context values.
- **`uiBootstrapClient`**: Updated to use `uiIdClient`.
- **`uiBootstrapServer`**: Updated to use `uiIdServer`.
- **Exports**: Exposed `uiIdClient` and `uiIdServer` functions and removed `uiId` at the package level (`src/library.ts`).

## [0.1.11] - 2026-07-14

### Added
- **`appContext`**: Added request-isolated application context using `unctx` (`createContext`) with native `AsyncLocalStorage` support (via `node:async_hooks`) for Vue 3 SSR environments, ensuring the context is successfully preserved across asynchronous (`await`) boundaries during rendering.
- **`getContextValue`**: Added utility function `getContextValue` to safely retrieve request-specific values (such as `headers`, `storage`, `cookie`, or `id`) from the active `appContext`.
- **Dependencies**: Added `unctx` dependency in `package.json`.

### Changed / Improved
- **`uiCreateServerApp`**: Integrated `appContext.call(...)` wrapper around the server-side initialization, router setup, action execution, and SSR rendering lifecycle, propagating context values for `headers`, `storage`, `cookie`, and `id`.
- **`initHeaders`**: Updated to return the initialized `headers` object.
- **`initServerStorage`**: Updated to return the initialized `storage` object.
- **`initCookieStorage`**: Updated to return the initialized `cookie` string.
- **`useHeaders`**: Added fallback to retrieve headers via `getContextValue('headers')` when Vue inject/provide context is unavailable.
- **`uiCookieStorage`**: Added fallback to retrieve cookie via `getContextValue('cookie')` when Vue inject/provide context is unavailable.
- **`uiServerStorage`**: Added fallback to retrieve server storage via `getContextValue('storage')` when Vue inject/provide context is unavailable.
- **`uiId`**: Updated to support generating elements' identifiers prefixing with `ui-` during active context requests (with an `id` > 0) to avoid warnings when `useId` is called outside component setup scope.
- **Exports**: Exposed `getContextValue` and `initContext` functions at package level (`src/library.ts`).

## [0.1.6] - 2026-06-16

### Added
- **`getRequestHref`**: Introduced `getRequestHref` utility function to extract the full URL (href) from the request object during Nitro SSR.

### Changed / Improved
- **`initApi`**: Updated `initApi` to set the request URL in the request-isolated `UrlItem` singleton.

## [0.1.5] - 2026-05-22

### Added
- **Teleport SSR Selector**: Introduced a new `teleportBody` parameter in `NitroAppOptions` to specify the custom target selector for teleporting elements during server-side rendering (SSR).
- **Application Context Teleports**: Integrated Vue application context provisioning inside `uiCreateApp` to inject `__ui-teleport-ssr-body__` with the specified selector (defaulting to `'#teleports'`), ensuring reliable element teleportation.

## [0.1.0] - 2026-05-01

### Added
- **Initial Release**: Core functionality for bootstrapping Nitro Server-Side Rendering (SSR) applications with Vue 3.
- **Bootstrapping**: Added `uiCreateApp`, `uiBootstrapClient`, and `uiBootstrapServer` for unified entry point initialization.
- **Routing**: Added `uiCreateSsrRouter` for automatic History mode toggling (Web vs Memory) between client and server.
- **Storage**: Added `uiCookieStorage` and `uiServerStorage` to synchronize cookies and requests easily.
- **API Helpers**: Added integration tools like `initApi`, `initHeaders`, and `getRequestUrl` to seamlessly configure API headers and hostnames for absolute fetching during SSR requests.
- **Exports**: `library`, `plugin`, and configuration tools.

