# Changelog

All notable changes to this project will be documented in this file.

## [2.7.0] - 2027-01-01

### Added
- **`Registry` & `RegistryInstance`**: Registry with groups, priorities, change callbacks and execution by ID or group.
- **`GlobalServer`**: Server-side variant of `Global`.
- **Geo metadata**: `Geo.getRegion()`, `getHemisphere()`, `isSouthernHemisphere()`, `getClimate()`, `getSeason()` and `getTimeOfDay()`.
- **List formatting** in `GeoIntl`, new numeric helpers in `GeoUnit` (`toNumber()`, `*Number()`, `unit()`, `getTargetUnit()`, `setMaxItems()`).
- **Functions**: `getSelectedByList` and `replaceCurrencySymbol`.
- **Skills**: Guided testing skill for testers who do not code.

### Changed
- `GeoUnit` uses `Geo.getByCode` instead of the deprecated `Geo.find`.
- Updated `Datetime`, `Global`, `isNull`, `toNumberByMax`, `writeClipboardData` and `ai-resources/`.
- **Dependencies**: Updated `@dxtmisha/media` (`>=1.3.0`).

### Fixed
- Fixed `Global.get` generic overloads.

## [2.6.0] - 2026-12-19

### Added
- **`canFormatNumber`**: Added and exported `canFormatNumber` (`src/functions/canFormatNumber.ts`) along with trilingual (`en`, `ru`, `vi`) Storybook MDX documentation.

### Changed
- **API & Translation Improvements**: Updated `ApiResponseEmulator`, `TranslateInstance`, and `apiTypes.ts`; reorganized and updated `ai-resources/` skills and `llms.txt`.
- **Types**: Regenerated `src/library.ts`, build artifacts, and AI type definitions (`ai-types-list/`).

## [2.5.0] - 2026-12-08

### Added
- **DOM, File & Number Utilities**: Added and exported `createFileList`, `isFile`, `isFileList`, `isRadioNodeList`, `setElementValue`, and `toNumberNonNegative` (`src/functions/`) along with unit tests (`src/functions/__tests__/`) and trilingual (`en`, `ru`, `vi`) Storybook MDX documentation (`src/storybook/functions/`).

### Changed
- **Types**: Regenerated `src/library.ts`, build artifacts, and AI type definitions (`ai-types-list/`).

## [2.4.0] - 2026-12-07

### Added
- **`isEmpty`**: Added and exported `isEmpty` (`src/functions/isEmpty.ts`) utility function along with unit tests (`src/functions/__tests__/isEmpty.test.ts`) and trilingual (`en`, `ru`, `vi`) Storybook MDX documentation (`src/storybook/functions/isEmpty/`).

### Changed
- **Types**: Regenerated `src/library.ts`, build artifacts, and AI type definitions (`ai-types-list/`).

## [2.3.0] - 2026-12-03

### Added
- **Utility Functions**:
  - Added and exported `getObjectWithoutKeys` (`src/functions/getObjectWithoutKeys.ts`) to return a shallow object excluding specified keys in both `camelCase` and `kebab-case` while filtering prototype pollution keys.
  - Added and exported `roundDecimal` (`src/functions/roundDecimal.ts`) to round floating-point numbers to the maximum decimal precision of reference operands and eliminate IEEE-754 drift.
  - Added and exported `toNumberOrUndefined` (`src/functions/toNumberOrUndefined.ts`) to parse finite numeric inputs while distinguishing numeric `0` from empty or non-numeric values (`undefined`).
- **Tests & Documentation**: Added unit test suites and trilingual (`en`, `ru`, `vi`) Storybook MDX documentation for `getObjectWithoutKeys`, `roundDecimal`, and `toNumberOrUndefined`.

### Changed
- **Types**: Regenerated `src/library.ts`, build artifacts, and AI type definitions (`ai-types-list/`).

## [2.2.1] - 2026-11-30

### Changed
- **`ApiResponseEmulator`**: Defaulted `emulator.request` to `'*any'` inside `addItem()` when omitted so registered emulators match requests with any parameters automatically unless an explicit `request` filter is provided.
- **Documentation & Types**: Added prepared scenario design guidelines (full state coverage, list cardinality matrix, request-aware search/filter/mutation handling, realistic deterministic fixtures, and naming conventions) to `ai-resources/api-response-emulator.md`, and regenerated build artifacts and AI type definitions (`ai-types-list/`).

## [2.2.0] - 2026-11-30

### Added
- **`ApiResponseEmulator` & `ApiResponse.remove()`**: Added `ApiResponseEmulator` (`src/classes/ApiResponseEmulator.ts`) for global API response emulation across runtime environments — including discovery (`getInfo()`, `getInfoList()`, optional `description`), batch and single response management (`addResponse()`, `addResponses()`, `setResponses()`, `resetActive()`), `window.__apiResponseEmulator` registration (`registerWindow()`, `API_RESPONSE_EMULATOR_WINDOW_KEY`, `ApiResponseEmulatorInfo`, `ApiResponseEmulatorActiveMap`, `ApiResponseEmulatorWindow`), AI testing guidelines (`ai-resources/api-response-emulator.md`), and `ApiResponse.remove()` for removing cached dev-mode responses.
- **Error Center Throw & Error Classes**: Added `ErrorCenterError`, `ErrorCenterThrow`, `ErrorCenterThrowInstance`, and static `ErrorCenter.assign()` for structured error throwing, handling, and cause merging, along with unit tests and trilingual Storybook MDX documentation.
- **Utility Functions**: Added and exported `isArrow`, `isAutofillElement`, `isAutofillEvent`, `isEventStopped`, `isFilledOrNumber`, `isPositiveInteger`, `isRtl`, `setElementItemDataset`, `toLimit`, `toOffset`, and `toOptionalText` with full unit test suites.
- **Stopped Events Registry**: Added `eventStoppedList` (`src/media/eventStoppedList.ts`) used by `eventStopPropagation` and `isEventStopped`.
- **`GeoFlag` & `GeoPhone`**: Added Kosovo (`XK`) flag mapping in `GeoFlag`, partial phone number formatting (`isPartial`) and alternative subcode mask aggregation in `GeoPhone`.

### Changed
- **`ApiResponse` & `ApiResponseItem`**: Decoupled `ApiResponse` from direct `ApiResponseEmulator` lookups (delegating registration to `Api.getResponse().add()`/`remove()`), refined `ApiResponseItem.lag` to `boolean | number` so `ApiResponse.fetch()` supports deterministic fixed millisecond delays in addition to random delays, and updated unit tests and trilingual Storybook MDX documentation.
- **`ApiResponseEmulator`**: Always enables `devMode` on `Api.getResponse()` when registering emulators, returns `boolean` with `ErrorCenter` diagnostics (`api-response-emulator` group) for missing emulator IDs or response codes, and shallow-clones `responses` so dynamic updates take effect immediately.
- **`ErrorCenterInstance`**: Made `assign()` public with generic data typing and filtered out `undefined` cause properties via `getObjectNoUndefined` during priority-based cause merging.
- **`eventStopPropagation`**: Marked stopped DOM events in `eventStoppedList` for downstream inspection via `isEventStopped`.
- **`GeoFlag`**: Accepted `readonly string[]` code lists and resolved national country/language names via `GeoIntl.getInstance()`.
- **Types & Metadata**: Regenerated `src/library.ts`, `dist/`, and AI type definitions (`ai-types-list/`), and refreshed `package.json` description/keywords.
- **Dependencies**: Updated `@dxtmisha/media` dependency to `>=1.2.0`.

## [2.1.4] - 2026-11-08

### Changed
- **Dependencies**:
  - Updated `@dxtmisha/media` dependency to `>=1.1.2`.

## [2.1.3] - 2026-11-08

### Added
- **`toNumber` & `ToNumberReturn<T>`**:
  - Added exported `ToNumberReturn<T>` conditional return type and `bigint` pass-through support in `toNumber<T = number>(value?: T): ToNumberReturn<T>`, preserving `bigint` values as-is while resolving all other input types to `number`.
- **Tests & Documentation**:
  - Completed full code review and verification across all utility functions and classes in `temp.md`.
  - Expanded unit test suites across `GeoTimezone`, `Meta`, `ScrollbarWidth`, `getMouseClient`, `getObjectByKeys`, `getObjectNoUndefined`, `getObjectNull`, `getObjectOrNone`, `getRandomItem`, `getRandomText`, `getStepPercent`, `getStepValue`, `goScroll`, `goScrollSmooth`, `goScrollTo`, `handleShare`, `hasKeys`, `initScrollbarOffset`, `intersectKey`, `isDifferent`, `isElementVisible`, `isNull`, `isShare`, `strFill`, `toNumber`, and `toString`.

### Changed
- **Dependencies**:
  - Updated `@dxtmisha/media` dependency to `>=1.1.1`.
- **Class Structure, Immutability & Generics**:
  - Standardized method ordering (`get` -> `set` -> `is` -> `has` -> `get...` -> `set...`) across `ApiHeaders`, `Cookie`, `ErrorCenter`, `ErrorCenterInstance`, `Loading`, `LoadingInstance`, and `ServerStorage`.
  - Added default generic parameter `<T = unknown>` to `ApiCache.get()`, `ApiCache.set()`, and `ApiCache.getByFetch()`.
  - Marked internal sub-instances (`og` and `twitter` in `Meta`; `options`, `item`, `matcher`, and `data` in `SearchList`) as `protected readonly`.
- **Type Guards, Return Types & Parameter Ergonomics**:
  - `getObjectOrNone`: refined `ObjectOrNoneReturn<T>` conditional type to return `Record<string, unknown>` for arrays, readonly tuples, functions, abstract constructors, and primitives while preserving non-array object types (`T & Record<string, unknown>`).
  - `intersectKey`: widened `data` and `comparison` parameters to accept `readonly unknown[]` in addition to records, with conditional return type inference (`Partial<Record<number, T[number]>>` for array inputs).
  - `isDifferent`: widened `value` and `old` parameters to accept `readonly T[]` and switched property access to `Reflect.get()` for safe index/key comparison.
  - `isNull`: refined generic signature `isNull<T = Undefined>(value?: T): value is Extract<T | undefined, Undefined>` to support zero-argument calls and exact type narrowing.
  - `isArray`, `isObject`, `toString`, `getObjectNull`, `getRandomItem`: made input parameters optional (`value?: ...`) or nullable (`| null`) to align static types with runtime nullish handling.
  - `forEach`: eliminated internal `any` casts in collection iteration callbacks in favor of `D extends object ? ForEachItem<D> : T`.
  - `isFloat`: simplified implementation by delegating numeric and trimmed decimal string checks to `isNumber(value)` while excluding `bigint`.
  - `hasKeys`: replaced manual `typeof` checks with `isObject(object) || isFunction(object)` helpers.
  - `getStepPercent` / `getStepValue`: replaced manual `undefined`/`null` checks with `!isNull(max)` and descriptive variable naming (`difference`).
  - `goScrollSmooth` / `goScrollTo`: replaced abbreviated variable names (`rect`, `containerRect`, `targetRect`) with full descriptive names (`rectangle`, `containerRectangle`, `targetRectangle`) and refined bilingual JSDoc and trilingual Storybook MDX documentation (`.en.mdx`, `.ru.mdx`, `.vi.mdx`).

