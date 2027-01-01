# Changelog

All notable changes to this project will be documented in this file.

## [1.3.1] - 2027-01-01

### Added
- **License notices**: Attribution and licenses of the bundled assets in `licenses/`, included in the package.

## [1.3.0] - 2027-01-01

### Added
- **Currency symbols**: `currencySymbolList` and its types.
- **Geo metadata**: region, hemisphere and climate belt for all countries in `geo.json`.

## [1.2.0] - 2026-11-30

### Added
- **Kosovo (`XK`) Flag & Geographical Data**:
  - Added `XK.svg` (`src/assets/flags/XK.svg`), exported `XkSvg` in `src/flags.ts`, updated the `flags.webp` sprite sheet and `src/styles/flags.css` coordinates.
  - Added the `XK` country, language, timezone, dial code (`+383`), and phone mask entry in `src/media/geo.json`.

### Changed
- **Phone Masks & Shared-Prefix Territories (`src/media/geo.json`)**:
  - Expanded phone number mask definitions for `AT`, `DE`, `FI`, `IE`, `IT`, `LU`, and `SE`.
  - Added `"phoneWithinSkip": true` for shared-prefix territories (`AX`, `BQ`, `GG`, `IM`, `JE`, `KZ`).
- **Review Registry**: Renamed `temp.md` to `ai-review.md`.

## [1.1.2] - 2026-11-08

### Added
- **`MediaFile` Enhancements (`src/classes/MediaFile.ts`)**:
  - Added support for `Blob` instances (`fileOrExtension: File | Blob | string`), `blob` getter, and `isBlobInput()` type guard.
  - Added support for `Data URL` (`data:`) and `Blob URL` (`blob:`) inputs with `isDataUrl()`, `isBlobUrl()`, and `isUrl()` checker methods, including automatic MIME extraction from Data URL headers.
  - Added category and group checker methods covering all 16 media classifications: `isCategoryGroup()`, `isConfig()`, `isDatabase()`, `isExecutable()`, `isFolder()`, `isFont()`, `isSystem()`, `isText()`, and `isVector()`.
  - Added lazy instance memoization (`extensionCache`, `extensionsCache`, `itemCache`, `nameCache`, `rawMimeCache`, `rawStringCache`) and `reset(): this` method to clear cached values.
  - Added safe URI percent-decoding for extracted file names via `toDecoded()` and MIME normalization via `toMime()`.
- **`MediaFiles` Enhancements (`src/classes/MediaFiles.ts`)**:
  - Added `isMime(mime)` method to validate registered MIME types and prevent MIME strings containing `'/'` from being misidentified as file paths in `isLink()`.
  - Added lazy `Map` indexing (`categoryMap`, `codeMap`, `extensionMap`, `mimeMap`) and cached `neutralItem` (`Readonly<MediaFileItem>`) for $O(1)$ catalog lookups (`findByCode`, `findByExtension`, `findByMime`, `initCategory`, `toCategory`).
- **`MediaFileIcon` Enhancements (`src/classes/MediaFileIcon.ts`)**:
  - Added `remove(code)` and `reset()` methods for managing registered custom icons.
  - Added hierarchical custom icon fallback in `find(item)` resolving by `code` -> `extensions` -> `mime` -> `category` with an $O(1)$ `hasCustomIcons` fast-path guard.
- **File Types (`src/types/fileTypes.ts`)**:
  - Added `MediaFileCategoryOrCode` and conditional `MediaFileItemReturn<T>` types.
- **Quality & Code Review Registry (`temp.md`)**:
  - Completed full architectural, security, and SSR code review across all 17 package entities (`src/media/`, `src/functions/`, `src/classes/`) and recorded verified entities in `temp.md`.

### Changed
- **`MediaFileIcon` Hardening**:
  - Switched internal icon storage (`iconList`) to a prototype-isolated dictionary (`/* #__PURE__ */ Object.create(null)`) with `Object.hasOwn` checks and a `Readonly<MediaFileIcons>` `icons` getter returning a defensive copy.
  - Enabled fluent method chaining (`typeof MediaFileIcon`) on `add()`, `addList()`, and `reset()`.
  - Enhanced `toCode(code)` to strip MIME parameters (`;...`) and leading/trailing dots and whitespace.
  - Updated `toItem(item)` with generic `MediaFileItemReturn<T>` return typing and deep cloning of the `extensions` array.
- **`MediaFiles` Return Types & Immutability**:
  - Tightened `MediaFiles.get()` and `MediaFiles.getNeutral()` return types to non-nullable `MediaFileItem`, and updated `MediaFiles.getList()` to enrich all returned items via `MediaFileIcon.toItem()`.
