# Changelog

All notable changes to this project will be documented in this file.

## [0.124.0] - 2027-01-02

### Added
- **New components**: `D1ArticleCard`, `D1ArticleContent`, `D1ArticleMeta`, `D1FeatureCard`, `D1Figure`, `D1Hero`, `D1Plate`, `D1PricingCard`, `D1Quote`, `D1Share`, `D1TableOfContents`, `D1Ticker`.

### Changed
- Synchronized design tokens, generated components, stories, documentation and `ai-resources/`.
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.7.0`).
- Updated component screenshots in `ai-screenshot/`.

## [0.123.0] - 2027-01-01

### Added
- **New components**: D1 versions of the calendar, time, chart, chat, map, formatted value, commerce, layout, media and navigation constructors added in `@dxtmisha/constructor` 2.6.0.
- **Chat, comments, notifications and page**: `D1ChatList`, `D1ChatListItem`, `D1ChatReactions`, `D1ChatDivider`, `D1Comment`, `D1CommentList`, `D1NotificationItem`, `D1NotificationList`, `D1PageMain`, `D1Footer`, `D1SocialList`, `D1SocialItem`.
- **License notices**: Third-party asset notices in `licenses/`, included in the package.

### Changed
- Synchronized design tokens, generated components, stories, documentation and `ai-resources/`.
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.6.0`), `@dxtmisha/functional` (`>=2.9.0`), `@dxtmisha/functional-basic` (`>=2.7.0`), `@dxtmisha/media` (`>=1.3.0`), and `@dxtmisha/styles` (`>=1.3.0`).

### Fixed
- Palette contrast, accessibility and keyboard fixes.

## [0.122.0] - 2026-12-19

### Added
- **`D1Surface` Component**: Added `D1Surface` UI component (`src/components/Ui/Surface/`), AI wiki view, Storybook stories, MDX documentation, and `./D1Surface` export.

### Changed
- **Component Synchronization & Tokens**: Synchronized generated components, design tokens (`SegmentControl`, `SegmentControlItem`, `TableItem`, `Window`), Storybook stories/MDX docs, and `ai-resources/` guides.
- **Types & AI Definitions**: Regenerated UI build output, library exports, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.5.0`), `@dxtmisha/functional` (`>=2.8.0`), `@dxtmisha/functional-basic` (`>=2.6.0`), and `@dxtmisha/styles` (`>=1.2.0`).

## [0.121.0] - 2026-12-08

### Added
- **Opt-In `blur` Prop (`D1Button`, `D1Chip`, `D1Field`, `D1InputCodeItem`)**: Extracted backdrop-filter styling into an opt-in `blur` boolean prop (`{sys.blur.md}`, disabled by default) with regenerated design tokens and props.

### Changed
- **Vue `defineRender()` & `inheritAttrs: false` Migration**: Migrated all 125 D1 UI components from `<template><render/></template>` to `defineRender(render)` with `defineOptions({ inheritAttrs: false })` to prevent fallthrough class duplication, and updated `props.ts` defaults to `Record<never, never>` for `vue-tsc` 3.4 compatibility.
- **Backdrop Blur Cleanup & Synchronization**: Removed default backdrop-filter blur from `D1Avatar`, `D1ClockDial`, `D1ListItem`, `D1NavigationItem`, `D1NavigationRailItem`, `D1SegmentControlItem`, and `D1Slider`; synchronized generated components, design tokens, Storybook stories/MDX docs, and visual test reports (`ai-tests/`).
- **Types & AI Definitions**: Regenerated UI build output, library exports, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.4.0`), `@dxtmisha/functional` (`>=2.7.1`), and `@dxtmisha/functional-basic` (`>=2.5.0`).

## [0.120.0] - 2026-12-07

### Added
- **`D1CarouselPaginationItem` Component**: Added `D1CarouselPaginationItem` UI component (`src/components/Ui/CarouselPaginationItem/`), AI wiki view (`D1CarouselPaginationItemAiWiki.vue`), Storybook stories, MDX documentation, visual test cases (`ai-tests/D1CarouselPaginationItem/`), and `./D1CarouselPaginationItem` package export (`src/library/D1CarouselPaginationItem.ts`, `src/library/design.ts`, `src/library/ai-list.wiki.ts`).