### Fixed
- **`isElementVisible`**:
  - Traversed `parentElement` ancestors in the computed-style fallback path to return `false` when any ancestor has `opacity: 0` in environments where native `checkVisibility` is unavailable.
- **`Meta`**:
  - Fixed `updateTitle()` to check `isFilled(this.suffix)` when `title` is empty, preventing whitespace-only suffixes from producing non-empty document titles.

### Security
- **Prototype Pollution Protection**:
  - Hardened `getObjectNoUndefined` and `intersectKey` with `!isPrototypeKey()` guards to block `__proto__`, `constructor`, and `prototype` keys when filtering or intersecting objects.

## [2.1.2] - 2026-11-07

### Added
- **`GeoPhone` Enhancements**:
  - Added `GeoPhone.getByPhoneFull()` static method and `GeoPhoneMapInfoFull` interface to return extended phone information including cleaned digit string (`full`) and formatted mask string (`format`).
  - Added `GeoPhone.cleanPhone()` static method to strip all non-digit characters from phone strings.
  - Added support for `'06'` internal dialing prefix (`?` placeholder symbol) in `GeoPhone.getWithinSymbol()` and `REGEXP_MASK_PLACEHOLDER` (`/[*=~$?]/g`).

### Changed
- **`GeoPhone` & `geoTypes`**:
  - Changed `GeoPhoneValue.within` type from `number` to optional `string` (`within?: string`) to preserve leading zeros in domestic prefixes (such as `'0'` and `'06'`).
  - Updated `GeoPhone.getWithinSymbol()` to default to `'*'` when `within` is not specified, and `GeoPhone.toWithin()` to replace placeholders according to the length of the `within` prefix.
  - Encapsulated `removeZero()` and `toMask()` as `protected static` helpers and added optional `isRemoveZero` flag (`boolean = false`) to `toMask()`.
  - Deduplicated country items in `GeoPhone.makeMap()` (`value.items`) and standardized class method ordering.
  - Expanded unit test suite (`GeoPhone.test.ts`) and synchronized trilingual Storybook MDX documentation (`.en.mdx`, `.ru.mdx`, `.vi.mdx`).

## [2.1.1] - 2026-11-06

### Added
- **Documentation & Storybook Stories**:
  - Added comprehensive trilingual Storybook MDX documentation across English, Russian, and Vietnamese (`.en.mdx`, `.ru.mdx`, `.vi.mdx`) for `TranslateInstance`.
  - Added Storybook documentation entries for `GeoIntl.hoursType()`, `setErrorCenter()`, `setMaxItems()`, and `CacheStatic`.
- **`GeoIntl` Enhancements**:
  - Added `GeoIntl.hoursType()` method using `Intl.DateTimeFormat.resolvedOptions().hour12` to determine locale 12/24-hour time conventions.
  - Added `setErrorCenter()` method to dynamically attach or update error reporting handler.
  - Added cache size limiting (default 32) with static `GeoIntl.setMaxItems()` configuration and automatic cache eviction to prevent memory leaks in SSR and client environments.
- **`GeoFlag` Country Codes**:
  - Added flag icon mappings for `DO` (Dominican Republic) and `IN` (India).
  - Synchronized ISO code mappings with `geo.json` (added `AX`, `BQ`, `BV`, `GP`, `HM`).

### Changed
- **Dependencies**:
  - Updated `@dxtmisha/media` dependency to `>=1.1.0`.
- **`ApiCache`**:
  - Optimized cache retrieval by prioritizing unexpired local cache items in `ApiCache.getItemOrListener` before checking listeners.
  - Protected active keys from premature eviction in `clearOld()`.
- **`ApiDataReturn`**:
  - Reset cached `dataMod` on `ApiDataReturn.init()` to ensure fresh transformations on state changes.
  - Normalized handling of falsy root primitives (`0`, `false`, `""`).
  - Added support for `+json` media types (e.g. `application/ld+json`, `application/problem+json`).
- **`Api` / `ApiResponse` / `ApiHydration` / `ApiPreparation`**:
  - Unified data extraction between `ApiHydration` and `ApiResponse` via `toData`.
  - Deferred mock response factory evaluation in `emulatorAsync` until requested.
  - Stripped lowercase `content-type` header on `FormData` in `ApiHeaders` to allow native boundary generation.
  - Added request preparation counter in `ApiPreparation` to track concurrent executions.
- **`Cache` & `CacheItem`**:
  - Deduplicated concurrent asynchronous computations and guarded against stale revisions in `CacheItem` and `Cache`.
- **`Cookie` & `CookieStorage`**:
  - Supported optional `CookieOptions` parameter in `Cookie.remove()`.
  - Preserved the first decoded cookie value in `CookieStorage` for deterministic multi-path cookie resolution.
- **`Datetime`**:
  - Delegated `Datetime.getHoursType()` to `GeoIntl.hoursType()`.
  - Supported Friday-first week calculation (`Fr` -> `5`) in `GeoFirstDay`, `GeoIntl`, and `Datetime`.
- **`Geo` / `GeoInstance` / `GeoTimezone`**:
  - Added `configuredOnly` parameter to `GeoTimezone.getFormat()`, `GeoInstance.getTimezoneFormat()`, and `Geo.getTimezoneFormat()` to allow retrieving strictly custom timezone formats, and applied it in `toDate()`.
- **`Geo Metadata & Internationalization`**:
  - Audited and standardized `geo.json` across all 246 countries and territories.
  - Standardized language codes to 2-letter ISO 639-1 with language fallback alternatives (`nb`/`nn`, `fil`, `in`, `iw`).
  - Moved unique-language countries to primary language block and updated `ZA` (South Africa) default language to English (`en`).
  - Added regional NANP phone masks for Canada and updated phone trunk prefixes and mask lengths.
- **`Global`**:
  - Refactored `Global` to use a private storage getter and safely copy own enumerable properties while skipping prototype pollution keys.
- **`Hash` & `UrlInstanceAbstract`**:
  - Preserved `history.state` during hash transitions in `HashInstance.update()`.
  - Removed `ServerStorage` entry on `Hash.reset()`.
  - Published updated state before notifying watchers in `UrlInstanceAbstract`.
- **`Meta` / `MetaManager` / `MetaStatic`**:
  - Synchronized document title updates and standardized reset lifecycles across meta handlers.
- **`SearchList` & Search Utilities**:
  - Escaped HTML special characters in `addTagHighlightMatch` search results to prevent XSS.
  - Hardened regex patterns in `escapeExp` and `getSearchExp` to keep hyphens compatible with Unicode patterns and avoid range errors.
  - Advanced astral code points (surrogate pairs) correctly in `getArrayHighlightMatch`.
- **Type Guards & Utility Functions**:
  - `isFunction`: refined type predicate to narrow `unknown`/`any` to `FunctionAnyType` while preserving callable and constructor union types.
  - `isObjectNotArray`: hardened type guard preserving known object types.
  - `executePromise`: refined generic signature to accept `PromiseLike<T> | T` with default `void`.
  - `executeFunction`: refined parameter inference and callback handling.
  - `encodeAttribute`: optimized regex checks and escaped additional special characters.
  - `getElementId`: escaped element IDs via `CSS.escape` in selector suffix for valid CSS selector generation.
  - `ensureMaxSize`: added error guarding around `resizeImageByMax`, safely falling back to original blob or base64 string on failure.
  - Widened input parameters to accept nullish (`null | undefined`) or `unknown` values across `toKebabCase`, `setElementItem`, `setElementItemAttribute`, `setElementItemProperty`, `getElementImage`, `getImageSrc`, `getLength`, `getColumn`, `isWindow`, and `toArray`.
  - Refined types and parameter ergonomics in `copyObjectLite`, `eventStopPropagation`, `getElementItem`, and `getLengthOfAllArray`.
- **`EventItem`**:
  - Guarded queued scroll `requestAnimationFrame` callbacks against restarted event listeners to prevent stale invocations.
- **`Formatters`**:
  - Updated `FormattersReturn` type to include `undefined` for array inputs when list is not provided.
- **`GeoUnit`**:
  - Improved target unit validation and text fallback labels for area and mass units.

### Fixed
- **`Icons`**:
  - Handled rejected and invalid icon loaders gracefully in `Icons.get()` via `ErrorCenter.on`, returning an empty string instead of throwing unhandled errors.
- **`BroadcastMessage`**:
  - Reported `postMessage` failure exceptions through `ErrorCenter.on` instead of unhandled runtime errors.
- **`ApiErrorStorage`**:
  - Cloned stateful `RegExp` instances (`expression.global` / `expression.sticky`) before URL testing to prevent erratic `test()` behavior caused by sticky/global `lastIndex`.
- **`Translate` / `TranslateFile` / `TranslateInstance`**:
  - Added retry mechanism for failed translation file loading in `TranslateFile`.
  - Fixed `once` callbacks lifecycle execution and cleanup in `StorageCallback` and `TranslateInstance`.
- **`UrlItem` / `Query`**:
  - Fixed URL history state preservation during push/replace state operations.
  - Routed recoverable URL parsing and query synchronization failures through `ErrorCenter.on`.

### Security
- **`getElementSafeScript`**:
  - Escaped HTML comments (`<!--`) to prevent script breakout and injection vulnerabilities when serializing data into HTML script tags.
- **`ErrorCenter` SSR Isolation**:
  - Isolated `ErrorCenter` instances per SSR request using `ServerStorage`, preventing cross-request error state leakage.
  - Protected `ErrorCenterHandler` subscribers by catching listener errors to avoid breaking execution chains.
- **Prototype Pollution Guards**:
  - Hardened `Global` property copying to strictly skip prototype keys (`__proto__`, `constructor`, `prototype`).

## [2.1.0] - 2026-11-04

### Added
- **Documentation & Storybook Stories**:
  - Added comprehensive trilingual Storybook MDX documentation across English, Russian, and Vietnamese (`.en.mdx`, `.ru.mdx`, `.vi.mdx`) for `GeoUnit`, `toGeoItemFull`, and `hasKeys`.
  - Added test cases covering edge cases, nullish inputs, and SSR safety across utility functions and core classes.