- **`fileList` Catalog Deduplication (`src/media/fileList.ts`)**:
  - Consolidated duplicate extension and MIME mappings (`csv`/`tsv`, `folder-zip`, `jpg`, `spreadsheet`, `table`, `txt`) to ensure deterministic $O(1)$ lookup priority.

## [1.1.1] - 2026-11-07

### Changed
- **Phone Trunk Prefixes (`geo.json`)**:
  - Removed redundant `"phoneWithin": "1"` from NANP (`+1`) and Pacific countries and territories (`US`, `CA`, `AG`, `AI`, `AS`, `BB`, `BM`, `BS`, `DM`, `DO`, `FM`, `GD`, `GU`, `JM`, `KN`, `KY`, `LC`, `MH`, `MP`, `MS`, `PR`, `SX`, `TC`, `TT`, `VC`, `VG`, `VI`) where the domestic trunk prefix `'1'` matches the international country code or uses default `'*'` mask placeholders.

## [1.1.0] - 2026-11-05

### Added
- **ISO 3166-1 Geographical Dataset (`geo.json`)**:
  - Added 16 territories with full geographical and phone metadata (`AX`, `BL`, `BQ`, `BV`, `CC`, `CX`, `EH`, `GG`, `GP`, `HM`, `IM`, `MF`, `PM`, `PN`, `PR`, `SJ`) to achieve a 1-to-1 match with `GeoFlag.flags` (246 entries total).
  - Added `"countryAlternative": ["IC"]` to `ES` (Spain) for Canary Islands resolution.
  - Added `languageAlternative` mappings for common BCP 47 and legacy ISO 639-1 language codes:
    - `NO` (Norway): `["nb", "nn"]` (Norwegian Bokmål and Nynorsk).
    - `PH` (Philippines): `["fil"]` (Filipino).
    - `ID` (Indonesia): `["in"]` (legacy Indonesian code).
    - `IL` (Israel): added `"iw"` to `["il", "iw"]` (legacy Hebrew code).
  - Added `nameFormat` configurations (`"lf"` for `CN`, `HK`, `HU`, `JP`, `KH`, `KP`, `KR`, `MN`, `MO`, `TW`; `"lsf"` for `BY` and `VN`).
  - Expanded `CA` (Canada) `phoneMask` list with all 56 regional NANP area codes (including `+1-622-***-****`) for accurate distinction from `US` (`+1`).

### Changed
- **Language Standardization & Primary Block Ordering (`geo.json`)**:
  - Replaced 3-letter ISO 639-3 language codes (`crs`, `gil`, `niu`, `pau`, `pis`, `tet`, `tkl`, `tvl`, `wls`) with standard 2-letter ISO 639-1 codes (`en`, `fr`, `pt`) across `CK`, `KI`, `NF`, `NU`, `PW`, `SB`, `SC`, `TK`, `TL`, `TV`, `WF`, and updated `VA` to `"language": "it"` with `"languageAlternative": ["la"]`.
  - Updated `ZA` (South Africa) primary language to `"en"` with `"languageAlternative": ["zu", "af", "xh"]`.
  - Moved 6 countries with unique primary languages (`ER`, `GL`, `IN`, `MW`, `NR`, `SI`) into the primary language block (Block 1) and sorted both blocks consistently (preserving `GP` before `BL` and `MA` before `EH` for shared phone prefix priority).
- **Timezones (`zone`) & First Day of Week (`firstDay`)**:
  - Replaced all `"firstDay": null` values with valid CLDR weekday codes (`"Mo"`, `"Su"`, `"Sa"`) across all 246 entries.
  - Updated `zone` identifiers to canonical IANA timezone names (e.g. `Europe/Kyiv`, `America/Nuuk`, `Asia/Kolkata`, `Asia/Yangon`, `Asia/Kathmandu`, `Asia/Ho_Chi_Minh`, `Atlantic/Faroe`) and specific country timezones (`Europe/Sarajevo`, `Europe/Zagreb`, `Europe/Podgorica`, `Europe/Skopje`, `Europe/Ljubljana`, `Europe/Vaduz`, `Europe/San_Marino`, `Europe/Vatican`, `Africa/Lusaka`, `Africa/Harare`, etc.).
