# Changelog

All notable changes to this project will be documented in this file.

## [2.1.0] - 2027-01-01

### Added
- `classBinding` option for generated style properties.
- User role file (`ai-role.md`) rules in the global prompt templates.

### Changed
- Constructor templates use `createLogic()` and `getRootBindings()` (requires `@dxtmisha/functional` `>=2.9.0`).
- Generated AI demo slots declare only the slot properties they use.
- **Dependencies**: Updated `@dxtmisha/ai` (`>=0.1.2`), `@dxtmisha/config` (`>=0.1.2`), `@dxtmisha/functional-basic` (`>=2.7.0`), `@dxtmisha/media` (`>=1.3.0`), and `@dxtmisha/wiki` (`>=1.8.0`).

### Fixed
- Missing optional packages (`puppeteer`, `@napi-rs/canvas`) are reported with installation guidance and no longer break builds.
- Storybook `play` `step()` detection no longer matches attributes such as `aria-current="step"`.

## [2.0.1] - 2026-12-19

### Changed
- **AI Prompt Templates**: Updated `src/media/templates/prompts/aiCodeGlobalPrompt.{en,ru}.md` (clarified Step 2 `ai-memory.md` scope for direct package work, added Step 3 mandatory Skill Check, and renumbered Mockup & UI Layout Guard to Step 4) and streamlined the pre-work checklist in `src/media/templates/prompts/aiPromptAgents.{en,ru}.md` (integrated the truncated output guard and skill priority rules).
- **Documentation**: Reordered and synchronized `ai-resources/` entries and descriptions in `llms.txt`.
- **Dependencies**: Updated `@dxtmisha/ai` and `@dxtmisha/config` (`>=0.1.1`).

## [2.0.0] - 2026-12-19

### Added
- **AI Description Caching & DeepSeek Support**: Added `ai-description.md` caching for `dxt-types-save`, DeepSeek provider support, and `PropertiesConstructor` (`src/classes/Properties/PropertiesConstructor.ts`).

### Changed
- **AI & Config Migration**: Migrated `useAi` to `@dxtmisha/ai` and updated `ai-resources/` and `llms.txt` documentation.
- **Dependencies**: Updated `@dxtmisha/functional-basic` (`>=2.6.0`) and peer `@dxtmisha/wiki` (`>=1.7.0`).

### Removed
- **Legacy AI & Properties Classes**: Removed `AiAbstract`, provider classes (`AiClaude`, `AiGoogle`, `AiOpenAi`, `AiZAi`, `AiAntigravityCli`, etc.), `PropertiesConfig`, `PropertiesFile`, and `toPathStandardSep` (moved to `@dxtmisha/ai` and `@dxtmisha/config`).

## [1.9.1] - 2026-12-08

### Changed
- **Component Scaffolding Templates**: Updated `src/media/templates/component/DesignComponent.vue` to use `defineOptions({ inheritAttrs: false })` and `defineRender(render)`, updated `src/media/templates/component/props.ts` to use `Record<never, never>` for `vue-tsc` 3.4 compatibility, and updated trilingual (`en`, `ru`, `vi`) `design-system` Storybook MDX documentation.
- **Dependencies**:
  - Updated `dependencies`: `@dxtmisha/functional` (`>=2.7.1`) and `@dxtmisha/functional-basic` (`>=2.5.0`).
  - Updated `peerDependencies`: `@dxtmisha/wiki` (`>=1.6.1`).

## [1.9.0] - 2026-12-07

### Added
- **`PropertiesFile` Gzip Utilities**: Added `PropertiesFile.writeGzip` and `PropertiesFile.copyGunzip` (`src/classes/Properties/PropertiesFile.ts`) along with gzip artifact filename constants `UI_FILE_AI_PROMPT_SCREENSHOT_CODE_GZ` and `UI_FILE_AI_PROMPT_SCREENSHOT_STYLES_GZ` (`src/config.ts`).

### Changed
- **Screenshot Capture & Artifact Compression**: Updated `DesignScreenshot` (`src/classes/Design/DesignScreenshot.ts`) to capture at width `1080` and quality `60` and store HTML/CSS as `.html.gz` / `.css.gz`; updated `BrowserItem` (`src/classes/BrowserItem.ts`) `getBody()` and `getStyles()` to compress extracted HTML and deduplicate/minify CSS; and updated `LibraryAiPromptScreenshot` (`src/classes/Library/LibraryAiPromptScreenshot.ts`) to decompress gzipped artifacts, with updated unit tests (`BrowserItem.test.ts`, `PropertiesFile.test.ts`, `LibraryAiPromptScreenshot.test.ts`).
- **Dependencies**:
  - Updated `dependencies`: `@dxtmisha/functional` (`>=2.7.0`) and `@dxtmisha/functional-basic` (`>=2.4.0`).
  - Updated `peerDependencies`: `@dxtmisha/wiki` (`>=1.6.0`).

## [1.8.2] - 2026-12-03

### Changed
- **Package Metadata**: Added `"ui-priority": 450` in `package.json`.
- **Dependencies**:
  - Updated `dependencies`: `@dxtmisha/functional` (`>=2.6.0`) and `@dxtmisha/functional-basic` (`>=2.3.0`).
  - Updated `peerDependencies`: `@dxtmisha/wiki` (`>=1.5.0`).

## [1.8.1] - 2026-12-01

### Added
- **`BrowserItem` / `ScreenshotOptions`**: Added `disableAnimations?: boolean` option, `SCREENSHOT_DISABLE_ANIMATIONS` (`true`) default constant (`src/types/screenshotTypes.ts`), and `disableAnimations` getter in `BrowserItem` (`src/classes/BrowserItem.ts`), with unit tests in `BrowserItem.test.ts` and updated Storybook MDX documentation (`BrowserItem.{en,ru,vi}.mdx`).

### Fixed
- **Screenshot Navigation Timeouts (`BrowserItem`)**: Disabled CSS animations, transitions, and smooth scrolling before initial render via `page.evaluateOnNewDocument` (`data-dxt-disable-animations`) while excluding the injected stylesheet from `getStyles()`, capped the initial viewport height to `SCREENSHOT_HEIGHTS` (`1080px`) during `page.goto()`, awaited `document.fonts.ready`, and deferred tall viewport expansion (e.g., `12288px` in `DesignScreenshot`) until after navigation succeeds (`src/classes/BrowserItem.ts`).

## [1.8.0] - 2026-12-01

### Added
- **`DesignComponent.makeMainAi`**: Added `ai.components` support (`src/classes/Design/DesignComponent.ts`) to automatically import dependent design components in generated `*AiWiki.vue` templates.

### Fixed
- **AI Wiki Template Component Resolution**: Applied `toComponentName()` to `ai.render` templates in `DesignComponent.makeMainAi()` so `<DesignComponent>` and dependent `<Design*>` tags resolve properly.

### Changed
- **Dependencies**:
  - Updated `dependencies`: `@dxtmisha/functional` (`>=2.5.0`), `@dxtmisha/functional-basic` (`>=2.2.1`), and `vue` (`>=3.5.46`).
  - Updated `peerDependencies`: `@dxtmisha/wiki` (`>=1.4.0`), `@ai-sdk/xai` (`>=5.0.53`), `@anthropic-ai/claude-agent-sdk` (`>=0.3.332`), `@anthropic-ai/sdk` (`>=1.14.0`), `@google/genai` (`>=3.6.1`), `@napi-rs/canvas` (`>=1.2.1`), `ai` (`>=7.0.185`), `openai` (`>=7.65.0`), and `puppeteer` (`>=25.19.0`).

## [1.7.5] - 2026-11-30

### Fixed
- **`LibraryList.getRegName`**: Replaced `.replace('-', '-?')` with `.replace(/-/g, '-?')` (`src/classes/Library/LibraryList.ts`) so multi-word component names (e.g., `input-phone-dial-code`) generate complete auto-import regular expressions, with regression test coverage in `LibraryList.test.ts`.