### Changed
- **Class Architecture & Method Ordering**:
  - Standardized class member and method ordering to strictly follow project conventions (`get` -> `set` -> `is` -> `has` -> `get...` -> `set...` -> `add...` -> `remove...` -> `update...` -> `reset...`, followed by alphabetical sorting) across `Api`, `ApiHeaders`, `ApiResponse`, `ErrorCenter`, `ErrorCenterInstance`, `GeoFlag`, `GeoIntl`, `GeoPhone`, `GeoUnit`, `Hash`, `HashInstance`, `Icons`, `Loading`, `LoadingInstance`, `Meta`, `MetaManager`, `MetaOg`, `MetaStatic`, `MetaTwitter`, `Query`, `QueryInstance`, `ScrollbarWidth`, `SearchListOptions`, `Translate`, `TranslateFile`, `TranslateInstance`, and `UrlInstanceAbstract`.
  - Extracted named constants for magic numbers and static regular expressions across `ApiPreparation`, `ApiResponse`, `GeoPhone`, `HashInstance`, `Icons`, and `UrlItem`.
  - Replaced plain object dictionaries with prototype-less objects (`Object.create(null)`) in `StorageCallback` and `TranslateInstance` for safer key-value storage.
  - Allowed nullish element references (`element?: ElementOrWindow | null`) in `EventItem` and `LoadingInstance` for more flexible event and loader registration lifecycles.
  - Made `options` parameter optional in `SearchList.setOptions()` and `SearchListOptions.setOptions()`.
- **Core Utility Functions & Type Safety**:
  - Widened input parameters to accept nullish (`null | undefined`) or `unknown` values across utility functions (`escapeExp`, `getArrayHighlightMatch`, `isDifferent`, `isEnter`, `isFloat`, `isInput`, `isMetaKey`, `isSelectedByList`, `isTab`, `removeCommonPrefix`, `replaceComponentName`, `replaceRecursive`, `replaceTemplate`, `resizeImage`, `resizeImageByMax`, `secondToTime`, `setValues`, `skipFrame`, `sortList`, `toCamelCaseFirst`, `toNumberByMax`, `toNumberPositive`, `toPascalCase`, `toPercent`, `toPercentBy100`).
  - `escapeExp` / `getArrayHighlightMatch`: widened `value?: unknown` to align with runtime string coercion; integrated `isRegExp` helper and checked `expression.global` to prevent redundant regex compilation and support cross-realm instances.
  - `executePromise`: made `callback` parameter optional with default generic `T = void`.
  - `uint8ArrayToBase64`: extracted strongly-typed `BufferConstructor` and `Uint8ArrayWithBase64` interfaces, micro-optimized loop iteration, and eliminated untyped constructs.
  - `toPercent` / `toPercentBy100`: optimized percentage calculation formulas, clarified bilingual JSDoc descriptions, and refined return types.
  - `removeCommonPrefix`: optimized string prefix matching algorithm.
  - `skipFrame`: improved SSR safety and resource cleanup.
  - Expanded runtime nullish safety across core utilities: `Translate`, `eventStopPropagation`, `getKey`, `getLengthOfAllArray`, `getMaxLengthAllArray`, `getMinLengthAllArray`, `getMouseClient`, `getMouseClientX`, `getMouseClientY`, `getObjectByKeys`, `getObjectNoUndefined`, `getObjectOrNone`, `getOnlyText`, `getRandomItem`, `getRandomText`, `getStepPercent`, `getStepValue`, `goScroll`, `handleShare`, `initScrollbarOffset`, `strFill`.
- **Tests & Code Review Registry**:
  - Overhauled and expanded unit test suites across all modified classes and functions, verifying boundary conditions, null safety, and SSR compatibility.
  - Synchronized Storybook MDX documentation across English, Russian, and Vietnamese.
  - Recorded completed class and utility reviews in `temp.md`.

### Fixed
- **`ResumableTimer`**:
  - Fixed re-entrancy issue in `go()` by finalizing timer state before executing callback, allowing `reset()` to be safely invoked inside callbacks.
- **`ApiResponse`**:
  - Fixed `FormData` type narrowing in `isResponse()` by removing obsolete `hasFormData` check.
- **`writeClipboardData`**:
  - Safely guarded `document.execCommand` invocation against runtime exceptions in restricted environments.

## [2.0.1] - 2026-11-03

### Added
- **`getCurrentDate` Enhancements**:
  - Added optional `timeZone` parameter (`boolean`, defaults to `true`) to allow callers to suppress the timezone offset in standard formatted dates (e.g. producing `YYYY-MM-DDTHH:mm:ss` without `±HH:mm`).
  - Added bilingual JSDoc descriptions for `timeZone` parameter.
  - Added comprehensive unit test suite in `src/functions/__tests__/getCurrentDate.test.ts` covering all 13 `GeoDate` formats, boundary conditions, zero-padding, and timezone suppression.
  - Synchronized Storybook documentation in English and Russian with accurate ISO output examples and `timeZone` parameter details.
  - Registered `getCurrentDate` in `temp.md`.

### Changed
- **Dependencies**:
  - Updated `@dxtmisha/media` dependency to `>=1.0.0`.

## [2.0.0] - 2026-11-03

### Added
- **`forOwn`**:
  - Safe object traversal utility skipping prototype pollution keys (`'__proto__'`, `'constructor'`, `'prototype'`) and non-enumerable properties with optional early break return.
  - Exported in public library exports (`src/library.ts`).
  - Added comprehensive unit test suite in `src/functions/__tests__/forOwn.test.ts`.
  - Added trilingual Storybook documentation (EN, RU, VI).
- **`toGeoItem` / `toGeoItemFull` / `toGeoStandard` / `toLocale`**:
  - `toGeoItem`: resolves standardized `GeoItem` records from country and language inputs with localized fallbacks.
  - `toGeoItemFull`: creates comprehensive `GeoItemFull` metadata containing location, language, and country codes.
  - `toGeoStandard`: transforms raw country and language maps into structured `GeoItem` records.
  - `toLocale`: creates and formats standard BCP-47 locale tags (`en-US`, `vi-VN`) from country and language codes.
  - Exported in public library exports (`src/library.ts`).
  - Added comprehensive unit test suites and trilingual Storybook documentation (EN, RU, VI).
- **`setElementItemStyle` / `setElementItemAttribute` / `setElementItemProperty`**:
  - Modular DOM mutation utilities extracted from `setElementItem`.
  - `setElementItemStyle`: manages CSS style declarations, CSS custom properties (`--*`), kebab-case property normalization, `!important` suffix extraction, and nullish property removal.
  - `setElementItemAttribute`: manages HTML and ARIA attributes with boolean ARIA serialization (`'true'` / `'false'`), boolean flag toggling, and numeric / BigInt coercion.
  - `setElementItemProperty`: safely sets element properties and performs deep merges with prototype pollution protection.
  - Exported in public library exports (`src/library.ts`).
  - Added unit test suites and trilingual Storybook documentation for each utility.
- **`GeoLocation` / `GeoList` / `GeoTimezone`**:
  - Modular decomposition of the monolithic `GeoInstance` class for location resolution, global country database querying, and time zone offset management.
  - `GeoLocation`: tiered resolution (Cookie -> Storage -> DOM), BCP-47 normalization, and dynamic location synchronization.
  - `GeoList`: immutable query methods and mutation APIs for country, phone, language, and continent datasets.
  - `GeoTimezone`: time zone offset parsing, ISO 8601 formatting, and zone normalization.
  - Exported in public library exports (`src/library.ts`).
  - Added comprehensive test suites and trilingual Storybook documentation.
- **`toCountry` / `toLanguage` / `sanitizeLocation`**:
  - `toCountry`: extracts normalized 2-letter ISO 3166-1 alpha-2 country codes from locale tags or country names, with `isRaw` fallback option.
  - `toLanguage`: extracts normalized 2-letter ISO 639-1 language codes from locale strings, with `isRaw` fallback option.
  - `sanitizeLocation`: validates and canonicalizes BCP-47 locale tags using length bounds, regex validation, and `Intl.Locale`.
  - Exported in public library exports (`src/library.ts`).
  - Added unit tests and trilingual Storybook documentation.
- **`removeTag`**:
  - Utility for stripping HTML/XML tags, comments, DOCTYPE declarations, and CDATA blocks with customizable tag whitelisting/filtering and regex caching.
  - Exported in public library exports (`src/library.ts`).
  - Added unit tests and trilingual Storybook documentation.
- **`getObjectNull`**:
  - Helper to create clean prototype-less objects (`Object.create(null)`) for safe key-value dictionary storage.
  - Exported in public library exports (`src/library.ts`).
  - Added unit tests and trilingual Storybook documentation.
- **`hasKeys`**:
  - Zero-allocation property inspection utility checking for the presence of multiple keys on an object.
  - Exported in public library exports (`src/library.ts`).
  - Added unit tests and trilingual Storybook documentation.
- **`isRegExp`**:
  - Cross-realm `RegExp` type predicate utility.
  - Exported in public library exports (`src/library.ts`).
  - Added unit tests and trilingual Storybook documentation.
- **`domElementsFromPoint`**:
  - SSR-safe wrapper around `document.elementsFromPoint`.
  - Exported in public library exports (`src/library.ts`).
  - Added comprehensive test suite and trilingual Storybook documentation (EN, RU, VI).

### Changed
- **`Datetime`**:
  - Refactored `standard()` to construct formatted date-time strings directly from date parts, returning an empty string for invalid dates.
  - Added `getCode(): string` accessor to retrieve current locale code.
  - Added `getWeekday(): number` method to get day of the week (0 = Sunday).
  - Optimized `getMaxDay()` calculation without allocating intermediate cloned date instances.
  - Clamped days of the month in `setYear()` and `setMonth()` to prevent unintentional month overflow on shorter months.
  - Introduced `block` flag preventing duplicate watch callbacks during composite operations.
  - Integrated `ErrorCenter.on` error logging for invalid dates in `setDate()`.
  - Supported optional parameters in `setDate()`, `setCode()`, and `setWatch()`.
  - Expanded unit test suite and updated trilingual Storybook documentation.
- **`Geo` / `GeoInstance`**:
  - `Geo`: added protected constructor to enforce static utility usage; aligned static facade methods (`get`, `getItem`, `getFirstItem`, `getFlag`, `getFlagList`).
  - `GeoInstance`: decomposed extraction logic to modular utilities (`toGeoItem`, `toGeoItemFull`, `toGeoStandard`, `toLocale`).
  - `GeoInstance`: aligned getters with `GeoItemFull` metadata (`getLanguage()` returns `item.language`, `getLocationCountry()` and `getLocationLanguage()` return `item.locationCountry` and `item.locationLanguage`).
  - `GeoLocation`: delegated country and language extraction to `toCountry` and `toLanguage` with raw fallback support.
- **`getFirst`**:
  - Unified implementation and signature symmetry with `getLast` (`readonly T[] | null | undefined`, duck-typed collections).
  - Optimized object key retrieval via `Object.keys()` without array allocations.
  - Expanded unit test coverage and updated trilingual Storybook documentation.