- **Phone Codes (`phoneCode`), Trunk Prefixes (`phoneWithin`), and Masks (`phoneMask`)**:
  - Standardized NANP (`+1-XXX`) territories with full area codes in `phoneCode` and `"phoneWithin": "1"`.
  - Added `phoneWithin` national trunk prefixes (`"0"`, `"1"`, `"8"`, `"06"`) and updated `phoneMask` definitions across all 246 entries according to current ITU-T E.164 numbering plans (including 10-digit `CI`, 9-digit `CM` and `GN`, 8-digit `PF`, `KZ` `+7-6`/`+7-7` mobile/landline ranges, `YT` `+262-*****-****`, and multi-length masks).
  - Standardized property ordering across all objects in `geo.json` and simplified single-element `phoneMask` arrays to string literals.

### Removed
- **Deprecated / Non-Flag Territory Entries (`geo.json`)**:
  - Removed standalone `AN`, `IC`, and `XK` entries (migrating `AN` and `IC` into `countryAlternative` under `CW` and `ES`).

## [1.0.0] - 2026-10-29

### Added
- **`MediaSocialNickname` Class**:
  - Implemented static utility class for formatting and resolving social network nicknames and platform handles (`MediaSocialNickname.get`).
  - Added support for platform-specific prefix handles (e.g. `'@username'` for Telegram/Instagram, `'u/username'` for Reddit).
  - Added extraction and sanitization of handles from full profile URLs, raw usernames, partial paths, or numeric values.
  - Added automated prevention of duplicate prefix symbols and strict filtering of dangerous protocol schemes (`javascript:`, `data:`, `vbscript:`).
  - Added protected `toClean(value, nicknameClear)` method using capture groups and regular expressions.
- **`MediaSocialUrl` Class**:
  - Implemented static utility class for generating canonical social profile URLs from usernames or partial handles (`MediaSocialUrl.get`).
  - Added `replacePrefix` integration avoiding duplicated domain prefixes when input already contains full URLs.
  - Added support for platform suffixes, query parameters, and hash fragments preservation.
- **`MediaSocialValue` Class**:
  - Implemented static utility class for parsing profile URLs and inputs to extract clean usernames (`MediaSocialValue.get`).
  - Added `getByItem(item, url)` method for direct value extraction using an already resolved configuration item to eliminate duplicate lookup overhead.
  - Added stripping of protocols, domains, ports, query parameters, hash fragments, prefix patterns (`prefixClear`), suffixes, trailing slashes, and leading `@` symbols.
- **`MediaSocials` Class**:
  - Implemented centralized metadata catalog and lookup utility (`get`, `getList`, `find`).
  - Added lazy in-memory `Map` cache indexing by social network code for fast O(1) retrieval.
  - Added automatic enrichment of returned items with registered custom icons via `MediaSocialIcon`.
- **`MediaSocialIcon` Class**:
  - Implemented prototype-isolated in-memory registry (`Object.create(null)`) for custom social SVG icons (`icons`, `has`, `get`, `add`, `addList`, `remove`, `reset`, `toItem`).
  - Added fluent method chaining for `add`, `addList`, and `reset`.
  - Added fast-path O(1) check using `hasCustomIcons`.
- **Standalone Utility Functions**:
  - `isDangerousProtocol`: detects and rejects dangerous URL schemes (`javascript:`, `data:`, `vbscript:`).
  - `isUrlPrefix`: tests whether a URL string starts with a configured prefix pattern.
  - `replacePrefix`: safely replaces URL prefixes without duplicate protocol or domain prefixes.
  - `toClear`: safely cleans and trims string inputs with nullish guards.
  - `toLower`: normalizes URL protocol and domain to lowercase while preserving user case in path and handle.
- **Metadata & Types**:
  - Added `nickname?: string` and `nicknameClear?: RegExp` fields to `InputSocialItem` in `socialTypes.ts`.
  - Added platform-specific `nicknameClear` regular expressions for 29 social network configurations in `socialList.ts`.
- **Storybook Documentation**:
  - Added comprehensive multilingual MDX documentation in English, Russian, and Vietnamese for all new classes (`MediaSocial`, `MediaSocialIcon`, `MediaSocialNickname`, `MediaSocialUrl`, `MediaSocialValue`, `MediaSocials`) and utility functions (`isDangerousProtocol`, `isUrlPrefix`, `replacePrefix`, `toClear`, `toLower`).
- **Unit Tests**:
  - Added complete unit test suites covering all branches, edge cases, and SSR compatibility for all new classes and utility functions (571 tests total).