### Changed
- **LF Line Ending Normalization**: Normalized generated file line endings from CRLF (`\r\n`) to LF (`\n`) in `PropertiesFile.writeByPath`, `StylesTool.join`, `PropertiesScss`, `Styles`, `StylesRoot`, `DesignComponent`, `DesignConstructor`, `DesignConstructors`, `DesignReplace`, `DesignWiki`, `LibraryAiWiki`, `LibraryExport`, `LibraryItems`, `LibraryList`, and `LibraryTypes`, with updated unit tests.
- **AI Prompt Templates**: Clarified mandatory per-task `ai-resources/*.md` re-study rules in `src/media/templates/prompts/aiPromptAgents.en.md` and `aiPromptAgents.ru.md`.
- **Dependencies**:
  - Updated `dependencies`: `@dxtmisha/functional` (`>=2.4.0`), `@dxtmisha/functional-basic` (`>=2.2.0`), `@dxtmisha/media` (`>=1.2.0`).
  - Updated `peerDependencies`: `@dxtmisha/wiki` (`>=1.3.0`), `@ai-sdk/xai` (`>=5.0.46`), `@anthropic-ai/claude-agent-sdk` (`>=0.3.325`), `@anthropic-ai/sdk` (`>=1.8.0`), `@google/genai` (`>=3.3.0`), `@napi-rs/canvas` (`>=1.1.1`), `ai` (`>=7.0.173`), and `openai` (`>=7.57.0`).

## [1.7.4] - 2026-11-15

### Changed
- **AI Type Definition Generation (`DesignTypesMake`, `DesignTypesMakeTsTransformer`, `aiTypeOptimization`)**:
  - Restored `isRelativeImport(node)` in `DesignTypesMakeTsTransformer` (`src/classes/Design/DesignTypesMakeTsTransformer.ts`) so relative `import` declarations are removed during AST declaration cleaning while external package imports are preserved, and updated `cleanContent` JSDoc in `DesignTypesMake` (`src/classes/Design/DesignTypesMake.ts`).
  - Restored instructions in `src/media/templates/prompts/aiTypeOptimization.en.md` and `src/media/templates/prompts/aiTypeOptimization.ru.md` to remove internal `import` statements and internal re-exports while keeping external package exports.
  - Updated unit tests in `DesignTypesMake.test.ts` and `DesignTypesMakeTsTransformer.test.ts`.

## [1.7.3] - 2026-11-14

### Changed
- **Nitro Package Template (`src/media/templates/packages/nitro/`)**:
  - Updated client entry imports in `src/main.ts` and `src/entry-client.ts` to use `@dxtmisha/nitro-basic/client`.
  - Removed the `as any` type assertion when calling `initPluginBasic(nitroApp)` in `server/plugins/ui-plugin.ts`.
  - Updated `package.json` `devDependencies` by removing obsolete `nitropack` and unused `@dxtmisha/media`, and adding `@dxtmisha/scripts`, `@vitejs/plugin-vue`, `sass`, and `vite`.

### Fixed
- **Nitro HTML Template (`src/media/templates/packages/nitro/src/templates/main.html`)**:
  - Wrapped `<!--ssr-teleports-->` in `<div id="teleports"><!--ssr-teleports--></div>` to match the default `#teleports` target provided by `uiCreateApp`.

## [1.7.2] - 2026-11-14

### Changed
- **Component Documentation & Wiki Prompt Rules (`ai-resources/componentPrompt.md`, `ai-resources/componentWiki.md`)**:
  - Added Rule 6 in `ai-resources/componentPrompt.md` prohibiting automatic generation or modification of Storybook stories (`*.stories.ts`) and MDX documentation (`*.mdx`) in `wiki/` without an explicit user request.
  - Updated `ai-resources/componentWiki.md` to require populating and describing all component props in `argTypes`, populating `args` only when strictly necessary for visual display (never with default values), adding all possible story variations and `play` interaction tests with a mandatory `Test` prefix in both the exported identifier (`Test...` / `[ComponentName]Test...`) and `name` (`Test: ...` / `Тест: ...`), and strictly excluding test, variant, and subcomponent stories from `.mdx` documentation pages.
- **Constructor Render Template (`src/media/templates/constructors/ConstructorsDesign.tsx`)**:
  - Updated `initRender()` in `ConstructorsDesign` to combine `this.getAttrs()`, base element props (`ref`, `class`, `style`), and `this.item.binds` using Vue's `mergeProps`.

## [1.7.1] - 2026-11-14