- **`getImageSrc` / `getElementImage` / `resizeImageByMax`**:
  - `getImageSrc`: widened parameter types to accept `HTMLImageElement | string | Record<string, unknown> | null | undefined`, preventing runtime `TypeError` on non-string primitives using `isObject`.
  - `getElementImage`: widened source parameter typing to `string | HTMLImageElement | Record<string, unknown> | null | undefined` with duck-typed `HTMLImageElement` checking.
  - `resizeImageByMax`: refined typing and fallback handling when image is within constraints.
  - Expanded unit tests and synchronized trilingual Storybook documentation.
- **`encodeLiteAttribute` / `copyObjectLite`**:
  - `encodeLiteAttribute`: widened parameter typing to `text?: string | number | null` and added fast-path bypass for strings without special characters via `REGEXP_HAS_SPECIAL_CHARACTERS_LITE`.
  - `copyObjectLite`: widened parameter typing to optional `source?: unknown` and added prototype isolation tests.
  - Synchronized trilingual Storybook documentation.
- **`domQuerySelector` / `domQuerySelectorAll`**:
  - Added `@template E extends Element = HTMLElement` JSDoc annotations for typed element query narrowing.
- **`createElement` / `domContentLoaded`**:
  - Refined SSR guards, promise resolution, and parameter options.
  - Synchronized trilingual Storybook documentation and expanded unit tests.
- **`splice`**:
  - Hardened with `forOwn` traversal protecting against prototype pollution on both target and replacement objects.
  - Optimized local accumulation with `disableCopy = true`, reducing merging complexity from $O(N^2)$ to $O(N)$.
  - Added defensive non-object target guard `!isObject(array)` returning `{}` (or a deep clone of `replacement`).
  - Widened parameter types: `array?: ObjectItem<I> | null`, `replacement?: ObjectItem<I> | I | null`, `indexStart?: string | null` with generic item inference `<I = unknown>`.
  - Added bilingual JSDoc `@warning` regarding plain JSON-like object scope.
  - Authoritative 16-test suite added and trilingual Storybook documentation updated.
- **`replaceRecursive`**:
  - Added `disableCopy: boolean = false` parameter (passed as `true` in self-recursion) to eliminate redundant nested deep clones and achieve linear $O(N)$ merge performance.
  - Switched traversal to `forOwn`, automatically protecting against prototype pollution.
  - Refined types to `<I = unknown>` and accepted `readonly I[] | null`.
  - Added bilingual JSDoc `@warning` regarding plain JSON-like object scope.
  - Expanded unit test suite to 19 tests and synchronized trilingual Storybook documentation.
- **`uniqueArray`**:
  - Optimized deduplication with $O(N)$ `Set` fast-path for primitive arrays while preserving deep structural deduplication for objects.
  - Accepted `readonly I[] | null` collections and hardened boundary checks.
  - Expanded unit test suite and synchronized trilingual Storybook documentation.
- **`copyObject` / `copyObjectLite`**:
  - Hardened prototype pollution safety by verifying property descriptors and skipping non-enumerable properties.
  - Streamlined clone paths with `globalThis.structuredClone` and robust fallback handling.
- **`getElement` / `getElementItem` / `getElementOrWindow` / `isElementVisible`**:
  - Extended `ElementOrWindow` type union to include `SVGElement` and generic `Element`.
  - Hardened SSR safety with `isDomRuntime()` guards and safe fallbacks across DOM queries.
  - Expanded unit tests and updated Storybook documentation.
- **`setElementItem`**:
  - Decomposed into modular sub-utilities (`setElementItemStyle`, `setElementItemAttribute`, `setElementItemProperty`) while maintaining full backward-compatible API.
- **`CookieStorage` / `DataStorage` / `ServerStorage`**:
  - `CookieStorage`: added SameSite `'none'` with automatic `Secure` per RFC 6265bis, CHIPS `Partitioned` support, control character sanitization, and exact return type inference via `CookieStorageGet<T, D>`.
  - `DataStorage`: exported `DataStorageGet<T, D>` conditional type, isolated keys by process prefix, and protected `JSON.parse` with `isObjectNotArray`.
  - `ServerStorage`: refactored internal storage to use null-prototype dictionaries, integrated `executeFunction`, and hardened hydration traversal.
- **`ErrorCenter` / `ErrorCenterHandler` / `ErrorCenterInstance`**:
  - Added lifecycle unsubscription and cleanup methods (`remove`, `removeHandler`, `removeCallback`, `reset`).
  - Added `getHandler(): ErrorCenterHandler` for direct handler access.
  - Harmonized `group?: ErrorCenterGroup` typing across all methods.
- **`GeoInstance`**:
  - Refactored as a lightweight composite layer delegating to `GeoLocation`, `GeoList`, and `GeoTimezone`, maintaining 100% backward compatibility.
- **Core Utilities**:
  - `addTagHighlightMatch`: added `shouldRemoveTag` option and collision-resistant unique markers.
  - `anyToString`: optimized options and string coercion.
  - `isFilled`: hardened for empty tokens, `Date` instances, and prototype-less objects.
  - `isNull`: refined TypeScript type predicate narrowing behavior.
  - `getLast`: optimized array and object retrieval with strict return type inference.
  - `encodeAttribute`: added fast-path check and non-string primitive support.
  - `escapeExp`: supported numbers and nullish values safely.
  - `capitalize`: enforced single unified signature without overloads (`T extends string ? Capitalize<T> : string`).
  - `getElementSafeScript`: integrated `encodeAttribute` for robust XSS/injection protection and widened `id` to `string | number`.
  - `getHydrationData`: supported numeric script IDs and nullish coalescing.
  - `blobToBase64`: relaxed parameter typing to `Blob | null | undefined`.
- **Documentation & Tests**:
  - Synchronized Storybook documentation across English, Russian, and Vietnamese (`.en.mdx`, `.ru.mdx`, `.vi.mdx`).
  - Comprehensive unit test expansion across all packages with 100% passing test suites.

### Security
- **Prototype Pollution Guards**:
  - Comprehensive protection across `forOwn`, `splice`, `replaceRecursive`, `copyObject`, `setElementItemProperty`, `getObjectByKeys`, and `transformation` against prototype pollution vectors (`__proto__`, `constructor`, `prototype`).
- **XSS & Injection Protection**:
  - Hardened `getElementSafeScript` via `encodeAttribute` sanitization and precompiled regexes.
  - Hardened cookie value sanitization in `CookieStorage` stripping control characters (`\r`, `\n`, `\0`, `;`).

## [1.14.0] - 2026-10-23

### Added
- **`isPrototypeKey`**:
  - Added `isPrototypeKey(key: string): boolean` utility function to detect prototype pollution keys (`'__proto__'`, `'constructor'`, `'prototype'`).
  - Exported `isPrototypeKey` in public library exports (`src/library.ts`).
  - Added comprehensive unit test suite in `src/functions/__tests__/isPrototypeKey.test.ts`.
  - Added multilingual Storybook documentation in English, Russian, and Vietnamese.
  - Generated AI type definitions in `ai-types-list/functions/isPrototypeKey.d.ts`.
- **`toPascalCase`**:
  - Added `toPascalCase(value?: string): string` utility function to convert kebab-case, snake_case, or camelCase strings to PascalCase.
  - Exported `toPascalCase` in public library exports (`src/library.ts`).
  - Added comprehensive unit test suite in `src/functions/__tests__/toPascalCase.test.ts`.
  - Added multilingual Storybook documentation in English, Russian, and Vietnamese.
  - Generated AI type definitions in `ai-types-list/functions/toPascalCase.d.ts`.
- **`UrlInstanceAbstract` Test Suite**:
  - Added comprehensive unit test suite covering URL abstraction methods, query parsing, and pathname manipulation in `src/classes/__tests__/UrlInstanceAbstract.test.ts`.
- **Documentation**:
  - Added multilingual Storybook documentation for `encodeLiteAttribute`, `getHydrationData`, `isPrototypeKey`, and `toPascalCase` across English, Russian, and Vietnamese (`src/storybook/functions/`).
  - Synchronized default component and function parameters across all Storybook stories (`.en.mdx`, `.ru.mdx`, `.vi.mdx`).

### Changed
- **`uint8ArrayToBase64`**:
  - Optimized conversion with Node.js `Buffer.from()` fast-path.
  - Added `globalThis.btoa` fallback for Web Workers and isolated runtime environments.
  - Implemented 32KB chunking (`CHUNK_SIZE = 0x8000`) for large arrays to avoid call stack limits in `String.fromCharCode.apply`.
  - Added modern runtime support for native `Uint8Array.prototype.toBase64` when available.
  - Extracted local `BufferType` interface and eliminated all `any` usages.
- **`transformation`**:
  - Added generic type parameter inference: `transformation<T = unknown>(value: unknown, isFunctionCheck?: boolean): T`.
  - Added balanced JSON bracket validation (`{...}`, `[...]`) before parsing to prevent unnecessary exceptions on non-JSON strings.
  - Integrated prototype pollution guard via `isPrototypeKey`, skipping dangerous keys (`__proto__`, `constructor`, `prototype`).
  - Renamed parameter `isFunction` to `isFunctionCheck` and modernized window lookup using `hasKey`, `isString`, and `isFunction`.
- **`copyObject`**:
  - Added modern fast-path using native `globalThis.structuredClone` with safe fallback to `JSON.parse(JSON.stringify(value))` for non-cloneable objects.
- **`writeClipboardData`**:
  - Added robust fallback `copyByExecCommand` using a hidden temporary `textarea` element created via `createElement` when `navigator.clipboard` is unavailable or fails.
  - Integrated centralized error logging via `ErrorCenter.on` (`group: 'clipboard'`, `code: 'error'`).
- **`toDate`**:
  - Normalized ISO-8601 UTC date formatting (`YYYY-MM-DDTHH:mm:ss.sssZ`).
  - Precompiled static regular expressions for date parts to eliminate regex compilation overhead.
  - Hardened string date parsing with bounds validation and fallback handling.
- **`toCamelCase` / `toCamelCaseFirst` / `toKebabCase`**:
  - Precompiled regular expressions into static constants (`REGEXP_INVALID_CHARS`, `REGEXP_SEPARATORS`, `REGEXP_ACRONYMS`, `REGEXP_CAMEL_BOUNDARY`, `REGEXP_FIRST_CHAR`, `REGEXP_TRAILING_DASHES`).
  - Added support for `snake_case` word boundaries, dots, and acronym normalization.
  - Hardened nullish boundary checks for `null` and `undefined`.
- **`encodeAttribute` / `encodeLiteAttribute`**:
  - Precompiled static regular expressions (`REGEXP_SPECIAL_CHARACTERS`, `REGEXP_SPECIAL_CHARACTERS_LITE`).
  - Replaced `String(text)` with `toString(text)` helper for safe nullish coercion.
  - Standardized constants naming to `SPECIAL_CHARACTERS` and `SPECIAL_CHARACTERS_LITE`.
- **`escapeExp`**:
  - Precompiled static regular expression `REGEXP_SPECIAL_CHARS`.
  - Guaranteed escaping of hyphen (`-`) characters in character class expressions.