### Changed
- **`MediaSocial` Architecture Decomposition**:
  - Decomposed monolithic social logic into dedicated single-responsibility classes: `MediaSocials` (catalog), `MediaSocialIcon` (custom icons), `MediaSocialNickname` (handles), `MediaSocialUrl` (profile URLs), and `MediaSocialValue` (handle extraction).
  - Re-exported facade methods on `MediaSocial`: `getNickname`, `getUrl`, `getValue`, `get`, `getList`, `addIcon`, and `addIcons`.
  - Re-exported `MediaSocialNickname`, `MediaSocialUrl`, and `MediaSocialValue` from `src/library.ts` (keeping `MediaSocials` and `MediaSocialIcon` internal to the package).

## [0.8.1] - 2026-10-04

### Added
- **Named SVG Asset Exports**:
  - Re-exported all individual country flag SVG components (`AdSvg`, `AeSvg`, `RuSvg`, `UsSvg`, etc. — 250 flags) from `src/flags.ts` (`@dxtmisha/media/flags`).
  - Re-exported all individual file icon SVG components (`fileIcon7z`, `fileIconPdf`, `fileIconZip`, etc. — 87 icons) from `src/files.ts` (`@dxtmisha/media/files`).
  - Re-exported all individual social media icon SVG components (`socialIconTelegram`, `socialIconGithub`, `socialIconVk`, etc. — 35 icons) from `src/socials.ts` (`@dxtmisha/media/socials`).

### Changed
- **Tree-Shaking & Optimization**:
  - Added `"sideEffects": ["*.css", "**/*.css"]` to `package.json`, marking all JavaScript/TypeScript modules as pure for bundlers.
  - Replaced enum member accesses (`MediaFileCategory.*`, `MediaFileGroup.*`, `InputSocialType.*`) with direct string literals in `fileList.ts`, `socialList.ts`, and `socials.ts` (`socialIcons` keys), eliminating runtime enum object evaluation during module initialization.

## [0.8.0] - 2026-09-28

### Added
- **`MediaFile` Class**:
  - Implemented `MediaFile` class for working with file configurations, resolving names (`name`), extensionless base names (`baseName`), lowercase extensions (`extension`), categories (`category`), groups (`group`), MIME types (`mime`), metadata items (`item`), and SVG icons (`icon`).
  - Added support for native browser `File` instances (`fileOrExtension: File | string`), with `file` getter and `isFileInput()` type guard.
  - Added optional `mimeType?: string` constructor parameter with automatic MIME detection from `file.type`.
  - Added automatic file extension resolution from `rawMime` when the file name lacks an extension dot.
  - Added built-in category and group checker methods: `isArchive()`, `isAudio()`, `isCategory()`, `isCode()`, `isDocument()`, `isImage()`, `isNeutral()`, `isPresentation()`, `isStandard()`, `isTable()`, and `isVideo()`.
  - Added `extensions` getter returning supported format extensions.
- **`MediaFiles` Class**:
  - Added dedicated static utility class for file path validation and metadata registry lookups (`isLink`, `get`, `getByCategory`, `getByMime`, `findByMime`, `getList`, `getNeutral`).
  - Enhanced `find()` lookup supporting format codes, `extensions` alias arrays, and fallback to MIME types.
- **`MediaFileIcon` Class**:
  - Added specialized registry class for storing and applying custom file icons (`icons`, `has`, `get`, `add`, `addList`, `toCode`, `toItem`).
- **File Icons Asset Library & Metadata**:
  - Added 85 vector SVG file icons in `src/assets/files/` and centralized `fileList` registry.
  - Added `MediaFileCategory` and `MediaFileGroup` enum classifications with neutral and category-level fallbacks.
  - Added canonical IANA `mime` definitions and multi-extension `extensions` arrays across standard formats in `fileList` and `MediaFileItem` type.
  - Added dedicated tree-shakeable entry point `src/files.ts` (`@dxtmisha/media/files`) with `fileIcons` dictionary and `registerFileIcons` helper.
- **Social Media Icons Asset Library**:
  - Added 35 official vector SVG icons in `src/assets/socials/` with standardized dimensions and brand colors for all supported platforms (`alipay`, `baidu`, `dingtalk`, `discord`, `douyin`, `dzen`, `facebook`, `github`, `gitlab`, `habr`, `instagram`, `line`, `linkedin`, `medium`, `messenger`, `ok`, `pinterest`, `qq`, `reddit`, `skype`, `snapchat`, `telegram`, `tiktok`, `tumblr`, `twitter`, `viber`, `vk`, `wechat`, `weibo`, `whatsapp`, `x`, `xiaohongshu`, `youtube`, `zalo`, `zhihu`).
  - Added dedicated tree-shakeable entry point `src/socials.ts` (`@dxtmisha/media/socials`) with `socialIcons` dictionary and `registerSocialIcons` helper.