### Changed
- **Component Synchronization, Tokens & Visual Tests**: Updated `D1CarouselPagination` (migrated item tokens to `D1CarouselPaginationItem`), `D1ClockDial`, `D1ClockPeriod`, `D1ClientOnly`, `D1ComponentOutlet`, `D1Container`, `D1CropArea`, `D1InputPhoneDialCode`, generated design tokens (`src/styles/Ui/list.json`, `src/styles/Ui/properties.scss`), Storybook stories/MDX docs, `ai-screenshot/` assets, and visual test cases/reports across `ai-tests/` (including `TC-BND-003` for `D1Arrow` and `TC-VIS-002` for `D1Tooltip`).
- **Types & AI Definitions**: Regenerated UI build output, library exports (`src/library/types.ts`), and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.3.0`), `@dxtmisha/functional` (`>=2.7.0`), and `@dxtmisha/functional-basic` (`>=2.4.0`).

## [0.119.2] - 2026-12-03

### Changed
- **Sticky Filter Input Styling (`D1List`, `D1NavigationList`)**: Added surface background, opacity, and backdrop blur tokens (`{sys.palette.surface}`, `{sys.opacity.primary.high}`, `{sys.blur.md}`) to `#filterInput` in `src/components/Ui/List/properties.json` and synchronized `List/styleToken.scss` and `NavigationList/styleToken.scss`.
- **Documentation, Stories & Visual Tests**: Synchronized component MDX documentation and Storybook stories (`D1AlertLink`, `D1Area`, `D1Input`, `D1InputCode`, and audited UI components), refreshed visual test reports and screenshots (`D1AlertLink`, `D1Area`, `D1InputPhone`, `D1InputPhoneDialCode`, `D1Mask`, `D1MenuCountry`), added `"ui-priority": 500` in `package.json`, and regenerated UI build output and AI type definitions.
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.2.0`), `@dxtmisha/functional` (`>=2.6.0`), and `@dxtmisha/functional-basic` (`>=2.3.0`).

## [0.119.1] - 2026-12-01

### Fixed
- **`D1Headroom` Story**: Fixed `HeadroomExpose` story (`src/components/Ui/Headroom/D1Headroom.stories.ts`) to invoke `isSticky()` as a method instead of reading the function reference.

### Changed
- **Components & Types**: Regenerated affected AI wiki views (`*AiWiki.vue` across `ActionSheet`, `Dialog`, `Modal`, `SkeletonItem`, and layout/navigation components), synchronized generated UI components/stories, and regenerated build output and AI type declarations (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.1.0`), `@dxtmisha/functional` (`>=2.5.0`), `@dxtmisha/functional-basic` (`>=2.2.1`), and `vue` (`>=3.5.46`).

## [0.119.0] - 2026-11-30

### Added
- **New UI Components & Package Exports**:
  - Added `D1CarouselItem`, `D1ClockPeriod`, `D1ComponentOutlet`, `D1InputFileDropzone`, `D1InputFileItem`, and `D1InputSearch` components under `src/components/Ui/` along with their AI wiki views (`*AiWiki.vue`), stories, MDX docs, and package export entrypoints (`./D1CarouselItem`, `./D1ClockPeriod`, `./D1ComponentOutlet`, `./D1InputFileDropzone`, `./D1InputFileItem`, `./D1InputSearch`).
- **Design Tokens & Styles**:
  - Updated generated design token lists and properties (`src/styles/Ui/list.json`, `src/styles/Ui/properties.scss`, `src/styles/Ui/icon.css`) across new and audited components.