- **`executeFunction`**:
  - Modernized signature with generic argument inference: `executeFunction<T, Args extends unknown[] = unknown[]>(callback: T | FunctionArgs<never, T> | ((...args: Args) => T), ...args: Args): T`, eliminating all `any` types.
- **`getObjectByKeys`**:
  - Protected against prototype pollution using `!isPrototypeKey(key) && hasKey(data, key)` before copying properties.
  - Replaced `Record<string, any>` with `Record<string, unknown>`.
- **`getItemByPath`**:
  - Hardened nested path resolution when intermediate properties are missing or undefined.
  - Replaced `Record<string, any>` with `Record<string, unknown>`.
- **`toArray`**:
  - Replaced `Array.isArray` with `isArray` helper and refined generic signature to `T extends unknown[] ? T : [T]`.
- **`isFunction` / `isObject` / `isObjectNotArray`**:
  - Replaced `any` with strongly typed constructs: `FunctionAnyType` and `ObjectItem`.
  - Replaced `Array.isArray` with `isArray` helper in `isObjectNotArray`.
- **`isString`**:
  - Streamlined type predicate parameter: `isString(value: unknown): value is string`.
- **`isSelected` / `isSelectedByList`**:
  - Supported intelligent numeric string comparison in arrays (matching numeric strings like `'42'` with number `42`).
  - Cleaned up redundant type assertions and replaced `Array.isArray` with `isArray`.
- **`isNumber`**:
  - Refined return type predicate to `value is number | string`.
  - Enhanced regular expression with sign support (`[+-]?`) and trimmed input whitespace.
- **`isInput`**:
  - Added isomorphic SSR guard via `isDomRuntime()`.
  - Added `includeDisabled?: boolean` option to optionally include disabled and readonly form elements.
  - Refined type predicate to `target is HTMLElement`.
- **`isFloat`**:
  - Implemented finite float regular expression validation and accepted `value: unknown`.
- **`isFilled`**:
  - Replaced `Object.keys()` with `for...in` loop and `hasKey` check, optimizing performance and memory footprint.
  - Replaced `Array.isArray` with `isArray`.
- **`isEnter`**:
  - Modernized keyboard event key check and added SSR safety with `isDomRuntime()`.
- **`isElementVisible`**:
  - Improved DOM visibility detection with `isDomRuntime()` check and computed styles verification.
- **`isDifferent`**:
  - Enhanced deep equality comparisons across complex nested structures and primitives.
  - Replaced `forEach` with a fast breakable `for...in` loop.
- **`goScroll` / `goScrollSmooth` / `goScrollTo`**:
  - Added isomorphic SSR guards (`isDomRuntime()`).
  - Replaced manual `typeof === 'object'` and `typeof === 'function'` checks with `isObject` and `isFunction` helpers.
  - Improved smooth scrolling fallback logic and bounding rect calculations.
- **`replaceComponentName`**:
  - Converted to standard function declaration with explicit `string | undefined` return type.
- **`ApiInstance`**:
  - Ensured SSR safety when handling `FormData` with `typeof FormData !== 'undefined'` in `getBody` and `getBodyForGet`.
  - Enhanced `getBodyForGet` to distinguish between `FormData` and object query parameters.
- **`apiTypes`**:
  - Documented global caching behavior in `ApiFetch` (`cache`, `enableClientCache`, `cacheId`) clarifying user-independent request scope.
  - Expanded `ApiErrorStorageItem.code` type from `string | undefined` to `string | number | undefined`.
- **`getElementSafeScript`**:
  - Precompiled static regular expressions `REGEXP_DOUBLE_QUOTE` and `REGEXP_CLOSING_SCRIPT`.
- **Local Type Extraction**:
  - Extracted inline types to scoped local types across all utility functions (`blobToBase64`, `copyObject`, `encodeAttribute`, `escapeExp`, `executeFunction`, `forEach`, `getElementSafeScript`, `getObjectByKeys`, `getRandomText`, `goScrollSmooth`, `goScrollTo`, `isDomRuntime`, `isFilled`, `isObjectNotArray`, `isSelectedByList`, `replaceComponentName`, `sortList`, `splice`, `strSplit`, `toArray`, `toCamelCase`, `transformation`, `uint8ArrayToBase64`, `writeClipboardData`) maintaining clean encapsulation without leaking unexported types.
- **Tests & AI Documentation**:
  - Comprehensive unit test expansion across all 185 test suites (3271 tests passing with 100% coverage).
  - Synchronized bilingual Storybook documentation across English, Russian, and Vietnamese.
  - Refreshed AI type definitions and search keywords in `ai-types-list/`.

### Fixed
- **`toNumberByMax`**:
  - Fixed falsy max value bug: correctly handles `max = 0` instead of falling back to default max value.
- **`toNumberPositive`**:
  - Delegated number parsing to `toNumber` and enforced `> 0` check with fallback.
- **`toNumber`**:
  - Eliminated variable shadowing and improved numeric parsing for edge cases.
- **`setElementItem`**:
  - Prevented prototype pollution by validating property keys against `isPrototypeKey`.
  - Fixed boolean and ARIA attribute handling: formatted `aria-*` attributes as `'true'`/`'false'`, set empty string for true boolean attributes, and removed attributes when value is `false` or `null`.
- **`sortTypes`**:
  - Eliminated `any` in `SortFunction` by replacing with `Record<string, unknown>`.
- **`ApiStatus`**:
  - Replaced `in` operator checks with `hasKey` helper in `setLastResponse` to prevent `TS2638` type narrowing errors.
- **`BroadcastMessage`**:
  - Added fallback in `getBroadcastName` to guarantee `string` return type (`TS2322`).

## [1.13.0] - 2026-10-18

### Added
- **`hasKey`**:
  - Added `hasKey<K extends PropertyKey, T extends object = Record<K, unknown>>(object: unknown, key: K): object is T & Record<K, unknown>` utility function to safely check for own object properties (`Object.prototype.hasOwnProperty`) with TypeScript type narrowing.
  - Exported `hasKey` in public library exports (`src/library.ts`).
  - Added comprehensive unit test suite in `src/functions/__tests__/hasKey.test.ts`.
  - Added multilingual Storybook documentation in English, Russian, and Vietnamese.
  - Generated AI type definitions in `ai-types-list/functions/hasKey.d.ts`.
- **`resetGetElementId`**:
  - Added `resetGetElementId(): void` function to reset the registered SSR context listener back to `undefined`.
- **Type Definitions**:
  - Exported `GetElementImageCallback` type for image `onload` and `onerror` event callback signatures.
  - Exported `ResizeImageByMaxType` ('auto' | 'width' | 'height') type definition.

### Changed
- **`executePromise`**:
  - Enhanced type signature to accept `PromiseLike<T> | T` and generic arguments `Args extends unknown[]`, returning `Promise<Awaited<T>>` with zero `any`.
  - Simplified asynchronous resolution with native `await`.
- **`ensureMaxSize`**:
  - Refactored `file` parameter typing to `Uint8Array` / `BlobPart` with safe fallback to `blobToBase64` when image dimensions are within size limits or resizing is not required.
  - Ensured reliable object URL revocation (`URL.revokeObjectURL`) in all execution branches (`onload`, `onerror`, and fallback).
- **`getElementImage`**:
  - Added optional `onload` and `onerror` callbacks (`GetElementImageCallback`) for `HTMLImageElement` creation from string sources.
  - Directly returns existing `HTMLImageElement` instances without re-wrapping.
- **`resizeImageByMax`**:
  - Added explicit `maxSize > 0` validation guard and rounded dimensions (`Math.round`) for canvas scaling.
  - Documented design rationale for returning `undefined` when resizing is unneeded or impossible to prevent unnecessary canvas re-encoding.
- **`applyTemplate`**:
  - Refactored template macro matching with static precompiled regexes (`EXP_LIST_MACROS`, `EXP_TAG_MACROS`, `EXP_KEY_MACROS`, `EXP_CONTENT_MACROS`).
  - Integrated `hasKey` for checking replacement object own properties, avoiding prototype pollution.
  - Added string fast-path checks (`includes('[') || includes('{')`) before executing regex replacements.
- **`addTagHighlightMatch`**:
  - Replaced inline tags with uppercase constants (`TAG_START`, `TAG_END`, `EXP_TAG`) and extracted tag helper functions (`getTagStart`, `getTagEnd`).
  - Added `isSearchValid` helper to safely validate search strings and regular expressions.
  - Added direct fast-path return when `shouldEscape` is `false`.
- **`getAttributes`**:
  - Modernized attribute extraction to use standard `item.getAttributeNames()` and `item.getAttribute(name)` with `getAttributeNames in item` guard, eliminating deprecated `NamedNodeMap` iteration.
- **`forEach`**:
  - Added overloaded TypeScript signatures for `readonly T[]`, `Set<T>`, `Map<K, V>`, and `Record<string, T>` collections with strongly typed keys (`ForEachKey<D>`).
  - Optimized array and object iteration using standard `for` loops and `Object.keys()` instead of native `forEach` and `for...in`.
- **`frame`**:
  - Added `timestamp: DOMHighResTimeStamp` parameter to `callback` and `next` functions.
  - Passed `0` timestamp fallback in SSR/non-DOM environments.
- **`getObjectNoUndefined`**:
  - Added overloads for `readonly V[]` and `Record<PropertyKey, unknown>` with strict types.
  - Replaced `forEach` with `Object.entries()` and `Object.is()` comparison for exception value filtering.
- **`getElementId`**:
  - Added `Window` support: assigning and retrieving ID directly on `document.body` when a `Window` object is passed.
  - Extracted `SERVER_STORAGE_KEY` constant (`__ui:getElementId__`).
  - Hardened context ID check with `!isNull(contextId) && contextId !== ''`.
  - Added explicit `void` return type for `initGetElementId`.
- **`getElementItem`**:
  - Renamed parameter `index` to `property` for clarity and consistency across element accessor functions.
- **`getElementSafeScript`**:
  - Added generic type parameter `T = unknown` for data input.
  - Added fallback `?? 'null'` when `JSON.stringify` returns `undefined`.
- **`getItemByPath`**:
  - Hardened nested path resolution when intermediate properties are missing or undefined.
- **`getLast`**:
  - Supported `readonly T[]` in value parameter type.
  - Optimized object property access via `Object.keys()` without full value array allocations.
- **`getLength`**:
  - Replaced `value: any` with `value: unknown` and `Array.isArray` with `isArray` helper.
- **`setElementItem`**:
  - Extracted helper functions `setElementItemProperty` and `setElementItemBoolean`.
  - Added support for CSS custom properties (`--*`) on style targets via `setProperty()`.
  - Added direct `cssText` assignment when setting `'style'` with a string value.
  - Used `Reflect.set` for safe element property assignment.
- **`createElement`**:
  - Supported `Element | DocumentFragment` for `parentElement` parameter and `Node | null` for `referenceElement`.
  - Replaced `typeof options === 'function'` with `isFunction(options)`.
  - Documented `document.createElementNS` usage recommendation for SVG/MathML elements in `@remarks`.