- **Storybook Documentation**:
  - Added multi-language Storybook MDX documentation for `MediaFile` and `MediaSocial` classes in English, Russian, and Vietnamese.
- **Unit Tests**:
  - Added unit test suites for `MediaFile` (covering MIME resolution, File objects, and checker methods), `MediaFiles`, and `MediaFileIcon`, and updated tests for `MediaSocial`.

### Changed
- **Architecture Refactoring**:
  - Decomposed static file registry queries and custom icon management out of `MediaFile` into dedicated `MediaFiles` and `MediaFileIcon` classes.
  - Decoupled SVG asset bundling from core metadata registries: `fileList` and `socialList` now export pure lightweight metadata, category classifications, and input masks without heavy embedded SVG imports.
  - Added dedicated subpath exports (`./files`, `./socials`) in `package.json` and added entry points in Vite build configuration.
  - Refactored `MediaFile.category` and `MediaFile.icon` to resolve cleanly via `this.item` with automatic fallback to neutral file defaults.
  - Standardized method and getter order alphabetically across media classes according to project conventions.
  - Re-exported `MediaFile`, `MediaFiles`, `MediaFileIcon`, `MediaSocial`, `fileList`, and `socialList` from `library.ts`.

### Removed
- **Composables**:
  - Removed internal `composables/` directory (`useFileIcon`, `useFileName`, `useMediaFile`) in favor of direct framework-agnostic `MediaFile` class usage.

## [0.7.4] - 2026-09-07

### Changed
- **Dependencies**: Updated workspace package dependencies to explicit `>=` semver ranges.

## [0.7.3] - 2026-08-30

### Added
- **LLM Configuration (`llms.txt`)**: Added `llms.txt` documenting SVG country flags dataset and ISO 3166-1 geographical metadata discovery.

### Changed
- **Package Metadata**: Updated `description` and extended `keywords` in `package.json` with comprehensive metadata (`country-flags`, `svg-flags`, `geographical-data`, `iso-3166`, `phone-codes`, `phone-masks`, `timezones`, `i18n`, `localization`, `tree-shakeable`).

## [0.7.2] - 2026-08-05

### Changed
- **Documentation**: Updated `README.md` with comprehensive documentation, badge badges, quick start examples, and standardized usage rules.

## [0.7.0] - 2026-07-02

### Added
- **Units Configuration**: Added `unit` configuration options inside `geo.json` for countries using non-metric/customary units (US, Myanmar, Liberia, United Kingdom).

### Changed
- **Standardized Unit Keys**: Renamed and mapped all unit override keys and values in `geo.json` to follow standard Unicode CLDR / JS `Intl` identifiers (e.g. `square-meter`, `kilometer-per-hour`).

## [0.6.1] - 2026-06-25

### Added
- **Social Types**: Added `InputSocialIcons` type definition (`Partial<Record<InputSocialType, string>>`) making all social icons optional.
- **MediaSocial**: Introduced custom icons registry (`icons` property) with helper methods (`addIcon` and `addIcons`) using `InputSocialIcons` to register custom icons for social network items.
- **Unit Tests**: Added a comprehensive test suite (`MediaSocial.test.ts`) covering all methods of the `MediaSocial` class.

### Changed
- **MediaSocial**: Refactored `get()` to return a shallow copy of the configuration item with the mapped custom icon, preventing side effects and mutations of the static global `socialList`.

## [0.6.0] - 2026-06-25

### Added
- **Social Media Configurations**:
  - Introduced standard social media platform types and structures in `socialTypes.ts` (`InputSocialType` enum, `InputSocialItem`, `InputSocialList`).
  - Added comprehensive configurations for 35 social media networks (e.g. GitHub, Discord, Telegram, LinkedIn, Facebook, Zalo, WeChat, X/Twitter, YouTube, etc.) detailing their profile link prefixes and input mask validation rules (`socialList.ts`).
  - Added `MediaSocial` utility class to manage and query social network metadata.
- **GeoFlag Lookup**:
  - Implemented language-specific flag methods (`getLanguage`, `getListLanguage`, and `getNationalLanguage`) to resolve and map flags directly based on language configurations.

## [0.3.3] - 2025-06-23

### Added
- Synchronized package structure and configurations for Figma plugin integration.

## [0.2.0] - 2025-03-08

### Added
- Created foundational media classes and flags exporter scripts.

## [0.0.2] - 2025-03-08

### Added
- Added geographic flags asset library of SVG icons.

## [0.0.1] - 2025-02-16

### Added
- Initialized `@dxtmisha/media` package.