### Changed
- **Library-Wide Component Synchronization**:
  - Regenerated and updated D1 components, props, style tokens, wiki metadata, and Storybook stories across the full component catalog following `@dxtmisha/constructor` audit cycles.
  - Updated `scripts.ui` in `package.json` from `dxt-ui --name CarouselPagination` to `dxt-ui` and normalized generated component/style files to LF line endings.
  - Regenerated build output and AI type declarations (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/constructor` (`>=2.0.0`), `@dxtmisha/functional` (`>=2.4.0`), `@dxtmisha/functional-basic` (`>=2.2.0`), `@dxtmisha/media` (`>=1.2.0`), `@dxtmisha/styles` (`>=1.1.0`), and `vue` (`>=3.5.45`).

### Fixed
- Resolved TS2883 portable type errors, component overflow styles, and button label min-width / `MenuCountry` / `InputPhone` / `Modal` / `ActionSheet` UI issues across audited components.

## [0.118.0] - 2026-09-21

### Added
- **`D1CarouselPagination` UI Component**:
  - Introduced `D1CarouselPagination` UI component (`src/components/Ui/CarouselPagination/`) supporting `bullets`, `dots`, `lines`, `fraction`, and `progressbar` display formats, dynamic bullet scaling, vertical/horizontal orientations, and `palette` theming.
  - Added complete component structure (`D1CarouselPagination.vue`, `props.ts`, `styleToken.scss`, `properties.json`, `wiki.ts`, `wikiData.ts`, `D1CarouselPagination.stories.ts`, `D1CarouselPagination.mdx`, `D1CarouselPaginationAiWiki.vue`, `index.ts`).
  - Added package export entrypoint `./D1CarouselPagination` in `package.json`.
  - Added design tokens for item sizing, transitions, dynamic scale falloffs, and progress bar track in `properties.json` and generated `styleToken.scss`.
- **`D1Collage`, `D1CollageItem`, and `D1CollageBar` UI Components**:
  - Introduced `D1Collage` UI component (`src/components/Ui/Collage/`) supporting responsive grid variants (`grid`, `masonry`, `woven`), gap tokens, dynamic container query columns, and selection state binding.
  - Introduced `D1CollageItem` UI component (`src/components/Ui/CollageItem/`) with aspect ratios, grid spans, action overlays, and selection outlines.
  - Introduced `D1CollageBar` UI component (`src/components/Ui/CollageBar/`) for floating action bars with action slots and item count badges.
  - Added package export entrypoints `./D1Collage`, `./D1CollageItem`, and `./D1CollageBar` in `package.json`.
  - Registered components in `design.ts`, `types.ts`, `ai-list.wiki.ts`, and `properties.scss`.

### Changed
- **`D1CarouselPagination` Styling & Interaction**:
  - Scoped `:hover`, `:active`, and `:focus-visible` pseudo-classes on `#item` strictly under the `"~control"` modifier (`.d1-carouselPagination--control .d1-carouselPagination__item`), ensuring pointer and focus rings only activate when `control` is true.
  - Added gray theme background (`palette-background: {sys.palette.onSurface}`) and medium surface opacity to `#progressBar`.
- **`D1Collage` Tokens & Layout**:
  - Configured Collage columns state variables (`--d1-collage-columns`) across style tokens.
  - Updated variant styling and body grid container tokens.

### Removed
- **`D1CarouselPagination`**:
  - Removed `clickable` prop from component prop types and defaults.

## [0.114.0] - 2026-09-07

### Added
- **`D1Form` UI Component**:
  - Introduced `D1Form` UI component (`src/components/Ui/Form/`) wrapping the `Form` constructor with form validation, submission handling, action slots, and interactive Storybook stories (`D1Form.stories.ts`, `D1Form.mdx`, `D1FormAiWiki.vue`).
  - Added component structure (`D1Form.vue`, `props.ts`, `styleToken.scss`, `properties.json`, `wiki.ts`, `wikiData.ts`, `index.ts`).
  - Added package export entrypoint `./D1Form` in `package.json`.
- **Layout Bleed Tokens**:
  - Introduced layout bleed tokens in `src/media/tokens/layout.json` and updated `Ui/Bleed` properties.

### Changed
- **Styles & SCSS**:
  - Updated SCSS classes (`d1-layout.scss`, `d1-main.scss`, `d1-system.scss`, `properties.scss`) to support conditional style injection and bleed tokens.
- **Dependencies**:
  - Updated workspace package dependencies to explicit `>=` semver ranges.

## [0.113.0] - 2026-08-30

### Added
- **`D1CropArea` UI Component**:
  - Introduced `D1CropArea` UI component wrapping the `CropArea` constructor with full keyboard navigation, boundary handles, ARIA accessibility, and aspect ratio controls.
  - Added component structure (`D1CropArea.vue`, `D1CropAreaAiWiki.vue`, `D1CropArea.stories.ts`, `D1CropArea.mdx`, `props.ts`, `styleToken.scss`, `properties.json`, `wiki.ts`, `wikiData.ts`, `index.ts`).
  - Added package export entrypoint `./D1CropArea` in `package.json`.
- **`D1ImageCrop` UI Component**:
  - Introduced `D1ImageCrop` UI component wrapping the `ImageCrop` constructor for interactive image cropping, coordinate snapping, and image load handling.
  - Added component structure (`D1ImageCrop.vue`, `D1ImageCropAiWiki.vue`, `D1ImageCrop.stories.ts`, `D1ImageCrop.mdx`, `props.ts`, `styleToken.scss`, `properties.json`, `wiki.ts`, `wikiData.ts`, `index.ts`).
  - Added package export entrypoint `./D1ImageCrop` in `package.json`.
- **`D1InputImage` UI Component**:
  - Introduced `D1InputImage` UI component wrapping the `InputImage` constructor combining drag-and-drop file upload, client-side image scaling, image cropping, and previews.
  - Added component structure (`D1InputImage.vue`, `D1InputImageAiWiki.vue`, `D1InputImage.stories.ts`, `D1InputImage.mdx`, `props.ts`, `styleToken.scss`, `properties.json`, `wiki.ts`, `wikiData.ts`, `index.ts`).
  - Added package export entrypoint `./D1InputImage` in `package.json`.
- **Build & Distribution**:
  - Added export mappings for `./ai-types.md`, `./ai-description.md`, `./ai-resources/*`, and `./ai-screenshot/*` in `package.json`.
  - Added `ai-screenshot/` to package distribution `files` list.
  - Integrated `VitePluginComponents` for automated post-build style injection and cleanup.

## [0.110.1] - 2026-08-16

### Added
- **Palette Prop Support**:
  - Added `palette` prop token support to `D1Checkbox`, `D1Field`, `D1InputCodeItem`, `D1Slider`, `D1Switch`, and `D1TabItem` components for dynamic palette theming.
  - Added `showTime` prop support to `D1ClockDial` in `properties.json` and generated style tokens for center time display.

### Changed
- **Component Style Tokens & Mixins**:
  - Migrated styling tokens in `properties.json` and `styleToken.scss` for `D1Checkbox`, `D1Field`, `D1InputCodeItem`, `D1Switch`, and `D1TabItem` to use `palette-background`, `palette-border`, and `palette-color` mixins for robust multi-theme palette support.

## [0.110.0] - 2026-08-16

### Added
- **D1ClockDial UI Component**:
  - Introduced `D1ClockDial` UI component wrapping the `ClockDial` constructor for circular clock face time selection (hours, minutes, seconds).
  - Added component structure (`D1ClockDial.vue`, `D1ClockDialAiWiki.vue`, `D1ClockDial.stories.ts`, `D1ClockDial.mdx`, `props.ts`, `styleToken.scss`, `properties.json`, `wiki.ts`, `wikiData.ts`, `index.ts`).
  - Added package export entry `./D1ClockDial` in `package.json` and registered component mapping in `design.ts`, `types.ts`, `ai-list.wiki.ts`, and `properties.scss`.
  - Added design tokens for dial size, marks, hours/minutes/seconds arrows, selection indicator, and center point in `properties.json`.
- **Hide Prop Support**:
  - Added `hide` property support across `D1Dropzone`, `D1Slider`, and `D1SliderField` components.
- **AI Styling Resource Guides**:
  - Added comprehensive SCSS styling guidelines and mixin documentation under `ai-resources/` (`background.md`, `border.md`, `color.md`, `elevation.md`, `outline.md`, `rounded.md`, `size.md`, `spacing.md`, `styling-tokens.md`, `typography.md`).
  - Updated AI MCP resources, description mappings, and generated modular AI type definitions for `D1ClockDial`.

### Changed
- **D1InputCodeItem**:
  - Updated custom design token mapping in `properties.json` from `padding` to `paddingX`.

## [0.109.0] - 2026-08-14

### Added
- **D1Dropzone UI Component**:
  - Introduced `D1Dropzone` UI component wrapping the `Dropzone` constructor with drag-and-drop file upload capabilities, slot support, and interactive file pickers.
  - Added component file structure (`D1Dropzone.vue`, `D1DropzoneAiWiki.vue`, `D1Dropzone.stories.ts`, `D1Dropzone.mdx`, `props.ts`, `styleToken.scss`, `wiki.ts`, `wikiData.ts`, `index.ts`).
  - Added package export entry `./D1Dropzone` in `package.json`.
  - Registered `D1Dropzone` component regex and import mapping in `design.ts`, runtime Vue components interface in `types.ts`, AI wiki list (`ai-list.wiki.ts`), and style token definitions in `properties.scss`.

## [0.108.0] - 2026-08-13

### Changed
- **D1SliderField**:
  - Connected child D1 components (`D1Icon`, `D1FieldLabel`, `D1FieldMessage`, `D1Slider`) inside `D1SliderField.vue`.
  - Updated `D1SliderField` stories (`D1SliderField.stories.ts`) and wiki descriptions with orientation (`vertical`), range selection, marks, and custom field values.
  - Adjusted spacing tokens under `properties.json` and regenerated style tokens (`styleToken.scss`).
  - Updated `dxt-wiki-storm` documentation generation for `D1SliderField`.
- **Scripts**: Updated `types` script to `npm run ui && npm run build && npm run wiki-storm && dxt-types` and `prepublishOnly` to execute `dxt-types-save`.

## [0.100.0] - 2026-07-28

### Added
- **D1TableFlex & Flex Table Components**:
  - Introduced `D1TableFlex` UI component wrapping the `TableFlex` constructor.
  - Added `D1TableFlexItem`, `D1TableFlexHeaderItem`, and `D1TableFlexRecord` components with full token definitions, props, styles, and Storybook stories.
- **D1Table Enhancements**:
  - Added `bleed` prop support and `marginBleedX` style tokens for edge-to-edge table layouts.
  - Integrated sticky header props (`headerTop`, `scrollBottomSticky`), multi-row header merging, 3-state sorting events, and interactive search stories.
- **D1SkeletonItem**:
  - Introduced `D1SkeletonItem` UI component supporting `textVariant` prop and skeleton wrappers.
- **D1Placeholder**:
  - Introduced `D1Placeholder` UI component wrapping the `Placeholder` constructor.
- **D1ScrollSticky**:
  - Introduced `D1ScrollSticky` UI component wrapping the `ScrollSticky` constructor.

## [0.88.0] - 2026-07-06

### Added
- **D1SegmentControlItem**:
  - Introduced the `D1SegmentControlItem` styled UI component wrapping the `SegmentControlItem` constructor.
  - Implemented the layout SFC `D1SegmentControlItem.vue`, mapping class tokens, styles, and emits.
  - Added Storybook configuration `D1SegmentControlItem.stories.ts`.
- **D1SegmentControl**:
  - Migrated dynamic design tokens mapping under `properties.json` translating them to system-compliant tokens (e.g. `{sys.spacing.x}`, `{sys.palette.onSurface}`, `{sys.opacity.overlay}`, `{sys.rounded.md}`).
  - Ran `npm run ui` to regenerate variables, style tokens, and type-safe properties.

## [0.83.0] - 2026-07-02

### Added
- **D1FormattedNumber**:
  - Introduced the `D1FormattedNumber` styled UI component wrapping the `FormattedNumber` constructor.
  - Configured custom design tokens under `properties.json` and styles under `styleToken.scss`.
  - Added support for value, currency, unit, language, and format props.
  - Implemented interactive rendering previews (`D1FormattedNumberAiWiki.vue`), Storybook stories (`D1FormattedNumber.stories.ts`), and bilingual MDX documentation.
  - Registered exports and routes under global library configs.

## [0.82.0] - 2026-07-02

### Added
- **D1BulletItem**:
  - Added support for the `palette` property control (dynamic colors: red, orange, blue, green, etc.).
  - Registered the `palette` prop inside `properties.json`, `props.ts`, `styleToken.scss`, and `wikiData.ts`.

### Changed
- **D1Bullet**:
  - Added `gap` token (`{sys.spacing.x}`) to `properties.json` and styled it under `styleToken.scss`.
  - Integrated `D1BulletItem` component registration in `D1Bullet.vue` design constructor config.
  - Updated stories and MDX documentation (added HTML rendering demos / stories).
- **D1BulletItem**:
  - Refactored padding properties in `properties.json` (swapped `sys.spacing.xl` to `sys.spacing.md`, removed custom padding sizes under `~size`).
  - Added story configurations (multi-item rendering) and MDX slot details.
- **D1Menu / D1Select**:
  - Formatted and aligned option array structures in stories.
  - Cleaned up obsolete design token classes for `bulletItem` in `list.json`.

## [0.79.0] - 2026-06-29

### Added
- **D1BreadcrumbItem**: Introduced `D1BreadcrumbItem` styled component wrapping `BreadcrumbItem` constructor.
- **D1Breadcrumbs**: Introduced `D1Breadcrumbs` styled component wrapping `Breadcrumbs` constructor.
- **D1Bullet**: Introduced `D1Bullet` styled component wrapping `Bullet` constructor.
- **D1BulletItem**: Introduced `D1BulletItem` styled component wrapping `BulletItem` constructor.

## [0.77.0] - 2026-06-28

### Added
- **D1Avatar**:
  - Regenerated component properties and types to support the new `reduction` and `tabindex` properties.
  - Enabled support for `EventClickInclude` (interactive click handling and link navigation attributes / tag resolving).
  - Regenerated story configuration `D1Avatar.stories.ts`, design tokens `styleToken.scss` and generated Vue files `D1Avatar.vue`, `D1AvatarAiWiki.vue`.

## [0.76.0] - 2026-06-27

### Added
- **D1Alert**: Introduced the styled UI component wrapping the `Alert` constructor:
  - Supports structural configurations (title/label, descriptions, custom trailing icons, alert actions, and alert link integration) with slots and properties bindings.
  - Custom design tokens configured under `properties.json` and styles under `styleToken.scss` with theme-specific variable support.
  - Implemented interactive rendering previews (`D1AlertAiWiki.vue`), Storybook stories (`D1Alert.stories.ts`), and bilingual MDX documentation.
- **D1AlertLink**: Introduced the styled UI component wrapping the `AlertLink` constructor:
  - Added support for action event emitters, custom slot templates, and divider layout rules.
  - Custom design tokens configured under `properties.json` and styles under `styleToken.scss` with theme-specific variable support.
  - Implemented interactive rendering previews (`D1AlertLinkAiWiki.vue`), Storybook stories (`D1AlertLink.stories.ts`), and bilingual MDX documentation.

### Changed
- **D1MenuCountry / D1MenuLanguage**: Renamed `countryList` property to `list` across component story configurations and wiki metadata mappings.

## [0.74.0] - 2026-06-25

### Added
- **D1InputSocial**: Introduced the `D1InputSocial` UI component wrapping the `InputSocial` constructor:
  - Supports input mask styling, customizable prefix/suffix profile URL renders, and social network selection dropdown.
  - Implemented design tokens in `properties.json` and styles under `styleToken.scss` with theme-specific variable support.
  - Added comprehensive stories, bilingual MDX documentation, and interactive rendering previews.
- **D1MenuLanguage**: Introduced the `D1MenuLanguage` UI component wrapping the `MenuLanguage` constructor:
  - Integrates language options, list item flags, and system translation updates.
  - Configured custom storybook stories, properties schemas, and wiki metadata.

## [0.72.0] - 2026-06-18

### Added
- **D1SelectableArea**: Introduced the `D1SelectableArea` UI component wrapping the core `SelectableArea` constructor:
  - Standardized slot bindings and overlay square animations.
  - Implemented spacing configurations, custom design tokens, and theme-specific styles under `properties.json` and `styleToken.scss`.
  - Created interactive Storybook stories (`D1SelectableArea.stories.ts`), bilingual MDX documentation, and wiki metadata configs.
  - Added a rendering preview component (`D1SelectableAreaAiWiki.vue`) for demonstrating drag selection and click selections.

## [0.71.0] - 2026-06-17

### Added
- **D1DraggableWrapper**: Introduced the styled UI component wrapper (`D1DraggableWrapper`) for the core draggable list reordering constructor:
  - Standardized slot bindings (`className`, `classClick`, `classPosition`) for draggable child items.
  - Configured custom design tokens in `properties.json` for active and returning item outlines and opacity.
  - Styled active/dragged states (`&__item--active`, `&__item--return`) in `styleToken.scss` using theme-specific variables and mixins (`ui.outlineOpacity`, `ui.outlineColor`).
  - Added comprehensive interactive stories (`D1DraggableWrapper.stories.ts`), MDX documentation (`D1DraggableWrapper.mdx`), properties schemas, and wiki metadata configurations.
  - Created `D1DraggableWrapperAiWiki.vue` containing interactive rendering previews of list reordering with grab handles.

## [0.70.0] - 2026-06-08

### Added
- **D1Pagination**: Introduced the `D1Pagination` UI component wrapping the core `Pagination` constructor:
  - Supports navigation layouts, pagination buttons, custom slots (`leading`, `info`, `trailing`), and active page v-model bindings.
  - Implemented spacing configurations, custom design tokens, and style class definitions under `properties.json` and `styleToken.scss`.
  - Built responsive adaptivity via custom modifiers (`d1-pagination--adaptive--[size]` and `d1-pagination--adaptiveMore--[size]` mapping to standard system breakpoints).
  - Added complete interactive stories (`D1Pagination.stories.ts`), MDX documentation (`D1Pagination.mdx`), wiki metadata configurations (`wikiData.ts`), and a combined accumulative page loading story.

### Changed / Improved
- **D1Menu**: Configured default `compMod` parameter in `D1Menu.vue` to set the nested `window` sub-component's width to `'auto'`.
- **D1Pagination**: Updated component configuration in `D1Pagination.vue` to delegate styled component modifiers (`compMod`) to inner button (text mode, small size, inverse) and load-more (secondary style, small size) elements.

## [0.68.0] - 2026-06-05


### Added
- **D1InputPhone**: Registered new design token attributes `countryBlock`, `countryDefault`, and `maskAttrs` in Storybook/wiki metadata properties mappings.
- **D1InputPhone**: Introduced `InputPhoneVModel` (reactive binding) and `InputPhoneCountryBlock` (country lock options) preview configurations to component stories.
- **D1InputPhone**: Added comprehensive documentation describing component events (`input`, `change`) and slot bindings (`label`, `prefix`, `suffix`, `caption`, `leading`, `trailing`) in the component MDX guide.

## [0.67.3] - 2026-06-02

### Added
- **D1InputPhoneDialCode**: Integrated the styled `D1InputPhoneDialCode` component wrapping the dial-code constructor.
- **D1InputPhoneDialCode**: Created interactive Storybook configurations, properties schemas, and bilingual MDX documentation.

## [0.67.2] - 2026-05-26

### Added
- **D1ActionSheet**: Added comprehensive interactive stories and router navigation maps for demonstrating ActionSheet usage.

## [0.67.1] - 2026-05-25

### Changed / Improved
- **D1MenuButton**: Cleaned up component structure by removing the unused sub-input component reference, default props (`iconSearch`, `inputSearchAttrs`), `#input` properties schema, and related styling rules, since search/filter is now handled natively by the dropdown menu.
- **D1MenuChip**: Removed obsolete sub-input references, default properties, and styling definitions to match the constructor-level search delegation.
- **D1Select**: Cleaned up unused input component registration, token properties, and style classes, delegating search input handling to the overlay menu component.
- **Tokens & Theme**: Formally registered the `select` component in `src/styles/Ui/list.json` to define and bind the standard design token `--d1-select-main` mapping to `{d.select}`.

## [0.67.0] - 2026-05-24

### Added
- **D1MenuButton**: Implemented the new `D1MenuButton` component as a fully-styled D1 design system component wrapping the core `MenuButton` constructor.
- **D1MenuButton**: Added detailed interactive stories (`D1MenuButton.stories.ts`), MDX documentation (`D1MenuButton.mdx`), properties definition, and design token configurations (`properties.json`, `styleToken.scss`).
- **D1MenuButton**: Included custom `D1MenuButtonAiWiki.vue` preview mapping to demonstrate component usage under various configurations.

### Changed / Improved
- **D1ListItem**: Updated layout styling and margin properties under `styleToken.scss` and `properties.json` to support selection indicators.
- **D1Select / D1Menu**: Updated design templates and stories to align with the core constructor refactoring.

## [0.65.2] - 2026-05-23

### Added
- **D1ListItem**: Integrated the new `checkbox` and `radio` components (`D1Checkbox` and `D1Radio`) into the component rendering.
- **D1ListItem**: Supported `controlPosition` prop with adaptive screen sizes (`autoSm`, `autoMd`, `autoLg`, `autoXl`, `auto2xl`) for responsive order positioning of built-in controls.
- **D1ListItem**: Added `iconCheckbox` default value to `'check'`.
- **D1ListItem**: Documented the new list item selection properties (`checkboxAttrs`, `radioAttrs`, `iconCheckbox`, `selectionStyle`, `controlPosition`) in Storybook/Wiki metadata properties definitions.

### Changed / Improved
- **D1ListItem**: Removed `selected` property from `PropsToken`.

## [0.65.1] - 2026-05-22

### Added
- **D1Window**: Added `iconPaddingX` and `iconPaddingY` design tokens to the `D1Window` component styles (`properties.json` and `styleToken.scss`) to allow independent configuration of internal icon paddings.

## [0.65.0] - 2026-05-22

### Added
- **Exports**: Exposed `./D1TextDescription` and `./D1TextLabel` in the package exports mapping.
- **Scrollbar**: Added the `clientOnly` property description to the Storybook metadata properties definitions list.

### Changed / Improved
- **D1Chip**: Adjusted height property definitions for all sizing classes. Increased `sm` from 6 to 8 (24px to 32px), `md` from 8 to 10 (32px to 40px), and `lg` from 10 to 12 (40px to 48px).
- **D1Window**: Updated styles for the body selector to introduce a border outline (including `border-width`, `@include ui.borderColor`, and `@include ui.borderOpacity`). Increased the adaptive height subtraction margin to `6` times the window padding variable.
- **Maintenance**: Refactored the package script to run general `dxt-ui` utility tasks.

## [0.64.0] - 2026-05-20

### Added
- **D1TextLabel**: Implemented the `D1TextLabel` UI component using the core `TextLabel` constructor, providing standardized styling and dynamic wrapper tags.
- **D1TextDescription**: Implemented the `D1TextDescription` UI component using the core `TextDescription` constructor, offering lightweight and semantic layout description support.

### Changed / Improved
- **Core Sync**: Synchronized with `@dxtmisha/constructor` v0.64.0, integrating `LabelInclude` and `DescriptionInclude` changes.
- **Tokens and Styling**: Updated BEM subclasses and registered `D1TextLabel` and `D1TextDescription` design settings and properties.

## [0.59.3] - 2026-05-14

### Added
- **D1TabItem**: Implemented explicit styling for the `disabled` state, including design token support for opacity and color resets.

### Changed / Improved
- **D1TabsNavigation**: Refactored the `divider` variant implementation to use direct border styling instead of pseudo-elements, ensuring more reliable rendering and better design token integration.
- **Tokens**: Updated `TabItem` and `TabsNavigation` property definitions to support new visual states and structural refinements.
- **Core Sync**: Synchronized with `@dxtmisha/constructor` v0.59.3, adopting the latest accessibility and SSR optimizations for tabs and motion components.

## [0.59.1] - 2026-05-13

### Changed
- **Properties**: Updated all component `props.ts` files to use stricter union types (removing generic `string`). This provides better type safety and autocompletion for D1 components.
- **Wiki**: Updated `wikiData.ts` files across the package to align with the new property type definitions in the core constructor.

## [0.59.0] - 2026-05-13

### Added
- **D1Radio**: Introduced the `D1Radio` component, implemented using the core `Radio` constructor.
- **Documentation**: Added bilingual documentation for the `Radio` component.
- **Demos**: Integrated `Radio` examples into the demo application suite.

### Changed
- **D1Checkbox**: Refactored to use the updated core selection logic.

## [0.57.4] - 2026-05-11

### Changed / Improved
- **D1Field**: Updated the `outlined` variant to include a `focusWithin` state, ensuring consistent visual behavior by resetting the outline width.
- **Core Integration**: Synchronized with `@dxtmisha/constructor` v0.57.6, adopting the new performance-optimized getter architecture for all field-related components.
- **SSR Stability**: Improved hydration consistency by leveraging the updated `ClientOnlyInclude` patterns from the core constructor.
- **Maintenance**: Updated internal properties and design tokens for the `Field` component to support more granular state management.

## [0.57.0] - 2026-05-02

### Added
- **D1ClientOnly**: Added a new component for client-side only rendering, ensuring consistent behavior across SSR and CSR.
- **D1PageArea**: Introduced a new component for managing structured page areas.
- **Documentation**: Added comprehensive bilingual (EN/RU) MDX documentation and updated `wikiData.ts` for all new and updated components.

### Changed / Improved
- **D1Actions & D1SnackbarItem**: Updated design tokens, styles, and documentation metadata to support enhanced configuration options.
- **D1Progress**: Updated styles and properties to align with the core `Progress` component refactor.
- **Build**: Synchronized and updated build artifacts and type definitions across the package.

## [0.52.3] - 2026-05-01

### Added
- **D1Container**: Introduced a new `D1Container` component with its own set of design tokens to unify and standardize layout architectures.
- **D1Area**: Added the `D1Area` component for flexible, area-based structural layouts.
- **D1Header**: Added the `D1Header` component for building standardized application headers.
- **D1Snackbar**: Added the `D1Snackbar` and `D1SnackbarItem` components for standardized notification and toast messages.

### Changed / Improved
- **Layout Components**: Refactored core layout components (`D1Block`, `D1Group`, `D1Page`, `D1Section`) to align with the new container standards, improving visual consistency and token integration.
- **Tokens and Styles**: Updated `ui-properties.scss` and token generation logic to fully support the new layout, area, and header components.
- **D1Image**: Structural improvements and better SSR compatibility.