- **`domContentLoaded`**:
  - Added optional `isServer` parameter (default `true`) allowing callers to disable SSR fallback execution.
  - Allowed calling without arguments to return a promise that resolves upon DOM readiness.
- **`anyToString`**:
  - Added double `try...catch` fallback resolving `Object.prototype.toString.call(value)` when standard serialization fails.
- **`encodeAttribute` / `encodeLiteAttribute`**:
  - Replaced `String(text)` with `toString(text)` helper for safe nullish coercion.
  - Standardized constants naming to `SPECIAL_CHARACTERS` and `SPECIAL_CHARACTERS_LITE`.
- **`isDifferent`**:
  - Replaced `forEach` with a fast breakable `for...in` loop.
- **Tests & AI Documentation**:
  - Overhauled and expanded unit test suites across all core utility functions (`addTagHighlightMatch`, `anyToString`, `applyTemplate`, `arrFill`, `blobToBase64`, `capitalize`, `createElement`, `domContentLoaded`, `encodeAttribute`, `encodeLiteAttribute`, `ensureMaxSize`, `escapeExp`, `executePromise`, `forEach`, `frame`, `getArrayHighlightMatch`, `getAttributes`, `getColumn`, `getElementId`, `getElementImage`, `getElementItem`, `getElementSafeScript`, `getHydrationData`, `getItemByPath`, `getLast`, `getLength`, `getObjectNoUndefined`, `getSeparatingSearchExp`, `hasKey`, `resizeImageByMax`, `setElementItem`, `toString`) following zero-`any` and edge-case boundary testing standards.
  - Updated Storybook documentation for `executePromise`, `frame`, `getElementImage`, and `hasKey` across English, Russian, and Vietnamese.
  - Refreshed AI type definitions and search keywords in `ai-types-list/`.

### Fixed
- **`getSeparatingSearchExp`**:
  - Fixed word matching ordering by sorting terms by descending length (`b.length - a.length`), ensuring longer terms match before shorter substrings.
  - Fixed empty or whitespace-only search returning `/^/` (which falsely matched empty lines) by returning a never-matching regex `/(?!)/`.
- **`getArrayHighlightMatch`**:
  - Guaranteed global flag (`g`) on regular expressions via `toGlobalExp`.
  - Fixed potential infinite loop on zero-width matches by manually advancing `lastIndex`.
- **`getHydrationData`**:
  - Replaced `typeof document !== 'undefined'` with isomorphic helper `isDomRuntime()`.
  - Added `script.tagName === 'SCRIPT'` tag validation guard.
  - Wrapped `script.remove()` in a `finally` block to guarantee DOM cleanup even on JSON parse errors.
- **`setElementItem`**:
  - Fixed boolean and ARIA attribute handling: formatted `aria-*` attributes as `'true'`/`'false'`, set empty string for true boolean attributes, and removed attributes when value is `false` or `null`.
- **`capitalize`**:
  - Fixed capitalization of astral plane Unicode characters / surrogate pairs (code points > 0xFFFF) by extracting code-point-aware character slices.
- **`escapeExp`**:
  - Fixed regex escaping to escape hyphen (`-`) characters in character class expressions.
- **`blobToBase64`**:
  - Wrapped conversion logic in a safe `try...catch` block to return `undefined` on unhandled FileReader or corrupt blob errors.

## [1.12.0] - 2026-10-14

### Added
- **`skipFrame`**:
  - Added `skipFrame(callback?: () => T | Promise<T>, count: number = 1): Promise<T | void>` utility function to wait for or skip a specified number of animation frames (`requestAnimationFrame`) before executing a callback or resolving.
  - Added SSR-safe resolution: immediately resolves in non-DOM environments (`!isDomRuntime()`) without invoking `requestAnimationFrame`.
  - Added comprehensive unit test suite in `src/functions/__tests__/skipFrame.test.ts`.
  - Added multilingual Storybook documentation across English, Russian, and Vietnamese.

### Changed
- **Dependencies**:
  - Updated `@dxtmisha/media` dependency to `>=0.8.1`.
- **Tests & AI Documentation**:
  - Improved hydration test mocks in `getHydrationData.test.ts`.
  - Updated AI type declarations and package descriptions.

## [1.11.1] - 2026-10-04

### Changed
- **`ErrorCenter`**:
  - Implemented lazy singleton initialization for `ErrorCenter.getItem()`, avoiding premature top-level module instantiation of `ErrorCenterInstance` and improving tree-shaking and SSR execution safety.
- **Tree-Shaking & Top-Level Purity**:
  - Replaced dynamic regular expressions (`new RegExp(...)`) with static regex literals in `addTagHighlightMatch` (`/___HIGHLIGHT_START___|___HIGHLIGHT_END___/g`) and `applyTemplate` (`/%(d|e|f|g|h|i|j|k|l|m|n|o|p|q|r|s|t|u|v)/g`) to eliminate module initialization side effects.
  - Replaced dynamic `random()`-based tag generation in `addTagHighlightMatch` with static tags (`___HIGHLIGHT_START___` / `___HIGHLIGHT_END___`).
  - Simplified `Icons.getUrlGlobal()` by removing unused `Api` import and redundant localhost ternary check.
  - Extracted `API_CACHE_DEFAULT_STEP_AGE_CLEAR_OLD` constant in `ApiCache` for cache cleanup intervals.
- **AI Type Definitions**:
  - Applied `// ai-none` annotations across secondary class files to optimize AI context window and documentation size.

## [1.11.0] - 2026-09-07

### Added
- **Configuration Types**:
  - Added `DesignUiConfigPackagePrompt`, `promptInclude`, and `promptPackageOnly` type definitions to `src/types/basicTypes.ts`.
  - Added AI resource documentation for `design-config.md` with prompt exclusion rules.

### Changed
- **Dependencies**:
  - Updated workspace package dependencies to explicit `>=` semver ranges (`@dxtmisha/media >= 0.7.3`).
- **AI Documentation**:
  - Refined descriptions and updated MD5 hashes in `ai-types-list/resources/` for `design-config.json` and `error-center.json`.

## [1.10.1] - 2026-08-30

### Added
- **Documentation**:
  - Migrated package documentation to `src/storybook/` with comprehensive guides across English, Russian, and Vietnamese.

### Changed
- **Build Configuration**:
  - Migrated `vite.config.ts` to use `viteBasicFunction()` from `@dxtmisha/configuration`.
- **AI Type Definitions & Resources**:
  - Reorganized `ai-types-list/` structure to mirror `src/` directory layout.
  - Updated `design-config.json` resource metadata descriptor in `ai-types-list/resources/`.

## [1.10.0] - 2026-08-30

### Added
- **Geo Country Management (`Geo` / `GeoInstance`)**:
  - Added `add(country: string, item: Partial<GeoItem>)` and `addList(list: Record<string, Partial<GeoItem>>)` methods to dynamically register and merge custom country configurations into the geo registry.
  - Initialized internal country list directly from the `@dxtmisha/media` dataset, making `getList()` dynamic.
  - Added unit test coverage for `GeoInstance.add`, `GeoInstance.addList`, `Geo.add`, and `Geo.addList`.
- **AI Resources**:
  - Added `error-center.md` architecture guide in `ai-resources/` and metadata descriptor in `ai-types-list/resources/error-center.json`.

## [1.9.0] - 2026-08-24

### Added
- **`getImageSrc`**: Utility function to safely extract the image source string from `HTMLImageElement`, string URL, or `undefined`.
- **`resizeImage`**: Asynchronous utility function to scale down images that exceed a maximum size constraint (`maxSize`) returning a Data URL or the original source string.
- **Unit Tests**: Added test suites for `getImageSrc` and `resizeImage`.
- **Documentation**: Added MDX documentation and usage examples across English, Russian, and Vietnamese.
- **AI Types**: Generated type definitions for `getImageSrc` and `resizeImage`.

## [1.8.10] - 2026-08-20

### Changed
- **AI Resource Metadata & Types**:
  - Migrated prompt resource metadata from monolithic `prompts.json` into individual resource descriptor files (`ai-types-list/resources/api-reference.json`).
  - Regenerated AI type definitions and package descriptions with updated AI prompt formats.
- **Git Configuration**:
  - Added `ai-description.md` and `ai-mcp-resources.json` to `.gitignore`.

## [1.8.9] - 2026-08-16

### Added
- **LLM Configuration**: Added `llms.txt` configuration for package-level LLM context and documentation indexing.

### Changed
- **AI Documentation & Types**: Regenerated package descriptions (`ai-description.md`) and updated AI type definitions.

## [1.8.8] - 2026-08-15

### Changed
- **getMouseClient / getMouseClientX / getMouseClientY**: Updated event parameter type definition from `MouseEvent & TouchEvent` to `MouseEvent | TouchEvent` and refactored coordinate resolution with explicit `'clientX' in event` and `'clientY' in event` property checks.
- **Tests & Documentation**: Updated unit test suites and wiki documentation files across all languages (ru, en, vi) to match the updated `MouseEvent | TouchEvent` event signature.

## [1.8.7] - 2026-08-12

### Changed
- **toNumber**: Refactored `toNumber` utility function to use primitive helper functions (`isFilled`, `isString`) for safer type coercion and input handling.
- **AI Documentation & Types**: Standardized bilingual JSDoc/TSDoc comments across library classes, functions, and type definitions; updated `ai-types.md` and `ai-types-list/` generated declaration files.
- **Scripts**: Updated `types` script in `package.json` to execute `library` and `build` before `dxt-types`.

## [1.8.6] - 2026-08-10

### Changed
- **AI Resources**: Renamed `ai-prompts/` directory to `ai-resources/` and `ai-mcp.json` to `ai-mcp-resources.json` across package metadata and configuration.
- **Package Metadata**: Updated `package.json` `files` list to include `ai-resources` and `ai-mcp-resources.json`.

## [1.8.5] - 2026-08-05

### Changed
- **AI Documentation**: Updated JSDoc prompt rules, added MCP resource definitions (`ai-mcp.json`), removed redundant prompt files, and updated package metadata (`ai-description.md`, `ai-types.md`).

## [1.8.4] - 2026-08-05

### Changed
- **AI Documentation**: Modularized package documentation and generated `ai-mcp.json` resource definitions alongside updated `ai-description.md` and `ai-types.md`.

## [1.8.3] - 2026-08-01

### Changed
- **Documentation**: Updated `ai-doc.md` and `ai-doc.ru.md` with explicit class method sorting order guidelines (`get/set`, `is/has`, `get.../set...`, `add/remove`, `update/reset`, sorted alphabetically within subgroups).

## [1.8.2] - 2026-07-31

### Changed
- **Package Metadata**: Standardized package exports and AI documentation files (`ai-description.md`, `ai-types.md`).

## [1.8.1] - 2026-07-31