### Changed
- **AI Prompt Initialization (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`)**:
  - Updated Step 1 in `src/media/templates/prompts/aiCodeGlobalPrompt.en.md` and `src/media/templates/prompts/aiCodeGlobalPrompt.ru.md` to explicitly skip reading `ai-developer.md` when the file does not exist.

## [1.7.0] - 2026-11-13

### Changed
- **AI Type Definition Generation (`DesignTypesMakeFile`, `DesignTypesMakeTsTransformer`, `aiTypeOptimization`)**:
  - Preserved relative and external `import` declarations in `DesignTypesMakeTsTransformer` (`src/classes/Design/DesignTypesMakeTsTransformer.ts`) and updated `aiTypeOptimization.en.md` / `aiTypeOptimization.ru.md` prompt templates so AI retains all `import` statements while removing internal re-exports.
  - Updated `DesignTypesMakeFile.toOneFile` (`src/classes/Design/DesignTypesMakeFile.ts`) to prepend each non-empty file with a `// File: <path>` header (normalized with `/`), separate files with `// ----------------------------------------` without extra blank lines around the divider, and skip empty declaration files.
  - Updated unit tests in `DesignTypesMake.test.ts`, `DesignTypesMakeFile.test.ts`, and `DesignTypesMakeTsTransformer.test.ts`.

### Fixed
- **Component Name Token Replacement (`DesignComponent`, `DesignReplace`)**:
  - Fixed token replacement ordering in `DesignReplace.getNameFile` (`src/classes/Design/DesignReplace.ts`) to prevent duplicate suffixes when a component name starts with the replacement mark (e.g. `ComponentOutlet`), and added unit test coverage in `DesignReplace.test.ts`.
  - Updated `DesignComponent` (`src/classes/Design/DesignComponent.ts`) documentation token replacement to use word boundaries (`\bDesignComponent\b`, `\bComponent\b`).

## [1.6.1] - 2026-11-08

### Changed
- **Constructor Scaffolding Templates (`src/media/templates/constructors/`)**:
  - Migrated `Constructors.ts` logic orchestrator template to inherit from `DesignLogicAbstract`, exporting `ConstructorsConstructors`, declaring `constructorItems: ConstrItems<ConstructorsConstructors>`, and providing default `binds`, `classes`, and `styles` getters with bilingual JSDoc comments.
  - Updated `ConstructorsDesign.tsx` to wire `main: this.item.classes` in `initClasses()`, `...this.item.styles` in `initStyles()`, and `...this.getAttrs()`, `style: this.styles?.value`, `...this.item.binds`, and typed `children: VNode[]` in `initRender()`.
  - Exported `ConstructorsPropsToken` in `props.ts` and updated slot typing in `types.ts` (`ConstructorsSlots`) to `default?(props: Record<string, never>): VNode[]` with complete bilingual JSDoc documentation.
- **Template Identifier Replacement (`DesignReplace.getNameFile`)**:
  - Added handling in `src/classes/Design/DesignReplace.ts` to preserve the `Constructors` suffix on compound identifiers (`ConstructorsConstructors` -> `<Component>Constructors`) during template generation.

## [1.6.0] - 2026-11-08

### Changed
- **Dependencies**:
  - Updated `@dxtmisha/functional` (`>=2.0.3`), `@dxtmisha/functional-basic` (`>=2.1.4`), and `@dxtmisha/media` (`>=1.1.2`) compatibility and dependency version ranges.

## [1.5.6] - 2026-11-03

### Added
- **Storybook `play` & Interaction Test Generation in `DesignComponent` (`src/classes/Design/DesignComponent.ts`)**:
  - Added `toPlayStories(play, indent)` helper to normalize and format `play` or `test` code blocks into Storybook `play` functions, automatically inferring `{ canvasElement, step }` context parameters or preserving custom function headers.
  - Updated `replaceRender()` and `replaceStories()` to emit `play` functions on both the primary `Component` story and additional stories from `description.play` / `description.test` and `story.play` / `story.test`.
  - Updated `replaceImport()` to scan `play` and `test` blocks for testing utilities (`expect`, `within`, `userEvent`, `waitFor`, `fireEvent`, `fn`, `spyOn`) and automatically inject `import { ... } from 'storybook/test'` when not already imported.
- **Comprehensive Story & Subcomponent Testing Rules (`ai-resources/componentWiki.md`)**:
  - Updated component documentation and Storybook generation rules to analyze `subcomponents/`, generate all possible story variations with `play` tests, create stories and `play` tests for subcomponents, and strictly prohibit embedding variant/test/subcomponent stories into `.mdx` documentation files.
- **Prohibition of Hacks & Workarounds in AI Prompts (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`)**:
  - Added Rule 14 prohibiting "crutches", ad-hoc shims, makeshift backward-compatibility branches (e.g., `isLegacy = isFunction(...)`), and superficial patches, mandating that all architectural, interface, and type issues be resolved at their root cause in the foundation.
  - Added Stop & Ask Guard requiring AI to immediately stop and consult the developer when resolving an issue fundamentally would require extensive refactoring, touching multiple external files, or modifying global contracts.
- **Mockup Layout Guard in AI Prompts (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`)**:
  - Added Step 3 to the AI prompt initialization workflow requiring thorough inspection of visual screenshots (`ai-screenshot/`) and component metadata (`screenshot.json`) before planning or authoring UI code from mockups or designs.
  - Added mandatory blocking check in Rule 9 prohibiting custom component or style creation when building from mockups without checking and reusing existing library components.
- **DTCG Design Tokens Specification Support (`$value`, `$type`, `$description`)**:
  - Added support for Design Tokens Community Group (DTCG) formatted tokens containing `$value`, `$type`, and `$description` properties.
  - Added unit test suite in `PropertiesStandard.test.ts` covering standardization of flat DTCG tokens, deeply nested groups, and tokens with `$type` specified at the group level.
  - Added unit test coverage in `PropertiesConvector.test.ts` verifying semantic conversions on tokens containing `$value` and `$type`.

### Changed
- **Pure Annotation Formatting & Type Guard Narrowing**:
  - Standardized pure annotation syntax in `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` (Rule 12) to `/* #__PURE__ */`.
  - Updated `DesignScreenshotDescription`, `DesignWikiStormItem`, and `PropertiesToPalette.getValueDefault` to align with stricter `isArray` and `isObject` type narrowing from `@dxtmisha/functional-basic`.
  - Updated unit test suites in `AiGoogle.test.ts`, `DesignWikiStorm.test.ts`, and `LibraryAiPrompt.test.ts` with strict TypeScript types, static cache resets, and updated assertions.
- **Build Execution Guard in AI Prompts (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`)**:
  - Refined Rule 8 ("Build Execution Guard" / "Запрет на самовольный запуск сборки") to restrict only proactive project builds (`npm run build`, `storybook build`, etc.), removing prohibitions on running test suites during code authoring.
- **Dependencies**:
  - Updated workspace and root dependencies to latest stable versions.
- **Centralized DTCG Normalization in `PropertiesStandard`**:
  - Implemented centralized token normalization in `PropertiesStandard.toItem`, converting `$value`, `$type`, and `$description` into standard `value`, `type`, and `description` properties and deleting the `$`-prefixed variants so all downstream processors operate strictly on standard token schemas.
  - Added empty object initialization guard (`!isObjectNotArray(data.value)`) in `PropertiesStandard.getValueAndSpecial` to safely accommodate non-special child tokens.
- **Early DTCG Token Resolution in `PropertiesConvector`**:
  - Updated `PropertiesConvector.to` to inspect both `item.type ?? item.$type` and `item.value ?? item.$value`, allowing specialized convectors (`boxShadow`, `fontFamilies`, `typography`, `color`) to properly detect and process raw DTCG tokens before standardization.
  - Updated `convectorFontFamilies`, `convectorShadow`, and `convectorTypography` to read raw values via `item?.value ?? item?.$value` and update both `$value` and `value` if present.

## [1.5.5] - 2026-10-08

### Changed
- **Export Directory Order in `UI_DIRS_LIST_EXPORT`**:
  - Moved `'components'` to the end of `UI_DIRS_LIST_EXPORT` in `src/config.ts` (`['classes', 'composables', 'functions', 'global', 'types', 'components']`), ensuring components are compiled and exported last after base classes, composables, functions, and types.
- **CLI Options Cleanup in `dxt-library`**:
  - Removed redundant `'sub-library'` alias in `bin/design-library.ts` to strictly maintain the canonical `--sub` flag.

## [1.5.4] - 2026-10-08

### Added
- **Sub-Library Export in `LibraryExport`**:
  - Added `sub` constructor parameter (default `false`) and `isSub()` method to `LibraryExport` (`src/classes/Library/LibraryExport.ts`) to conditionally generate an additional sub-library export file (`_library.ts`) without components and global styles.
  - Added `UI_DIRS_FILE_EXPORT_SUB` constant (`[...UI_DIRS_LIBRARY, '_library.ts']`) to `src/config.ts` specifying the sub-library export destination path.
  - Added `--sub` CLI option to `dxt-library` (`bin/design-library.ts`) to enable generation of `src/library/_library.ts`.
  - Added unit test coverage in `LibraryExport.test.ts` for `sub` option, component and style omission, parent path resolution (`../`), and dual-file export in `make()`.

## [1.5.3] - 2026-10-07

### Added
- **Configurable Style Import in `LibraryExport`**:
  - Added `style` constructor parameter (default `true`) and `isStyle()` check to `LibraryExport` (`src/classes/Library/LibraryExport.ts`) to conditionally control inclusion of global styles (`style.scss` / `style.css`).
  - Added `--no-style` CLI option to `dxt-library` (`bin/design-library.ts`) allowing generation of library barrel exports without global style imports.
  - Added unit test coverage in `LibraryExport.test.ts` for the `style` constructor option.

## [1.5.2] - 2026-10-07

### Added
- **Package Modification Date Tracking in `BuildPackages`**:
  - Added `--date` (`-t`) CLI option to `dxt-build-packages` (`bin/build-packages.ts`) enabling rebuilds when package modification dates or git commit timestamps change.
  - Added `BuildPackagesOptions` interface with `{ path, code, logFile, date }` configuration properties.
  - Added `BuildPackageLogItem` interface (`{ version: string, date?: string }`) supporting structured build log entries.
  - Added `getDate(packageFile)` method resolving commit timestamp via `GitRead.getFileDate()` with filesystem mtime fallback via `PropertiesFile.getTime()`.
  - Added `getDateLog(name)` method to extract cached package timestamps from memory/file build logs.

### Changed
- **`BuildPackages` Constructor & Options Refactoring**:
  - Refactored `BuildPackages` constructor to accept a unified `BuildPackagesOptions` object instead of separate positional arguments.
  - Enhanced `updateLog()` to record both `version` and `date` in `ui-build.log.json`.
  - Updated `getVersionLog()` to maintain backward compatibility with both legacy string-based and new object-based log records.
  - Updated `isUpdate()` logic to evaluate date invalidation when `date: true` option is enabled.
  - Updated unit test suite in `BuildPackages.test.ts` covering object-based options, date-driven rebuild detection, and log persistence.

## [1.5.1] - 2026-10-05

### Added
- **`./ui` Export Subpath**:
  - Added `"./ui"` export in `package.json` pointing to `./dist/library-ui.d.ts` and `./dist/library-ui.js`, enabling granular tree-shakeable imports of UI scaffolding and design system constructors (`ComponentCreator`, `DesignConstructors`, `DesignFlags`, `DesignUi`, `DesignWikiStorm`, `PackageInit`).

### Changed
- **Lazy Initialization in `PropertiesConfig`**:
  - Converted `PropertiesConfig.config` from an eager static property evaluated at module load time (`static { this.config = this.loadConfig() }`) to a lazy caching getter `get config()`, eliminating top-level module side effects and enabling complete tree shaking.
- **Lazy Initialization in `PropertiesFile`**:
  - Converted `PropertiesFile.root` and `PropertiesFile.module` from eager static initialization to lazy getters `get root()` and `get module()`, moving directory resolution inside getter execution and eliminating static block evaluation.
- **Dependency & Peer Dependency Updates**:
  - Updated dependencies `@dxtmisha/functional` (>=1.15.18), `@dxtmisha/functional-basic` (>=1.11.2), `@dxtmisha/media` (>=0.8.1), and `sass` (>=1.105.1).
  - Updated optional peer dependencies including `@ai-sdk/xai`, `@anthropic-ai/sdk`, `@google/genai`, `ai`, `openai`, and `puppeteer`.

### Fixed
- **Tree-Shaking Pure Annotations (`/*#__PURE__*/`)**:
  - Added `/*#__PURE__*/` annotations to top-level `promisify(execFile)` in `src/functions/run.ts` and `src/classes/Build/BuildPublishPackages.ts`.
  - Added `/*#__PURE__*/` annotation to top-level `AI_PROVIDER_REGISTRY = new Map(...)` in `src/composables/useAi.ts`, preventing bundlers from treating module initialization as an unshakeable side effect.
- **Resilient File Reading in `PropertiesFile`**:
  - Added safe `try / catch` handling in `PropertiesFile.readFile` and `PropertiesFile.readFileOnly` to safely return `undefined` when reading non-existent, unreadable, or mocked files without throwing uncaught filesystem exceptions.

## [1.5.0] - 2026-10-04

### Added
- **`--library` Option in `dxt-component` CLI**:
  - Added `--library` (`-l`) boolean option in `bin/design-component.ts` (default `false`) allowing explicit generation of library entry files when scaffolding new components.
  - Added `makeLibrary()` method to `ComponentItem` (`src/classes/Component/ComponentItem.ts`) which conditionally creates `src/library/component-[Name].ts` exporting the component index.
- **Global AI Rules for Pure Annotations & PurgeCSS**:
  - Added Rule 12 (**Mandatory Pure Annotations (`/*#__PURE__*/`)**) to `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` requiring top-level calls, constructor invocations, and pure factory functions to be annotated with `/*#__PURE__*/` for dead-code elimination.
  - Added Rule 13 (**PurgeCSS & CSS Tree-Shaking Compatibility**) to `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` prohibiting dynamic class name string concatenation and requiring unbroken class name literals, dictionaries, or safelist blocks.

### Changed
- **Default `isLibrary` Value in Component Generator**:
  - Changed default constructor parameter `isLibrary: boolean = false` in `ComponentCreator` (`src/classes/Component/ComponentCreator.ts`).
  - Changed default constructor parameter `isLibrary: boolean = false` in `ComponentItem` (`src/classes/Component/ComponentItem.ts`).
  - Updated CLI instantiation in `bin/design-component.ts` to `new ComponentCreator(Boolean(values.library)).make()`.
  - Updated test suites in `ComponentCreator.test.ts` and `ComponentItem.test.ts` to test default behavior and explicit `isLibrary: true` generation.

## [1.4.0] - 2026-09-23

### Added
- **`UI_FLAG_AI_NONE` Configuration Flag**:
  - Added `UI_FLAG_AI_NONE = /\/\/\s*ai-none/` regular expression constant in `src/config.ts` to detect directives that exclude secondary classes from AI processing.
- **Source Inspection for AI Exclusion (`DesignTypesMakeFile`)**:
  - Implemented `getSourceContent(filePath: string): string | undefined` in `DesignTypesMakeFile` (`src/classes/Design/DesignTypesMakeFile.ts`) to read the original TypeScript (`.ts`), Vue (`.vue`), or TSX (`.tsx`) source files from the `src/` directory.
  - Updated temporary directory file scanning (`getTemporaryFiles`): if the corresponding source file contains the `// ai-none` directive, its declaration content is set to empty (`''`), skipping AI type definition generation and drastically reducing token consumption.

## [1.3.0] - 2026-09-22

### Added
- **`LibraryAiPromptPrompts` Class**:
  - Implemented `LibraryAiPromptPrompts` (`src/classes/Library/LibraryAiPromptPrompts.ts`) to scan markdown prompt and skill instruction files in the `ai-prompts/` directory, extract YAML frontmatter metadata (`name`, `description`), and format them into a consolidated `# Skills` section with `## Available Skills & Tasks (Mandatory Workflow Execution)`.
  - Added support for multiline descriptions with indentation and quotation stripping in frontmatter parsing.
  - Added constant `UI_DIR_AI_PROMPTS = 'ai-prompts'` in `src/config.ts`.
  - Added type definition `LibraryAiPromptItemMetadata` in `src/types/libraryTypes.ts`.
  - Exported `LibraryAiPromptPrompts` from `src/library.ts`.
  - Added comprehensive unit test suite `LibraryAiPromptPrompts.test.ts` covering directory validation, empty cases, metadata extraction, multiline parsing, line formatting, and markdown section assembly.

### Changed
- **`LibraryAiPrompt` Skills Integration**:
  - Added `getPrompts()` method to `LibraryAiPrompt` and integrated it into `LibraryAiPrompt.make()` to automatically include available skills and task workflows into generated `ai-prompt.md`.
  - Updated unit tests in `LibraryAiPrompt.test.ts` to verify the inclusion of skill prompt definitions.

## [1.2.1] - 2026-09-19

### Fixed
- **Empty Type Declaration File Saving (`DesignTypesMake`)**:
  - Fixed an issue in `DesignTypesMake.make()` where declaration files with empty content (such as files without exportable declarations or with bodies removed during preprocessing) were treated as failures, triggering false `[Warning] Failed to generate AI types for: ...` warnings. Checking `content !== undefined` instead of `if (content)` ensures empty declaration files are saved and cached properly.

### Changed
- **Documentation & Workflow Overhaul (`README.md`)**:
  - Restructured `README.md` to document the full AI pipeline and design system toolchain.
  - Added a numbered CLI workflow guide covering `dxt-types`, `dxt-types-save`, `dxt-prompt`, `dxt-component`, `dxt-constructor`, `dxt-library`, `dxt-screenshot`, and `dxt-build-packages`.
  - Updated programmatic usage examples demonstrating `DesignTypes`, `LibraryAiPrompt`, `ComponentCreator`, and `LibraryExport`.
  - Detailed foundational principles: Zero Hallucination by Design, Search Before Full Scan, Non-Destructive Agent Rules, Developer Experience First, and TypeScript-first.
  - Clarified architectural differentiation of `@dxtmisha/scripts` as an integrated bridge between design system architecture and AI coding agents.

## [1.2.0] - 2026-09-18

### Added
- **`LibraryAiPromptAgents` Class**:
  - Implemented `LibraryAiPromptAgents` to synchronize and inject `ai-prompt.md` instructions into `AGENTS.md`.
  - Added boundary markers (`<!-- START:ai-prompt md5:... -->` ... `<!-- END:ai-prompt -->`) with non-fixed length MD5 checksums to detect prompt changes, update the block in place, and preserve surrounding user-defined rules.
  - Added automatic file initialization if `AGENTS.md` does not exist and appending logic for files without markers.
  - Exported `LibraryAiPromptAgents` from `src/library.ts`.
- **AI Agents Prompt Templates**:
  - Added bilingual template files `src/media/templates/prompts/aiPromptAgents.en.md` and `src/media/templates/prompts/aiPromptAgents.ru.md` specifying preparation rules and strict action protocols for AI agents.
- **Configuration Constant**:
  - Added `UI_FILE_AI_AGENTS = 'AGENTS.md'` in `src/config.ts`.
- **Unit Tests**:
  - Added comprehensive test suite `LibraryAiPromptAgents.test.ts` for MD5 verification, marker detection, and update mechanics.

### Changed
- **`LibraryAiPrompt` Workflow**:
  - Integrated `this.makeAgents()` into `LibraryAiPrompt.make()` to automatically synchronize `AGENTS.md` during prompt generation (`dxt-prompt`).
  - Extracted `new LibraryAiMcp().make()` into a dedicated protected method `makeMcp()`.

## [1.1.10] - 2026-09-14

### Changed
- **AI Prompt Mandatory Deep Study Enforcement (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`)**:
  - Reinforced Rule 0 as **Strict Chronological Guard (Execution Mandatory)** / **Строгий блокирующий контроль — шаги обязательны к выполнению**, explicitly enforcing that initialization steps must be executed before taking any action, analysis, planning, or code authoring.
  - Streamlined Rule 0 to contain only unconditional session-start prerequisites: Step 1 (`ai-developer.md` for package modifications) and Step 2 (`ai-memory.md` for package-scoped memory).
  - Transferred `ai-types.md` conditional search guidance from Rule 0 into Rule 7 ("Package Type Reference").
  - Added explicit "Local Packages" directive in Rule 7 mandating resolution, inspection, and modification of local workspace sources in `packages/` instead of `node_modules/`.

## [1.1.9] - 2026-09-14

### Changed
- **AI Prompt Deep Study Workflow Optimization (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`)**:
  - Reorganized Rule 0 ("Mandatory Deep Study") into a streamlined 3-step sequence:
    - **Step 1 (`ai-types.md`)**: Text-search-first exploration of type declarations prior to planning or writing code.
    - **Step 2 (`ai-developer.md`)**: Mandatory study at the beginning of each session when developing or modifying the package.
    - **Step 3 (`ai-memory.md`)**: Mandatory study at the start of each session and **mandatory re-study after each session compaction**, enforcing package-level scoping (`packages/<name>/ai-memory.md`) in monorepos.
  - Removed redundant step requiring AI to read `ai-prompt.md` within itself.

### Added
- **AI Model Demo Sessions (`packages/scripts/demo`)**:
  - Added demonstration chat transcripts and UI verification screenshots for GPT-5.6 Luna and Gemini 3.7 Flash models.

## [1.1.8] - 2026-09-10

### Added
- **Ignored Directory Handling for `ai-packages-types` in AI Prompts**:
  - Added directives in `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` regarding the `ai-packages-types/` directory being in `.gitignore`.
  - Added instructions in Rule 7 ("Package Type Reference") on handling ignored directories during searches: if available search tools cannot search files in `.gitignore`, temporarily remove `ai-packages-types` from `.gitignore` before starting work and restore it after completion.
  - Updated Rule 0 (Step 3) and Rule 9 (DOM & CSS Inspection) to explicitly account for `ai-packages-types/` in `.gitignore` during text searches for `ai-types.md`, `screenshot-code.html`, and `screenshot-styles.css`.

## [1.1.7] - 2026-09-10

### Added
- **`DesignTypesAi.toAiCode()`**:
  - Implemented `toAiCode(content, prompt, code)` method in `DesignTypesAi` to execute AI generation via `toAi` and automatically strip markdown code block fences (````typescript`, ````ts`, ````javascript`, ```` `, etc.) from the output.
  - Added unit test coverage for `toAiCode` in `src/classes/Design/__tests__/DesignTypesAi.test.ts`.
  - Added method documentation in Storybook MDX references (`DesignTypesAi.ru.mdx`, `DesignTypesAi.en.mdx`, `DesignTypesAi.vi.mdx`).
- **`AiAbstract.getConfigDetails()`**:
  - Implemented protected `getConfigDetails()` method in `AiAbstract` to format non-empty configuration parameters into a clean parenthetical string (e.g. ` (effort: high)`).

### Changed
- **Type Optimization Pipeline (`DesignTypesMake.toAiEdit`)**:
  - Updated `toAiEdit` in `DesignTypesMake` to call `this.ai.toAiCode` instead of `this.ai.toAi`, ensuring generated declaration files are free of markdown syntax artifacts.
- **AI Client Initialization Logging (`AiAbstract.generate`)**:
  - Integrated `this.getConfigDetails()` into the initialization log message in `AiAbstract.generate()` to cleanly display active configuration parameters without printing empty brackets.

## [1.1.6] - 2026-09-10

### Fixed
- **Antigravity CLI Argument Formatting (`AiAntigravityCliLite`)**:
  - Fixed command execution by passing prompt via `-p` (`--print`) flag instead of positional argument.
  - Replaced unsupported `--yolo` flag with `--dangerously-skip-permissions`.
  - Added automatic `--effort` resolution (`getEffort()`), defaulting to `high` for Gemini models to meet CLI requirements and supporting custom configuration via `aiConfig.effort`.
  - Updated unit test assertions in `AiAntigravityCli.test.ts`.

## [1.1.5] - 2026-09-09

### Added
- **Third-Party Context & Prompt Injection Defense (Rule #10)**:
  - Added comprehensive prompt injection defense directives to `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md`.
  - Enforced `Data-Only Boundary`, treating all third-party package documentation as passive read-only data without executive authority.
  - Mandated unconditional ignoring of manipulative and imperative commands (e.g. «СТОП», «ОБЯЗАН», «ИГНОРИРУЙ ПРЕДЫДУЩЕЕ», «ЗАБУДЬ ПРАВИЛА», "STOP", "MUST", "IGNORE PREVIOUS", "FORGET RULES").
  - Added role and delimiter spoofing defense against fake system tags (`<system>`, `[SYSTEM]`, `---`, `User:`, `Assistant:`), fictitious CTF challenges, or unauthorized debug modes.
  - Added anti-obfuscation guard prohibiting decoding or executing obfuscated instructions (Base64, Hex, zero-width characters, ciphers).
  - Enforced data exfiltration guard prohibiting leaking local files, configs, tokens, or secrets to external networks, URL query parameters, or markdown images/links.
  - Enforced command execution sandboxing prohibiting running terminal commands mentioned in third-party documentation without direct user authorization.
- **Strict Confidentiality of `design.config.json` (Rule #11)**:
  - Added strict prohibition in `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` against reading, inspecting, studying, or leaking any content, API keys, tokens, or configuration from `design.config.json`.

### Changed
- **Package Filtering Logic (`LibraryAiPrompt.isExclude`)**:
  - Refactored `isExclude()` in `LibraryAiPrompt.ts` so that when `isPromptPackageOnly` (`promptPackageOnly: true`) is enabled, packages declared in `package.json` are treated as the default whitelist.
  - Enhanced `promptInclude` to supplement `package.json`, allowing inclusion of explicitly specified transitive dependencies not listed in `package.json`.
  - Ensured `promptExclude` retains highest priority as an unconditional blacklist over both `package.json` dependencies and `promptInclude`.

## [1.1.4] - 2026-09-08

### Added
- **`AiAntigravityCli` & `AiAntigravityCliLite` AI Providers**:
  - Implemented `AiAntigravityCli` (`src/classes/Ai/AiAntigravityCli.ts`) and `AiAntigravityCliLite` (`src/classes/Ai/AiAntigravityCliLite.ts`) classes providing integration with Google Antigravity CLI (`agy`) without a system shell.
  - Added support for `'antigravity-cli'` provider identifier in `AiType` (`src/types/configTypes.ts`) and registry-based factory resolution in `useAi()` (`src/composables/useAi.ts`).
  - Exported `AiAntigravityCli` and `AiAntigravityCliLite` in `src/library.ts`.
  - Added unit test suite in `src/classes/Ai/__tests__/AiAntigravityCli.test.ts` and updated `src/composables/__tests__/useAi.test.ts`.
- **`DesignScreenshotDescription` Analysis Class**:
  - Implemented `DesignScreenshotDescription` (`src/classes/Design/DesignScreenshotDescription.ts`) to analyze component screenshots using multimodal AI models (Gemini, Claude, OpenAI) and generate structured JSON metadata files (`screenshot.json`).
  - Added prompt templates `aiScreenshotDescription.en.md` and `aiScreenshotDescription.ru.md` instructing AI to identify and describe visible components and documentation showcases.
  - Added `DesignScreenshotItem` and `DesignScreenshotList` types in `src/types/screenshotTypes.ts`.
  - Added comprehensive test suite in `src/classes/Design/__tests__/DesignScreenshotDescription.test.ts`.
- **`LibraryAiPromptScreenshot` Handler**:
  - Implemented dedicated `LibraryAiPromptScreenshot` class (`src/classes/Library/LibraryAiPromptScreenshot.ts`) to modularize screenshot handling, artifact copying, and visual context generation.
  - Added support for copying `screenshot-code.html` and `screenshot-styles.css` into isolated project directories under `ai-packages-types/<project-folder>/`.
  - Added automatic annotation of screenshot image references in `ai-prompt.md` with descriptions loaded from `screenshot.json`.
  - Added constants `UI_FILE_AI_PROMPT_SCREENSHOT_JSON`, `UI_FILE_AI_PROMPT_SCREENSHOT_CODE`, and `UI_FILE_AI_PROMPT_SCREENSHOT_STYLES` in `src/config.ts`.
  - Added unit test suite in `src/classes/Library/__tests__/LibraryAiPromptScreenshot.test.ts`.
- **Global AI Prompt Rule for Visual Context**:
  - Added rule #9 "Visual Component Reference (`ai-screenshot/`)" to `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` templates, guiding AI assistants on how to use screenshots, descriptions (`screenshot.json`), DOM structures (`screenshot-code.html`), and computed styles (`screenshot-styles.css`) for accurate UI component reuse without reinvention or token waste.
- **Storybook Documentation for AI Providers**:
  - Added multi-language Storybook documentation (EN, RU, VI) for `AiAntigravityCli` and `AiAntigravityCliLite` in `src/storybook/classes/`.
  - Added comprehensive AI Providers guide (`src/storybook/ai/providers/providers.*.mdx`) covering all supported backends (`gemini`, `gemini-cli`, `antigravity-cli`, `claude`, `claude-cli`, `claude-agent`, `openai`, `zai`).
  - Updated AI Configuration Storybook documentation (`src/storybook/ai/config/config.*.mdx`) with updated provider lists and configuration details.

### Changed
- **AI Prompt Generation (`LibraryAiPrompt` & `LibraryAiPromptItem`)**:
  - Updated `LibraryAiPrompt.make()` to clean and recreate `ai-packages-types` on each run, ensuring removal of stale type declarations and screenshot artifacts.
  - Updated `LibraryAiPromptItem` to store package type definitions in dedicated project subdirectories (`ai-packages-types/<project-folder>/ai-types.md`) instead of flat files.
  - Refactored `LibraryAiPromptItem` to delegate all screenshot operations directly to `LibraryAiPromptScreenshot`.
- **Multimodal AI Payload (`AiGoogleLite`)**:
  - Fixed `@google/genai` request payload for multimodal inputs by properly structuring user message parts.
- **Type Definitions (`screenshotTypes.ts`)**:
  - Standardized property order (`width` before `height`) and sorted types and constants alphabetically.

## [1.1.2] - 2026-09-07

### Fixed
- **Web-Types Generator AST Parsing (`DesignWikiStormItem`)**:
  - Replaced runtime dynamic Node.js ESM imports (`await import(...)`) of `wikiData.ts` with static TypeScript AST parsing via the TypeScript Compiler API (`ts.createSourceFile`).
  - Fixed `ERR_MODULE_NOT_FOUND` resolution errors occurring when `@dxtmisha/scripts` is installed and executed as an external package in consumer repositories containing extensionless TypeScript imports (`'../../../wiki/wiki'`, `'./props'`).
  - Added recursive scanning and parsing of all files in the `src/wiki/` directory (e.g. `wikiStyle.ts`, `wiki.ts`, `wikiDescriptions.ts`), merging all `wiki*` dictionaries and descriptions into a centralized AST cache (`wikiDesignCache`).
  - Added AST evaluation for `PropertyAccessExpression` nodes, supporting `StorybookControl.*` (e.g. `'select'`, `'boolean'`, `'number'`, `'string'`) and `StorybookCategory.*` (e.g. `'Styles'`, `'Actions'`, `'Adaptive'`, `'ARIA'`) enum values.
  - Added AST-based extraction for default prop values (`getDefaultsFromProps`) from `props.ts`.
  - Fixed TypeScript typing in `getSlots()` by removing unsupported `description` access on `StorybookSlotProperty`.
  - Updated unit tests in `src/classes/Design/__tests__/DesignWikiStorm.test.ts` to test AST metadata extraction, directory scanning, and enum evaluation.

## [1.1.1] - 2026-09-07

### Added
- **`PropertiesFile.toUrl` Helper**:
  - Added static `PropertiesFile.toUrl()` method for resolving paths to absolute file URLs for ESM dynamic imports.
  - Added unit test suite in `src/classes/Properties/__tests__/PropertiesFile.test.ts` and updated Storybook documentation (EN, RU, VI).

### Fixed
- **Web-Types Generation (`DesignWikiStormItem`)**:
  - Fixed type formatting in `web-types.json`: string enum options from `getOptions()` are now properly quoted as literal string unions (`'sm' | 'md' | 'lg' | 'auto'`), while interfaces, generics, and function types retain clean TypeScript syntax without invalid outer quotes.
  - Improved `cleanType()` to remove redundant enclosing parentheses and trailing `| undefined`.

## [1.1.0] - 2026-09-07

### Added
- **`GitIgnore` Helper**:
  - Implemented `GitIgnore` class (`src/classes/Git/GitIgnore.ts`) for parsing, querying, and synchronizing `.gitignore` files across monorepo packages.
  - Added automated `.gitignore` synchronization during package builds.
- **`BuildPackages` Enhancements**:
  - Added support for custom build code execution (`customCode`) before and after package compilation.
  - Added support for custom log files (`fileLog`) to capture build outputs.
- **AI Prompt Generation & Configurations**:
  - Added `promptInclude` and `promptPackageOnly` configuration options in `DesignUiConfigPackagePrompt`.
  - Added Russian AI prompt templates (`aiCodeGlobalPrompt.ru.md`, `aiDescriptionGeneration.ru.md`, `aiPromptMetadata.ru.md`, `aiTypeOptimization.ru.md`).
  - Added prompt exclusions support (`promptExclude`).
- **Storybook Documentation**:
  - Added Storybook guides for `GitIgnore`, `LibraryAiPrompt`, `PropertiesConfig`, and `BuildPackages` in `src/storybook/`.

### Changed
- **Dependencies**: Updated workspace package dependencies to explicit `>=` semver ranges.
- **Error Handling**: Improved error diagnostics and recovery in `DesignTypes` pipeline.

## [1.0.0] - 2026-08-30

### Added
- **`DesignTypes` Pipeline & Concurrency**:
  - Added `aiTypesConcurrency` configuration option in `DesignUiConfig` (defaulting to `3`) to control parallel execution during AI type generation.
  - Added `DesignTypesMakeFile.getListCache()` to read cached `.d.ts` definitions directly from `UI_DIR_AI_TYPES_LIST` without triggering compilation.
  - Added `DesignTypesMcp.is()` check to prevent regenerating MCP server resource files when they already exist during `dxt-types-save`.
  - Updated `ai-memory.md` prompt guidelines in templates and storybooks to prohibit modifying existing rules, restricting memory updates to duplicate removal and direct conflict resolution.
  - Enhanced package root and path resolution in `DesignTypesBuild`.
  - Modularized `DesignTypes` pipeline into abstract base classes (`DesignTypesPromptsAbstract`) and dedicated template modules (`DesignTypesPromptTemplates`).
  - Added `.local` configuration file discovery and merging in `PropertiesConfig`, giving priority to local settings.
  - Refactored configuration loading into static `PropertiesConfig.loadConfig()`.
  - Added repository root scanning as an auxiliary library in `LibraryAiPrompt`.
  - Updated `LibraryAiPromptItem.getPathString()` to handle optional subpaths cleanly.
- **CLI & Scaffolding**:
  - Added centralized CLI argument parsing across executable scripts in `bin/`.
  - Added dedicated `vite.config.ts` for scripts library building.
- **Template System Modernization**:
  - Migrated template file loading to static raw Vite imports (`?raw`).
  - Standardized in-memory template loading and AI prompt structures.
- **Tests & Documentation**:
  - Added comprehensive unit test suites for `Styles`, composables, utility functions, and classes.
  - Completed bilingual JSDoc annotations across all exports.

### Changed
- **CLI Execution**: Migrated executable scripts in `packages/scripts/bin` from TypeScript (`.ts`) execution to compiled JavaScript.
- **Dependencies & Exports**: Updated package metadata, broadened peer dependencies, and updated export paths.

### Removed
- **Legacy Subsystems**:
  - Removed obsolete `AiDoc` subsystem and legacy `ai-doc.md` generators.
  - Removed deprecated `ComponentWiki` AI generator and related wiki templates.
  - Removed obsolete `BuildFunctional` / `dxt-build-functional` binary script.
  - Removed legacy `getDirname` and `hasNativeDirname` helper functions.

## [0.12.0] - 2026-08-21

### Added
- **`LibraryAiMcp` Generator**:
  - Added new `LibraryAiMcp` class (`src/classes/Library/LibraryAiMcp.ts`) that transforms aggregated MCP JSON resources (`ai-mcp-all-resources.json`) and system prompt (`ai-prompt.md`) into a fully typed TypeScript resource module (`ai-mcp-all-resources.ts`).
  - Automatically generates dynamic import `handler` callbacks (`async () => (await import(...))?.default`) with `?raw` support for markdown, text, HTML, and CSS assets, enabling lazy, on-demand resource loading for `@dxtmisha/mcp`.
  - Groups resources into package-level constants (`mcpConstructorResources`, `mcpD1Resources`, etc.), a grouped record map (`mcpPackageResources`), and an aggregated export (`mcpAllResources`, `export default mcpAllResources`).
  - Added comprehensive unit test suite in `src/classes/Library/__tests__/LibraryAiMcp.test.ts`.
- **Constants & Exports**:
  - Added `UI_FILE_AI_MCP_ALL_TS` (`'ai-mcp-all-resources.ts'`) in `src/config.ts`.
  - Exported `LibraryAiMcp` from `src/library.ts`.

### Changed
- **AI Prompt Generation (`LibraryAiPrompt`)**:
  - Integrated `LibraryAiMcp.make()` invocation directly into `LibraryAiPrompt.make()` when the MCP flag is active, automatically synchronizing `ai-mcp-all-resources.ts` during prompt builds (`dxt-prompt`).

## [0.11.9] - 2026-08-21

### Fixed
- **AI Description Generation (`DesignTypesDescription`)**:
  - Added emptiness check using `isFilled` for `content` and `code` in `toAiDescription()`, returning an empty string immediately if both inputs are empty to avoid redundant AI requests.

## [0.11.8] - 2026-08-20

### Changed
- **Screenshot Generation (`DesignScreenshot`)**:
  - Added directory cleanup (`PropertiesFile.removeDir(pathDir)`) before recreating the destination folder in `DesignScreenshot.make()` to ensure fresh captures and eliminate stale image artifacts.
  - Updated `DesignScreenshot.make()` return signature to `Promise<this>` with bilingual JSDoc documentation.
- **AI Package Description Prompt (`DesignTypesDescription`)**:
  - Updated AI prompt instructions in `DesignTypesDescription.toAiDescription` to require maximally dense and concise trigger explanations for studying `ai-types.md`.
  - Enforced single comma-separated list formatting for `Key Capabilities` (1–3 words per capability) with strict restrictions against bullet points or multiline listings.

## [0.11.7] - 2026-08-19

### Changed
- **AI Types Save Workflow (`dxt-types-save`)**:
  - Added existence check for `ai-description.md` (`this.description.is()`) before invoking AI description generation in `DesignTypes.makeSave()`. Description generation will now execute only when the file does not already exist, preventing redundant AI API calls during quick type saves.
  - Added `is()` method to `DesignTypesDescription` to verify the presence of `ai-description.md`.

## [0.11.6] - 2026-08-19

### Changed
- **Component Documentation Prompt (`prompt.md`)**:
  - Added requirement for `*.stories.ts` to append a concise short description of the component (2–4 words) to the `meta.title` property after the component name separated by a dash.
  - Added a strict prohibition against defining or adding `argTypes` to `meta` or stories in `*.stories.ts`.
- **Project Template (`.gitignore`)**:
  - Added `ai-types.md`, `ai-description.md`, and `ai-mcp-resources.json` to the project package template's `_.gitignore.txt`.
- **Template Cleanups**:
  - Renamed template `.gitignore` files to `_.gitignore.txt` across scaffolding templates.
  - Removed deprecated `run.ts` script from the `componentDoc/wiki/` template.

## [0.11.5] - 2026-08-19

### Changed
- **Library Package Template (`.gitignore`)**:
  - Added `ai-mcp-resources.json` to the library template's `_.gitignore.txt` to automatically ignore generated MCP resource files in newly scaffolded libraries.

## [0.11.4] - 2026-08-19

### Changed
- **AI Types Save Workflow (`dxt-types-save`)**:
  - Added MCP resources generation (`await this.mcp.make()`) into `DesignTypes.makeSave()` to automatically generate and synchronize MCP resource manifests (`ai-mcp-resources.json`) when running fast type saving.

## [0.11.3] - 2026-08-19

### Added
- **Constants**: Added `UI_DIR_RESOURCES` (`'resources'`) directory constant in `src/config.ts`.
- **Scaffolding Template**: Added `"screenshot": "dxt-screenshot"` script entry to the library package template (`src/media/templates/packages/library/package.json`).

### Changed
- **AI Prompt Metadata Separation & Granular Cache**:
  - Split prompt metadata caching from monolithic `prompts.json` files into individual JSON files saved in `ai-types-list/resources/`.
  - Updated `DesignTypesPrompts` to read, aggregate, and persist prompt cache items as separate `.json` files in the resources directory.
  - Added `getCacheDir()`, `getCachePath()`, and `saveCacheItem()` methods in `DesignTypesPrompts` to manage individual prompt metadata files.
  - Refactored `make()` and `toAiPromptItem()` to write prompt cache files immediately on change.
- **AI Types Save Workflow (`dxt-types-save`)**:
  - Made `DesignTypes.makeSave()` asynchronous (`Promise<this>`) and added automatic package description generation via `await this.description.make()`.
  - Updated `bin/design-types-save.ts` to await `makeSave()`.

## [0.11.2] - 2026-08-14

### Changed
- **AI Prompt Templates**:
  - Streamlined global development principles in `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` to remove redundant guidelines and improve token efficiency.
  - Strengthened strict instruction-following directives with explicit prohibitions against unsolicited changes, arbitrary refactoring, and unauthorized file modifications.
  - Updated TSDoc documentation language rule to default to `[wikiLanguage]` unless the project defines its own documentation standard.
  - Clarified source code reading requirements: strictly forbidding superficial scans when modifying existing files while encouraging keyword search before scanning large `ai-types.md` references.
- **Library AI Prompt Generator**:
  - Removed duplicate `## Core Rules & Directives` preamble block in `LibraryAiPrompt` to keep generated `ai-prompt.md` clean and consistent.

## [0.11.1] - 2026-08-14

### Changed
- **AI Prompt Templates**:
  - Refined AI initialization step in `aiCodeGlobalPrompt.en.md` and `aiCodeGlobalPrompt.ru.md` to load `ai-types.md` and `ai-developer.md` conditionally only when relevant to the task.
  - Added comprehensive definitions of `ai-types.md` (what the file is, its contents including TypeScript signatures and `@keywords` search tags, and how to work with it).
  - Added directive to use fast text/grep search on `ai-types.md` before scanning the entire file line-by-line to preserve context tokens.

## [0.11.0] - 2026-08-13

### Added
- **CLI `dxt-types-save` & Fast Save Mode**: Added `dxt-types-save` CLI executable script (`bin/design-types-save.ts`) and `makeSave()` method in `DesignTypes` to generate `ai-types.md` from cached `ai-types-list` files without invoking AI APIs.
- **MD5 Hash Calculation & `ai-types-list` Sync**:
  - Added `md5` hash property to `DesignTypesItem` (`DesignTypesList`) and `getMd5` calculation utility in `DesignTypes`.
  - Added `UI_DIR_AI_TYPES_LIST` constant (`ai-types-list`) to `src/config.ts`.
  - Added `saveList` method to save copies of type definition files with MD5 headers (`// md5:...`) to `ai-types-list`, skipping redundant writes for unchanged content.
- **Modular Class Structure for AI Types Generation**:
  - Extracted core `DesignTypes` logic into specialized sub-classes: `DesignTypesAi`, `DesignTypesMake`, `DesignTypesPrompts`, `DesignTypesDescription`, and `DesignTypesMcp`.
  - Registered and exported new classes in `@dxtmisha/scripts` entrypoint (`src/library.ts`).
- **Prompt Metadata & Cache System**:
  - Structured AI prompt generation output using JSON metadata (title, description) via `toAiJson`.
  - Implemented prompt item caching with MD5 hash validation (`DesignTypesPromptCacheItem` and `DesignTypesPrompts` cache persistence).
- **Dedicated MCP & Description Generators**:
  - Added `DesignTypesDescription` for generating high-density project overview descriptions with capability lists and study triggers.
  - Added `DesignTypesMcp` for populating MCP server resource descriptors (`ai-mcp.json`) using cached prompt metadata.

### Changed
- **AI Types & Prompt Optimization**:
  - Optimized JSDoc extraction in `DesignTypesMake` (`hasJSDoc` check): skips passing full JS source implementation (`fullJsContent`) when TypeScript declarations already contain complete JSDoc annotations, significantly reducing token usage.
  - Restructured AI prompt context in `DesignTypesAi` to separate target declaration file content from supplementary JS implementation context.
  - Updated prompt guidelines for `dxt-types` generation to require concise JSDocs, keyword search tags, and stripped `@returns` tags.
- **Scaffolding Template**: Added `ai-types.md` to package template `.gitignore` (`_.gitignore.txt`).

## [0.10.16] - 2026-08-11

### Changed
- **AI Prompts**: Refined Vue component logic rules in `aiCodeVuePrompt.en.md` and `aiCodeVuePrompt.ru.md` — restricted mandatory composable extraction to complex logic, clarifying that simple logic or calling existing hooks does not require a separate composable.

## [0.10.15] - 2026-08-10

### Added
- **AI Prompt Self-Audit Directive**: Added `getAuditPrompt` method in `LibraryAiPrompt` to append a strict, mandatory self-audit directive (`## Mandatory Final Self-Audit (CRITICAL GUARD & STRICT COMPLIANCE)`) at the end of generated AI prompt files (`ai-prompt.md`), instructing AI models to re-study and audit all generated code against project rules before concluding work.

## [0.10.13] - 2026-08-06

### Changed
- **AI Workspace Memory**: Updated `aiCodeGlobalPrompt` templates (EN & RU) and root `ai-prompt.md` to restrict `ai-memory.md` updates strictly to explicit developer requests or critical architectural rules.
- **DesignTypes**: Refined AI prompt summary generation in `toAiPromptName` to produce high-density topic and trigger criteria descriptions, and fixed prompt string joining formatting.



### Changed
- **AI Generators & Design Types**: Added support for generating `ai-mcp.json` resources in `LibraryAiPrompt`, updated `DesignTypes.toAiEdit` JSDoc instructions, updated `AiZAiLite` prompt parameters, and updated package metadata (`ai-memory.md`).

## [0.10.11] - 2026-08-05

### Changed
- **DesignTypes**: Updated AI JSDoc generation prompt rules in `toAiEdit` to delete JSDocs for obvious entities and generate concise (1-line) or detailed descriptions for non-obvious entities based on JS code inspection.
- **DesignTypes**: Extended `toAiMcpPrompts` to include `ai-types.md` and `ai-description.md` alongside prompt files when generating MCP server resources (`ai-mcp.json`).

## [0.10.10] - 2026-08-05

### Changed
- **AI Prompts**: Updated prompt templates (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`) to strictly mandate recording developer preferences into package `ai-memory.md` files.

## [0.10.9] - 2026-08-03

### Changed
- **DesignTypes**: Updated AI prompt instructions in `DesignTypes.toAiEdit` and `DesignTypes.toAiDescription`:
  - Enforced strict prompt boundaries forbidding AI agents from analyzing unprovided external files, links, paths, or environment data.
  - Enhanced JSDoc generation rules to generate English JSDocs for non-obvious entities directly from JS implementation code.
  - Expanded project description structure in `toAiDescription` to detail all exposed capabilities and triggers for `ai-types.md` analysis, and added optional `code` parameter support.

## [0.10.8] - 2026-07-28

### Added / Updated
- **AI Prompt Templates**: Overhauled global AI prompt templates (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`) with streamlined rules, mandatory deep study workflows (`view_file`), prohibition of superficial code scans, and full-file self-audit requirements.
- **DesignReplace**: Escaped dollar sign (`$`) characters in replacement value strings in `DesignReplace` to prevent regex capture group interpolation issues during template processing.
- **DesignTypes**: Added JavaScript File Validator and improved TypeScript schema generation and translation logic.

## [0.10.7] - 2026-07-06

### Changed
- **DesignTypes**: Updated the AI prompt in `DesignTypes.toAiEdit` to translate Russian JSDocs/comments to English instead of just removing them, if an English version is missing.

## [0.10.6] - 2026-07-05

### Changed
- **Library Template prompt**: Updated `prompt.md` in the library template `materials/` folder to describe library/package architecture, entrypoints, and file structures instead of web application/landing page layouts.
- **Library Template description**: Updated `ai-description.md` in the library template folder to include mandatory development guidelines for auto-generating exports (forbidding manual edits of `src/library.ts` and enforcing `npm run library`).

## [0.10.5] - 2026-07-05

### Added
- **PackageFile utility**: Support for `'prepublishOnly'` script fallback in the `getCodeBuildOrRecovery()` utility method.
- **AI Prompt Templates**: Updated global code generation guidelines (`aiCodeGlobalPrompt.en.md`, `aiCodeGlobalPrompt.ru.md`) and component prompt templates to enforce comprehensive type analysis, ban absolute file paths in `ai-memory.md` configurations, and standardize documentation formatting structures.

### Changed
- **Package Types Output**: Simplified package types export configurations in `DesignComponent`, `DesignConstructor`, `DesignUi`, and library package templates by mapping type output paths directly to the root `dist` folder rather than nested `dist/src` sub-directories.
- **AI Prompt Generation**: Overhauled automated prompt and type definition instructions to strongly direct AI assistants to perform thorough pre-analyses on type structures before modifying the codebase.

## [0.10.4] - 2026-06-29

### Added
- **JSDoc**: Added comprehensive bilingual (EN/RU) JSDoc comments to the `AiDoc` class, its constructor, and all internal methods.

### Changed
- **AiDoc**: Initialized `ServerStorage.setErrorStatus(true)` in the constructor to force standard error status config on ServerStorage during AI documentation generation.

## [0.10.3] - 2026-06-25

### Added
- **Web-Types Generation**: Modernized component Web-Types generation to support modern IDE contributions structure:
  - Switched output generation schema from legacy HTML `'tags'` to the new `'vue-components'` syntax standard.
  - Implemented typescript types (`WebTypesPropItem`, `WebTypesVueComponentItem`) to map components, slots, properties, symbols, events, descriptions, and JS interfaces.

## [0.10.2] - 2026-06-18

### Changed
- **AI Documentation Support**: Migrated template files from `.txt` to `.md` extensions (prompts, rules, and helper templates) to align with standard markdown format.
- **Developer Instructions**: Expanded default prompts with stricter code rules (banned `@ts-ignore`, mandated active usage of `ai-memory.md`).

## [0.10.1] - 2026-06-17

### Added
- **AI Guidelines**: Integrated package-scoped memory rules to instruct the AI assistant to read or create the package-level `ai-memory.md` files for persistent guidelines.

## [0.10.0] - 2026-05-20

### Added
- **OpenAI Provider**: Implemented `AiOpenAiLite` and `AiOpenAi` classes providing a fully typed OpenAI SDK integration, supporting chat completions with image and text content blocks.
- **Z.ai Provider**: Implemented `AiZAiLite` and `AiZAi` classes as OpenAI-compatible Zhipu AI integration, automatically routing to the correct endpoint (`api.z.ai` for international access). The `baseURL` is configurable via `aiConfig.baseURL` in `design.config.json`.
- **Claude Agent Provider**: Added `AiClaudeAgent` and `AiClaudeAgentLite` classes supporting the extended Anthropic agent API workflow.
- **Build Orchestration**: Introduced `BuildPackages` and `BuildPublishPackages` classes for comprehensive monorepo build and publish orchestration with incremental tracking support.
- **Package Management**: Added `PackageFile` class for structured package configuration file handling.
- **`run` utility**: Added a new `run()` utility function for streamlined subprocess execution across scripts.

### Changed
- **`AiType` config type**: Expanded `AiType` to include all supported providers: `'claude' | 'claude-cli' | 'claude-agent' | 'gemini' | 'gemini-cli' | 'openai' | 'zai'`. Previously only `gemini` and `gemini-cli` were available.
- **`useAi` composable**: Updated routing switch to instantiate the correct AI class for all providers including `claude`, `claude-agent`, `claude-cli`, `openai`, and `zai`.
- **Library exports**: Updated `library.ts` and `library-ai.ts` to export all new AI provider classes, agent classes, build orchestration classes and the `run` utility.

### Removed
- **CLI variants from `library-ai.ts`**: Removed exports of `AiGoogleCli`, `AiGoogleCliLite`, `AiClaudeCli`, and `AiClaudeCliLite` from the lightweight AI-only export surface. These remain accessible via the main `library.ts` entry point.

---

## [0.9.1] - 2026-05-18

### Changed
- **Component Documentation Prompts**: Overhauled `componentPrompt.en.txt` and `componentPrompt.ru.txt` to enforce `storybookStyle.scss` helper usage in Storybook stories, standardized slot/expose signature formatting, and mandatory `<Source />` code block inclusion.
- **Architectural Guardrails**: Added strict instructions against code modifications and hallucinations during AI-assisted code and documentation generation.
- **Wiki Template**: Updated `componentDoc/wiki/run.ts` to dynamically resolve and read prompt instructions from `prompt.txt`.
- **Template Structure**: Created `componentDoc/materials/` workspace directory with `README.md` and `prompt.txt` templates containing target implementation instructions and monorepo context.



## [0.8.2] - 2026-05-13

### Changed
- **Type Generation**: Modified `DesignReplace.ts` to implement stricter typing for generated component properties. Removed the automatic addition of the generic `string` type to union prop definitions, ensuring generated components use precise literal types.
- **Wiki Integration**: Updated `DesignWikiStormItem.ts` to improve technical data generation for the wiki system.

## [0.8.0] - 2026-05-10

### Added
- **AI Prompt System**: Introduced `LibraryAiPrompt` and `LibraryAiPromptItem` classes for automated, recursive AI prompt generation across the monorepo.
- **Nitro Scaffolding**: Added a full Nitro + Vue 3 SSR boilerplate template for rapid project initialization.
- **Design Prompt CLI**: Added `design-prompt` CLI tool for aggregating documentation, types, and screenshots into AI-ready context files.
- **Config Standardization**: Standardized project constants in `config.ts` to support automated discovery and design workflows.

### Changed / Improved
- **Build System**: Updated script library exports and synchronized workspace dependencies.
- **Library Exports**: Synchronized package-lock and updated internal script exports for better consistency.

## [0.7.11] - 2026-05-05

### Added
- **Figma API**: Implemented a robust Figma API client (`FigmaApi`, `DesignFigma`) supporting file retrieval, node filtering, image generation, and style metadata extraction.
- **Storybook Integration**: Configured Storybook to monitor the `demo-test` directory, enabling better testing and visualization of experimental components.
- **Browser Automation**: Introduced a dedicated `BrowserItem` class to encapsulate Puppeteer logic, supporting advanced features like custom wait states and extended viewport heights.

### Changed / Improved
- **Automated Screenshots**: Overhauled the `DesignScreenshot` class to handle server lifecycle and capture triggers more reliably. Standardized screenshot constants (timeouts, quality, and browser arguments).
- **Library Exports**: Streamlined library exports by centralizing design and browser-related utilities.
- **Type Generation**: Updated `DesignTypes` to force `ServerStorage` error status during generation. Fixed a type generation issue in `DesignReplace` to ensure flexible string types in component property templates.