### Added
- **ErrorCenter / ErrorCenterHandler**: Introduced `isConsole` property and `setIsConsole` method across `ErrorCenterHandler`, `ErrorCenterInstance`, and `ErrorCenter` to allow toggling or filtering console error logging via boolean or callback function `(cause: ErrorCenterCauseItem) => boolean`.
- **errorCenterTypes**: Exported `ErrorCenterHandlerIsConsole` and `ErrorCenterHandlerIsConsoleCallback` type definitions.

### Changed
- **errorCenterTypes**: Renamed `src/types/errorCenter.ts` to `src/types/errorCenterTypes.ts` to adhere to the project `*Types.ts` file naming standard.
- **ErrorCenterHandler**: Refactored `toConsole` method to utilize `executeFunction` utility for evaluating `isConsole` and streamlined return control flow.
- **Documentation**: Updated `ai-doc.md` and `ai-doc.ru.md` with guidelines enforcing the use of primitive helper functions (`isFunction`, `executeFunction`, `isFilled`, etc.).

### Fixed
- **sortList**: Fixed `ReferenceError: 'Intl' is not defined` in environments without `Intl` support (like the Figma plugin sandbox) by lazily instantiating `Intl.Collator` inside the function scope instead of the module's global scope, and implementing a safe fallback to `String.prototype.localeCompare`.

## [1.8.0] - 2026-07-25

### Added
- **domContentLoaded**: Introduced `domContentLoaded` DOM helper function to safely execute callbacks once the DOM is loaded, with comprehensive unit tests (`domContentLoaded.test.ts`).
- **toNumberPositive**: Introduced `toNumberPositive` utility function to convert inputs to positive finite numbers (`> 0`) or return a default fallback (`0`), with unit tests (`toNumberPositive.test.ts`).
- **sortList**: Introduced `sortList` standalone utility function for multi-column array sorting by property paths, directions (`'asc'`, `'desc'`), or custom comparison functions using locale-aware `Intl.Collator`.
- **sortTypes**: Added `SortDir`, `SortColumnItem`, and `SortFunction` type definitions, extending `SortColumnItem` to allow optional `dir` and `column` properties for 3-state sorting cycles (`asc` -> `desc` -> `undefined`).
- **getRandomItem**: Introduced a new `getRandomItem` utility function to safely retrieve a random element from arrays, objects, or primitive values, returning `undefined` when empty or missing, with full bilingual JSDocs.
- **Tests**: Added unit test suites for `sortList` (`sortList.test.ts`), `getRandomItem` (`getRandomItem.test.ts`), `domContentLoaded` (`domContentLoaded.test.ts`), and `toNumberPositive` (`toNumberPositive.test.ts`).

## [1.7.1] - 2026-07-14

### Changed
- **ApiInstance**: Refactored URL generation to use a protected `geo` (`GeoInstance`) field initialized via `Geo.getObject()`, calling instance-level methods instead of static `Geo` class methods.
- **ServerStorage**: Added an optional `storageList` parameter to `set()` and forwarded the resolved storage block from `get()` to prevent resolving the storage context multiple times.

## [1.7.0] - 2026-07-11

### Added
- **getLast**: Introduced a new `getLast` utility function to safely retrieve the last element from arrays or objects, with full bilingual JSDocs.
- **Tests**: Created a comprehensive unit test suite (`getLast.test.ts`) to validate last-element extraction across multiple data types.

## [1.6.2] - 2026-07-06

### Changed
- **Documentation**: Updated AI documentation and developer guides (`ai-doc.md`, `ai-doc.ru.md`) with explicit rules for structuring, exporting, and managing types, interfaces, enums, and API schemas (specifically mandating the use of `@effect/schema` when available in project dependencies).

## [1.6.1] - 2026-07-04

### Changed
- **Build System**: Corrected the `types` and `exports` mapping paths in `package.json` from `dist/src/library.d.ts` to `dist/library.d.ts`.

## [1.6.0] - 2026-07-03

### Added
- **isMetaKey**: Introduced `isMetaKey` utility function to detect active modifier key presses (`metaKey`, `altKey`, `ctrlKey`) in KeyboardEvent objects.
- **Tests**: Created a comprehensive test suite `isMetaKey.test.ts` to verify modifier key detection.

## [1.5.0] - 2026-07-02

### Added
- **GeoUnit**: Introduced a new isomorphic class `GeoUnit` for localized unit formatting and automatic conversions (e.g. converting and formatting Celsius to Fahrenheit, grams to ounces, meters to feet) for customary unit systems (US, Myanmar, Liberia, UK).
- **Tests**: Created a comprehensive test suite `GeoUnit.test.ts` to verify unit translation and formatting across multiple locales.

### Changed
- **geoTypes**: Standardized `GeoItem['unit']` property types in `geoTypes.ts` to use exact Unicode CLDR unit names.

## [1.4.4] - 2026-06-27

### Added
- **ErrorCenterHandler**: Introduced `callbacks` list and `addCallback(callback)` method to register callback functions that are executed on every triggered error.
- **ErrorCenterInstance**: Added `addCallback(callback)` instance method to register global error callbacks.
- **ErrorCenter**: Added static `addCallback(callback)` helper to simplify the registration of global error callbacks.
- **Tests**: Added comprehensive unit tests in `ErrorCenterHandler.test.ts`, `ErrorCenterInstance.test.ts`, and `ErrorCenter.test.ts` to verify the execution of global callbacks.

## [1.4.3] - 2026-06-25

### Changed
- **GeoInstance**: Refactored the `findLanguage` helper to safely resolve custom language overrides from the location code (e.g. `'en-VN'`) by looking up and validating the existence of matching languages via `getByLanguage`, falling back to the country's default language if not found.
- **GeoInstance**: Updated both the `constructor` and `set()` methods to consistently resolve active language state via the updated `findLanguage` helper.

## [1.4.2] - 2026-06-25

### Added
- **Api**: Added request wrapper support via a custom `wrapper` callback configuration option in both `ApiConfig` and `ApiFetch`, enabling developer interception or custom wrapping of the fetch request lifecycle.
- **Tests**: Added comprehensive unit tests for request wrapping options on both instance-level and individual request-level.

## [1.4.1] - 2026-06-23

### Added
- **GeoFlag**: Added language-specific metadata lookup and filtering methods:
  - `getLanguage(code)`: Looks up language details and its flag icon.
  - `getListLanguage(codes)`: Retrieves a list of unique languages without country duplicates.
  - `getNationalLanguage(codes)`: Retrieves localized (national) language names.
- **geoTypes**: Extended `GeoFlagItem` type definition with `languageCode` and `countryCode` properties.

## [1.4.0] - 2026-06-22

### Added
- **UrlInstanceAbstract**: Created base abstract class managing shared reactive state properties and methods (`data`, `watch`, `block`, `time`, `get()`, `set()`, `addWatch()`, `removeWatch()`, `reload()`, `initData()`, `makeWatch()`) for URL-based state instances.
- **UrlItem**: Added `getParams()` to parse URL parameters into an object with type transformations, and `setParams(params)` to replace and filter empty, null, or undefined parameters.
- **UrlItem**: Added comprehensive unit tests in `UrlItem.test.ts` for verifying parameter retrieval and mutation logic.

### Changed
- **HashInstance**: Refactored to extend `UrlInstanceAbstract`, inheriting all core state management properties and handlers.
- **QueryInstance**: Refactored to extend `UrlInstanceAbstract` and delegate query parameter reading/writing to `UrlItem.getParams()` and `UrlItem.setParams()`, ensuring SSR compatibility.

### Fixed
- **QueryInstance**: Updated `QueryInstance.test.ts` to run under the `jsdom` test environment, fixing `window is not defined` execution errors, and enhanced mocking setup.

## [1.3.15] - 2026-06-19

### Added
- **GeoInstance**: Introduced `getLocationCountry(): string` and `getLocationLanguage(): string` methods to directly retrieve country and language codes from the current location string.
- **Geo**: Added static `getLocationCountry()` and `getLocationLanguage()` wrappers.
- **geoTypes**: Extended `GeoItemFull` interface to include `location`, `locationCountry`, and `locationLanguage` properties.

### Changed / Improved
- **GeoInstance**: Refactored `toFull` helper to populate `location`, `locationCountry`, and `locationLanguage` fields dynamically on the resolved `GeoItemFull`.
- **GeoInstance**: Re-arranged matching logic order in `getByCode` to prioritize country matching (`getByCountry`) before language matching (`getByLanguage`).
- **GeoInstance**: Updated `toStandard` method signature to accept an optional `language` override.

### Fixed
- **Tests**: Adjusted `Geo.test.ts` and `GeoIntl.test.ts` fallback expectations to align with the country-first matching behavior (e.g. `'en-VN'` resolving to `vi-VN` / country `'VN'`).
- **Tests**: Fixed `UrlItem.test.ts` `getInstance` tests to follow the correct argumentless static `UrlItem.getInstance()` API signature.

## [1.3.11] - 2026-06-18


### Changed / Improved
- **ErrorCenterHandler**: Integrated server-side error stack tracing (`console.trace`) when logging causes in non-browser (SSR) environments.

## [1.3.10] - 2026-06-17

### Fixed
- **GeoInstance**: Cleaned up internal debug console logs from `getItem` and `getCookie` methods.

## [1.3.9] - 2026-06-17

### Changed / Improved
- **GeoInstance**: Extended `setValueDefault` to accept functional callbacks: `code?: string | (() => string)`. Dynamic resolution via `executeFunction` is performed when fallback to the default code occurs.
- **Geo**: Updated static `setValueDefault` signature to accept a function parameter `string | (() => string)`.

## [1.3.8] - 2026-06-16

### Added
- **UrlItem**: Introduced a new isomorphic utility class for parsing, inspecting, and modifying URLs. It provides read-only getters for standard URL parts (`href`, `protocol`, `pathname`, `hash`, etc.), a single `set()` method to update the URL value, and a static `getInstance()` method to retrieve a request-isolated instance from `ServerStorage`.
- **Tests**: Created a comprehensive test suite `UrlItem.test.ts` to verify parsing fallbacks in SSR/DOM environments, property values, and `getInstance` request-isolation behavior.

## [1.3.7] - 2026-06-16

### Added
- **Geo**: Added static `setValueDefault` method to configure the default country/language code.

### Changed / Improved
- **GeoInstance**: Updated `setValueDefault` to dynamically re-evaluate and update the active location, item, and language properties when a new default code is assigned.

## [1.3.6] - 2026-06-16

### Added
- **GeoInstance**: Integrated cookie storage persistence/hydration fallback: now attempts to retrieve the geo code from the `ui-geo-code` cookie (via `UI_GEO_COOKIE_KEY`) during initialization if DOM storage is unavailable.

### Changed / Improved
- **GeoInstance**: Refactored `findLocation()` to extract DOM-specific checks into `findLocationDom()`, improving architecture and separation of concerns.
- **GeoInstance**: Updated `set()` to store the updated geo code in the cookie when `save = true`.
- **ApiHeaders**: Fixed and updated unit tests in `ApiHeaders.test.ts` to align with the normalized lowercase HTTP header key merging behavior.

## [1.3.5] - 2026-06-05

### Changed / Improved
- **Maintenance**: Version bumped to `1.3.5` to synchronize package updates across the workspace.

## [1.3.4] - 2026-06-05

### Added
- **GeoFlag**: Updated `GeoFlag.getList()` and `GeoFlag.getNational()` methods to accept an optional `sort` parameter (defaulting to `true`) for alphabetical sorting.

## [1.3.3] - 2026-06-02

### Changed / Improved
- **Maintenance**: Version bumped to `1.3.3` to align with monorepo release updates.

## [1.3.2] - 2026-05-27

### Changed / Improved
- **ApiHeaders**: Normalized HTTP header key merging to enforce lowercase keys (e.g. `content-type`), preventing duplicate casing mismatches.

## [1.3.1] - 2026-05-25

### Changed / Improved
- **Maintenance**: Incremented version to `1.3.1` to align with monorepo release updates.

## [1.3.0] - 2026-05-25

### Added
- **`getLength`**: Introduced a new `getLength` utility function to determine the length/size of strings, arrays, Maps, Sets, and objects reactively and safely, accompanied by complete bilingual JSDocs.
- **Tests**: Created a comprehensive unit test suite (`getLength.test.ts`) to validate length computation across all supported data types.

### Changed / Improved
- **Build System**: Added `ui-priority: 100` attribute to `package.json` to facilitate prioritized build sorting of foundational libraries.

## [1.2.11] - 2026-05-25

### Changed / Improved
- **Tests**: Configured the vitest runner command to execute with `NODE_OPTIONS="--no-webstorage"` in `package.json` to prevent environment-related web storage warnings.

## [1.2.10] - 2026-05-24

### Added
- **isTab**: Introduced `isTab` utility function to reliably detect Tab key presses across different browser environments by checking `key`, `code`, and `keyCode`.
- **isTab**: Added comprehensive unit tests in `src/functions/__tests__/isTab.test.ts` to verify tab-detection behavior under multiple key configurations.

### Changed / Improved
- **isInput**: Refactored `isInput` helper to correctly return `false` for elements with `readonly` or `disabled` attributes.
- **getKey**: Updated return type of `getKey` helper function to return `string | number | undefined` instead of forcing a strict `string`.
- **ErrorCenter**: Enhanced `ErrorCenterCauseItem` type inside `errorCenter.ts` with generic parameter support (`ErrorCenterCauseItem<D = any>`) to support strictly-typed structures for error cause detail records.
- **Maintenance**: Excluded auto-generated AI description files from package assets, standardized type outputs and version bumped to `1.2.10`.

## [1.2.5] - 2026-05-17

### Changed / Improved
- **AI Integration**: Updated the library's descriptive context (`ai-description.txt`) to better emphasize its isomorphic SSR architecture, centralized error management capabilities (`ErrorCenter`), and context-isolated storage abstractions.
- **AI Types**: Regenerated and expanded `ai-types.txt` to correctly map the recently introduced type architectures, including `ApiErrorStorageItem`, `ApiHeadersValue`, `ApiDefaultValue`, and updated Open Graph / Twitter Card meta tag enums. This ensures AI assistants have an accurate and up-to-date understanding of the core functional library.

## [1.2.4] - 2026-05-16

### Added
- **ApiError**: Introduced a comprehensive system for centralized API error identification and management, including `ApiError` (static utility), `ApiErrorStorage` (manager), and `ApiErrorItem` (data wrapper).
- **ApiError**: Added a static `add()` helper to simplify the registration of new error patterns directly through the primary utility class.

### Changed / Improved
- **ApiInstance**: Integrated the new error handling system into the core request lifecycle. It now automatically identifies errors during failed requests and passes structured error data to downstream handlers.
- **ApiDataReturn**: Enhanced response processing to support the new error system. It now automatically extracts error metadata (code, message) from nested error objects and attaches the identified `ApiErrorItem` to the final result.
- **Api**: Updated the main API overview documentation to include detailed sections on Status tracking and Error identification.
- **Documentation**: Completed a full multilingual documentation cycle (EN, RU, VI) for the `ApiError` system and updated the core `Api` documentation to reflect new capabilities.
- **Types**: Standardized `setHeaders` and `setRequestDefault` in `ApiInstance` to use the new named types for better consistency.

## [1.2.3] - 2026-05-16

### Added
- **Api**: Enhanced `setHeaders` method to support dynamic header resolution via a callback function. These headers are now re-evaluated on every request, allowing for reactive updates like fresh authentication tokens.
- **Api**: Added support for dynamic evaluation of default request data (`setRequestDefault`) via callback functions, enabling reactive query parameters.
- **Types**: Introduced `ApiHeadersValue` type and standardized the use of `ApiDefaultValue` across `ApiConfig`, `ApiFetch`, and core API classes for better consistency and maintainability.

## [1.2.2] - 2026-05-16

### Changed / Improved
- **Cookie**: Refined `getInstance` static method with explicit return type and type casting for better TypeScript compatibility.
- **Api**: Improved formatting of `ApiDataItem` type definition for better readability.
- **Maintenance**: Updated package versioning and synchronized with the new monorepo build and publish orchestration system.

## [1.2.0] - 2026-05-14

### Added
- **Functions**: Added `getFirst` utility function to safely retrieve the first element from arrays or objects, providing consistent behavior for various data structures with full TypeScript support.

### Changed / Improved
- **Dependencies**: Integrated `@dxtmisha/media` into `peerDependencies` to ensure better compatibility with media-related utilities.
- **Build System**: Optimized the build configuration by simplifying export maps and standardizing type definition paths within the distribution.
- **Maintenance**: Standardized internal scripts and performed general cleanup of obsolete type definitions and exported files.

## [1.1.8] - 2026-05-12

### Added
- **Api**: Added `isLocalhost()` static method to check if the environment is localhost.
- **Api**: Added static wrappers for `getOrigin()`, `setOrigin()`, and `getHydrationScript()`.
- **Api**: Added automatic URL replacement for localization markers: `{locale}`, `{country}`, and `{language}`.

### Changed / Improved
- **Api**: Updated `setConfig()` to include `origin` and `devMode` support.
- **Api**: Modernized request timeout logic to use `AbortSignal.timeout` when available.
- **Documentation**: Comprehensive update of the `Api` documentation across all supported languages (RU/EN/VI).
- **Tests**: Expanded unit tests for the `Api` class to ensure full coverage of static methods.

## [1.1.6] - 2026-05-08

### Added
- **ApiResponse**: Added `emulatorAsync()` method for synchronous response emulation.
- **Meta**: Added `setSuffix()` and `getSuffix()` for managing page title suffixes.
- **Meta**: Added `htmlTitle()` for generating HTML-safe title strings.

### Changed / Improved
- **Api**: Refactored `ApiInstance` and `makeQuery` for more explicit base path handling (`pathToApi`).
- **Api**: Improved SSR hydration stability and internal emulation logic.
- **MetaManager**: Optimized `set()` method to avoid redundant updates when content is identical.
- **getElementId**: Simplified ID generation logic by removing the `id-server-` prefix from server-side IDs.
- **Documentation**: Completed a massive bilingual (EN/RU) JSDoc overhaul for all functions and classes.
- **Tests**: Added unit tests for `ApiResponse.emulatorAsync` and improved general test coverage.

## [1.1.5] - 2026-04-26

### Added
- **Api**: Added `setOrigin()` and `getOrigin()` methods for managing the protocol and domain of the base URL.
- **Api**: Added `setConfig()` method for bulk configuration of API settings.
- **Api**: Added support for `endResetLimit` in `ApiFetch` to control recursive retries via `setEnd`.
- **Api**: Added support for jittered retry delays to prevent request thundering herds.
- **ServerStorage**: Added `remove()` method for deleting items from storage.
- **ServerStorage**: Added `setErrorStatus()` method to toggle visibility of context-missing errors.

## [1.1.4] - 2026-04-25

### Added
- **Meta**: Added `htmlTitle()` method to `Meta`, `MetaStatic`, and `MetaManager` classes for generating HTML-safe title strings.

### Changed / Improved
- **MetaManager**: The `toHtml()` method now excludes the `<title>` tag, allowing for more flexible title management via `htmlTitle()`.
- **Package**: Added `CHANGELOG.md` to the list of files included in the package distribution.

## [1.1.3] - 2026-04-24

### Added
- **ResumableTimer**: Added a new class for managing timers with pause and resume functionality.
- **ApiDataReturn**: Implemented a class for standardizing API responses with support for descriptions and texts.
- **MetaStatic**: Added a class for managing static meta-data.
- **Datetime**: Added functionality for working with dates and times.
- **Translate**: Implemented a localization and translation system.
- **GeoInstance**: Added an instance for advanced geolocation data handling.
- **ApiHydration**: Added support for API data hydration for SSR.
- **StorageCallback**: Added a callback mechanism for tracking storage changes.
- **New Functions**:
  - `getCurrentTime` — returns the current time.
  - `getArrayHighlightMatch` — searches for and highlights matches in arrays.

### Changed / Improved
- **Refactoring**: Major refactoring of the `functional-basic` package to improve architecture.
- **SSR**: Adapted the API and related modules for full Server-Side Rendering support.
- **API**:
  - Improved the core `Api` class.
  - Refined `ApiCache` and caching systems.
- **Cookie**:
  - Completely redesigned the Cookie handling mechanics, including `CookieBlock` and `CookieStorage`.
  - Added `getListenerRaw` support to `CookieStorage.init()` for initializing from raw cookie strings (essential for SSR).
  - Extracted cookie parsing and formatting logic into protected `parse()` and `format()` methods.
  - Expanded `CookieOptions` to support modern attributes: `path`, `domain`, `secure`, `httpOnly`, and `partitioned` (CHIPS).
  - Updated `setListener` signature to include the fully formatted cookie string as a third parameter, facilitating easier SSR header management.
- **Function Optimization**:
  - `getSearchExp` and `getSeparatingSearchExp` — refined search mechanisms.
  - `getRequestString` — improved query string generation.
  - `addTagHighlightMatch` — optimized tag highlighting.
  - `applyTemplate` — expanded template support.
  - `forEach`, `frame`, `blobToBase64`, `getElementId` — technical improvements and optimization.

### Fixed
- **Testing**: Fixed and updated all unit tests (`vitest`) for stability and coverage.
- **Geo**: Fixed logic errors in geolocation functions and their tests.
- Fixed type definition errors and minor bugs in core functions.

### Documentation
- **JSDoc**: Completed a full revision and standardization of JSDoc comments for all classes and functions.
- **ServerStorage**: Added detailed descriptions of methods and operating principles.
- Updated `ApiDataReturn` documentation.
