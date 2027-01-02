# Changelog

All notable changes to this project will be documented in this file.

## [2.7.0] - 2027-01-02

### Added
- **Article and landing constructors**: `ArticleCard`, `ArticleContent`, `ArticleMeta`, `FeatureCard`, `Figure`, `Hero`, `Plate`, `PricingCard`, `Quote`, `Share`, `TableOfContents`, `Ticker`.
- `align` for `Header` and `Footer`.
- Default texts for copy link, email, share, source, reading time, views, table of contents, ticker and excluded features.
- `ai-resources/`: usage, mechanics and `properties.json` skills for the article and landing groups and `properties.json` skills for the other groups.

### Fixed
- Skeleton state of action buttons in `Result`.
- `Result` hides its empty parts.
- `Chart` tooltip stays over the point on a stretched canvas.

## [2.6.0] - 2027-01-01

### Added
- **Calendar and time**: `Calendar*`, `CalendarBoard*`, `DatePicker`, `TimePicker`, `ClockInput`, `InputDate`, `InputTime`.
- **Charts**: `Chart`, axis, grid, legend, tooltip, sparkline, series and simple chart constructors.
- **Chat**: `Chat`, `ChatChoices`, `ChatComposer`, `ChatMessage`, `ChatQuote`.
- **Maps**: `Map`, map controls, markers, overlays, `InputPlace`, `InputAddress`.
- **Formatted values**: `FormattedDate`, `FormattedFileSize`, `FormattedGeo`, `FormattedList`, `FormattedName`, `FormattedPercent`, `FormattedPhone`, `FormattedPlural`.
- **Commerce and content**: `CardMedia`, `CartItem`, `ProductCard`, `Price`, `Quantity`, `Rating`, `Descriptions`, `Result`, `SelectionCard`, `Steps`, `Swatch`, `Tag`, `Timeline`.
- **Layout, media and navigation**: `Carousel`, `CarouselMultiple`, `Drawer`, `Gallery`, `GalleryThumbnails`, `ImageZoom`, `InputCountry`, `InputLanguage`, `Link`, `MotionFade`, `MotionScroll`, `NavigationPanel`, `Panel`, `Sidebar`, `Snippet`, `Video`, `Widget`, `WidgetGrid`.
- **Chat lists**: `ChatList`, `ChatListItem`, `ChatReactions`, `ChatDivider`.
- **Comments and notifications**: `Comment`, `CommentList`, `NotificationItem`, `NotificationList`.
- **Page and social**: `PageMain`, `Footer`, `SocialList`, `SocialItem`.
- **Skills**: Mechanics guides in `ai-resources/`.

### Changed
- Deduplicated design classes, dependency factories and hot paths in Chart, Table and Formatted constructors.
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.9.0`), `@dxtmisha/functional-basic` (`>=2.7.0`), `@dxtmisha/media` (`>=1.3.0`), and `@dxtmisha/styles` (`>=1.3.0`).

### Fixed
- Accessibility, keyboard, right-to-left, SSR and window behaviour fixes across components.

## [2.5.0] - 2026-12-19

### Added
- **`Surface` & `CellInclude`**: Added `Surface` component (`src/constructors/Surface/`), `CellInclude`, and `PluginClean` with unit tests and documentation.

### Changed
- **Constructor Audits & Updates**: Updated `ActionSheet`, `Dialog`, `Dropzone`, `Checkbox`, `Field`, `Image`, `InputCodeItem`, `List`, `ListGroup`, `Progress`, `ProgressBar`, `SelectableArea`, `Skeleton`, `Slider`, `TableFlex`, `TableItem`, `Tooltip`, `Window`, and other constructors along with `ai-resources/` skills.
- **Types & AI Definitions**: Regenerated library exports, constructor definitions, build output, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.8.0`), `@dxtmisha/functional-basic` (`>=2.6.0`), and `@dxtmisha/styles` (`>=1.2.0`).

## [2.4.0] - 2026-12-08

### Added
- **`FormElementsValue`**: Extracted form element value resolution and mutation logic into `FormElementsValue` (`src/constructors/Form/FormElementsValue.ts`) with full unit test coverage (`FormElementsValue.test.ts`).
- **`HorizontalScrollSelected`**: Extracted selected-item lookup and post-mount scroll alignment into `HorizontalScrollSelected` extending `DesignLifecycleAbstract` (`src/constructors/HorizontalScroll/HorizontalScrollSelected.ts`), with unit tests (`HorizontalScrollSelected.test.ts`, `HorizontalScrollDesign.test.ts`).

### Changed
- **Constructor Audits & `shallowRef` Migration**: Migrated safe DOM/component ref declarations to `shallowRef` across constructor helpers (`AccordionHead`, `DropzoneInput`, `FieldElement`, `ListControl`, `ComponentIncludeAbstract`), and completed full review, hardening, bilingual JSDoc, and unit/SSR test cycles for `DraggableWrapper`, `FieldCounter`, `Form`, `FormattedNumber` (reusing cached `GeoIntl.getInstance()`), `FormattedUnit`, `Grid`, `GridItem`, `Headroom` (lazy `expose`), `HorizontalScroll`, `Image`, and `Mask`.
- **Types & AI Definitions**: Regenerated library exports, constructor definitions, build output, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.1`) and `@dxtmisha/functional-basic` (`>=2.5.0`).

### Fixed
- **`Form`, `Image` & `Mask` Edge Cases**: Fixed `shallowRef` reactive trigger for `FormError`, hardened `FormElementsNative`/`FormProvide`, and resolved edge-case bugs uncovered during the `Image` and `Mask` review cycles (`ImageFile`, `ImagePdf`, `MaskCharacter`, `MaskDate`, `MaskEmit`, `MaskEvent`, `MaskFormat`, `MaskValidation`, `MaskValue`).

## [2.3.0] - 2026-12-07

### Added
- **`CarouselPaginationItem` Component**: Added `CarouselPaginationItem` constructor (`src/constructors/CarouselPaginationItem/`), `CarouselPaginationItemInclude`, styles, properties, unit/SSR tests, and exported `./CarouselPaginationItem` (`src/library/carouselPaginationItem.ts`, `package.json`).
- **`ProgressVisible` & `SkeletonVisible`**: Added `ProgressVisible` (`src/constructors/Progress/ProgressVisible.ts`) and `SkeletonVisible` (`src/constructors/Skeleton/SkeletonVisible.ts`) visibility managers along with unit test suites.

### Changed
- **Constructor Audits & Lifecycle Updates**: Audited and updated `Anchor`, `CarouselPagination` (migrated item tokens to `CarouselPaginationItem`), `ClientOnly`, `ClockDial`, `ClockPeriod`, `Collage`, `CropArea`, `DraggableWrapper`, `Form`, `HorizontalScroll`, `Image`, `InputCodeItem`, `InputFileItem`, `InputImage`, `InputSearch`, `List`, `Mask`, `MotionAxis`, `MotionFlip`, `MotionTransform`, `Pagination`, `Progress`, `Skeleton`, `Snackbar`, `TableHeaderItem`, `TabsNavigation`, `TextareaAutosize`, `Tooltip`, and `Window`, along with lifecycle updates via `DesignLifecycleDelayAbstract`, expanded unit/SSR tests, and `TextInclude` MDX docs.
- **Types & AI Definitions**: Regenerated library exports, constructor definitions, build output, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.0`) and `@dxtmisha/functional-basic` (`>=2.4.0`).

### Fixed
- **`ArrowElement.getRectUnscaled`**: Compensated ancestor CSS `transform`/`scale` in `ArrowElement` and `ArrowParent` (`src/constructors/Arrow/`) so arrow positioning and clip-path coordinates remain accurate during scale transitions, with unit test coverage (`ArrowElement.test.ts`, `ArrowParent.test.ts`, `ArrowPosition.test.ts`).
- **`InputPhoneDialCode` Defaults**: Explicit `modelSelected: undefined` default in `src/constructors/InputPhoneDialCode/props.ts` to prevent Vue Boolean-union coercion.

## [2.2.1] - 2026-12-04

### Changed
- **Lifecycle Helper Migration**: Migrated 20 constructors (`Arrow`, `Collage`, `DraggableWrapper`, `Field`, `InputCodeItem`, `List`, `Mask`, `MotionAxis`, `MotionFlip`, `MotionSticky`, `MotionTransform`, `ScrollSticky`, `Scrollbar`, `SelectableArea`, `Slider`, `Snackbar`, `TabsNavigation`, `TextareaAutosize`, `Tooltip`, and `Window`) to `DesignLifecycleAbstract` lifecycle resource helpers and expanded unit test coverage.

### Fixed
- **Boolean Prop Coercion (`Checkbox`, `Radio`, `Switch`)**: Added explicit `value: undefined` default in `defaultsCheckbox`, `defaultsRadio`, and `defaultsSwitch` (`src/constructors/Checkbox/props.ts`, `src/constructors/Radio/props.ts`, `src/constructors/Switch/props.ts`) so Vue SFC `Boolean` prop coercion does not turn an omitted `value` prop into `false` and override `v-model` (`modelValue`) in `FieldValueInclude`.
- **Boolean-Union Prop Defaults (`selected`, `modelSelected`, `focus`)**: Explicitly defaulted `selected` and `modelSelected` to `undefined` in `ChipGroup`, `Collage`, `InputPhoneDialCode`, `Menu`, `MenuCountry`, `Tabs`, and `TabsNavigation`, and defaulted `focus` and `selected` to `undefined` in `List` and `NavigationRail`, preventing Vue SFC Boolean-union coercion to `false`.
- **Plain CSS SCSS Injection (`PluginStyle`, `PluginCode`, `PluginTool`)**: Restricted SCSS `@use` and `@include` injection in `PluginStyle` strictly to `.scss`/`.sass` files (via `PluginTool.isScss` / `PluginCode.isScss`) to prevent LightningCSS `Unknown at rule @use` warnings on plain CSS files.

## [2.2.0] - 2026-12-03

### Added
- **Sticky List Search Filter**: Made `List` filter input sticky (`position: sticky`, `top: ui.v('?sys.sticky.top', 0)`, `z-index: 20` in `src/constructors/List/style.scss`), added `data-list-filter-input="1"` in `ListDesign.tsx`, refined `ListFocus` keyboard navigation, and switched `Menu` list container overflow to `overflow: clip` (`src/constructors/Menu/style.scss`).
- **Field Types**: Exported `FIELD_GROUP_DEFAULT` and `FieldInputCheckListInclude` in `src/types/fieldTypes.ts`.
- **Touch Gesture Lifecycle (`TouchEventInclude`)**: Added active gesture state tracking, `gestureSequence` counter, `destroy()`, SVG `Element` support, symmetrical `+-80px` thresholds, idle move guards, and active element cleanup on target switch or outside release (`src/classes/TouchEventInclude.ts`).
- **Storybook MDX Documentation**: Added trilingual (`en`, `ru`, `vi`) Storybook MDX documentation for `SuffixInclude`, `TabIndexInclude`, `TeleportInclude`, `TextInclude`, `TextIncludeInstance`, `TouchEventInclude`, and all 15 `Field*Include` classes (`FieldArrowInclude` through `FieldVisibilityInclude`).

### Changed
- **Lifecycle Watcher & Resource Migration**: Migrated constructor classes across `Arrow`, `Bars`, `CarouselPagination`, `Checkbox`, `ClockPeriod`, `Collage`, `CropArea`, `Field`, `Form`, `Image`, `ImageCrop`, `InputCodeItem`, `InputFileItem`, `InputImage`, `InputPhone`, `List`, `ListItem`, `Mask`, `Menu`, `Motion*`, `Pagination`, `ScrollSticky`, `Scrollbar`, `SelectableArea`, `Slider`, `TableFlexRecord`, `Tabs`, `TabsNavigation`, `TextareaAutosize`, `Tooltip`, and `Window` to `DesignLifecycleAbstract` managed watchers, animation frames, and lazy event items.
- **Include & Constructor Audits**:
  - Refined `SuffixInclude`, `TabIndexInclude`, `TeleportInclude`, `TextInclude`, `TextIncludeInstance`, and all `Field*Include` classes with widened `RefOrNormalOrFunction` inputs, `isFilledOrNumber` numeric `0` handling, `hasKey()` prototype guards, nested Shadow DOM / `Shift+Tab` support, decimal step rounding, and expanded unit test suites.
  - Audited and refined `AlertLink` (`AlertLinkInclude` `hasInitElement = false` and `getObjectNoUndefined` prop filtering), `Area`, `Arrow` (`ArrowElement`, `ArrowElementTarget`, `ArrowEvent`), `InputPhone`, `InputPhoneDialCode`, `Mask`, `MenuCountry`, and `getClassTagAStatic`, expanding unit test coverage.
- **Types**: Regenerated `src/library.ts`, constructor definitions, build output, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.6.0`) and `@dxtmisha/functional-basic` (`>=2.3.0`).

### Fixed
- **`TabIndexInclude`**: Fixed keydown listener leak when `active()` becomes `false` and canceled pending `frameReset` on `goTo()` / `updateOldElement()`.
- **`MenuCountry`**: Handled explicit `modelSelected: false` safely when resolving selected country bindings (`src/constructors/MenuCountry/MenuCountry.ts`).

## [2.1.0] - 2026-12-01

### Added
- **`StickyInclude.is()` & Lifecycle Integration**: Added static `StickyInclude.is(props?)` predicate and migrated `StickyInclude` (`src/classes/StickyInclude.ts`) to extend `DesignLifecycleAbstract` with clean `onMounted`/`onUnmounted` lifecycle orchestration.
- **Types**: Exported `SortIncludeList<T>` in `src/types/sortTypes.ts` with `Readonly<Ref<...>>` and `readonly T[]` support across `SortColumn`, `SortIncludeSort`, and `SortIncludeSortDir`.
- **Storybook MDX Documentation**: Added trilingual (`en`, `ru`, `vi`) Storybook MDX documentation for `LabelNumberInclude`, `ModelInclude`, `ModelValueInclude`, `PaginationInclude`, `PrefixInclude`, `ScrollToXInclude`, `SearchInclude`, `SortInclude`, and `StickyInclude`.

### Fixed
- **`InputSearch`**: Removed invalid boolean `cancel: true` default from `defaultsInputSearch` (`src/constructors/InputSearch/props.ts`) so the string token default (`'auto'`) from `Field` applies properly.

### Changed
- **`Table`**: Switched `sticky` dependency in `Table` (`src/constructors/Table/Table.ts`) from eager constructor instantiation to lazy `conditions: () => StickyInclude.is(...)` activation.
- **Include Class Audits & Refinements**: Completed full code review and refinements across `LabelHighlightInclude`, `LabelNumberInclude`, `ModelInclude`, `ModelValueInclude`, `PaginationInclude`, `PrefixInclude`, `ScrollToXInclude`, `SearchInclude`, `SortInclude`, and `StickyInclude` — tightening default generics from `any` to `unknown` (`PaginationPropsInclude`, `SearchPropsInclude`, `SortPropsInclude`), improving lifecycle idempotency, scroll timer cleanup, `Number.isFinite` offset guards, `isWindow()` usage, and expanding unit tests.
- **`GridItem`**: Configured `_type: "state"` for `~col` in `src/constructors/GridItem/properties.json`.
- **Types**: Regenerated `src/library.ts`, constructor definitions, build output, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.5.0`), `@dxtmisha/functional-basic` (`>=2.2.1`), `rollup` (`>=4.69.1`), `vue` (`>=3.5.46`), and `vue-router` (`>=5.6.0`).

## [2.0.0] - 2026-11-30

### Removed
- **`ClientOnlyInclude` (Breaking)**: Removed `ClientOnlyInclude` from public exports (`src/library.ts`) in favor of `useMountedRef` and unified include rendering.

### Added
- **Core Base & Helper Infrastructure**:
  - Added `FrameAbstract` (`src/classes/FrameAbstract.ts`), `ControlAbstract.is()`, and `escapeAttributeValue` (`src/functions/escapeAttributeValue.ts`).
  - Modularized `FocusDirection` (`FocusDirectionActive`, `FocusDirectionCoordinates`, `FocusDirectionInclude`) and `Headroom` (`HeadroomCalculation`, `HeadroomElement`, `HeadroomInclude`).
- **Component Constructor Enhancements**:
  - Added formatted phone modes, `e164`/`digits` v-models, autofill handling, `autocomplete` prop, and `FieldBasicExpose.isChanged` across `InputPhone`, `InputPhoneDialCode`, and `MenuCountry` (with grouped alternative dial codes).
  - Added `Icon` `noPointerEvents` modifier, `Button` leading icon support, `Field` warning state, `Tooltip` programmatic `toggle` expose, `InputFileDropzone` reject event, and `ListItemLazyHeight`.

### Changed
- **Include Class Contracts (Breaking)**:
  - Reordered constructor parameters in `RippleInclude` (`naming`, `enabled`, `components`) and standardized include class constructor signatures, `ComponentIncludeAbstract`, `renderLazy`, and skeleton resolution callbacks across include classes.
- **Library-Wide `DesignLogicAbstract` Migration & Audit Cycles**:
  - Migrated component constructors across the library (`Accordion` through `Window`) to the `DesignLogicAbstract` lifecycle architecture with lazy dependency instantiation, replaced `toBinds` with Vue's `mergeProps`, standardized typed `InjectionKey` usage in `AreaInclude`, and expanded unit, SSR, hydration, and visual test suites.
- **Types**: Regenerated `src/library.ts`, constructor definitions, build output, and AI type definitions (`ai-types-list/`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.4.0`), `@dxtmisha/functional-basic` (`>=2.2.0`), `@dxtmisha/media` (`>=1.2.0`), `@dxtmisha/styles` (`>=1.1.0`), `magic-string` (`>=1.4.5`), `rollup` (`>=4.68.3`), `vue` (`>=3.5.45`), and `vue-router` (`>=5.5.1`).

### Fixed
- Resolved TS2883 portable type errors across component constructors and normalized generated file line endings to LF.
- Fixed overflow handling, `CaptionInclude.render` with `slotsChildren`, `barsBack` emission on `value='back'`, Vue `Boolean` prop defaults in `Checkbox`, `Ripple` root attribute forwarding, and `Menu`/`Window` accessibility and `inert` behavior.

## [1.4.6] - 2026-11-09

### Changed
- **`Skeleton` State Management, Accessibility & Styling (`Skeleton`, `style.scss`, `props.ts`)**:
  - Moved `active?: boolean` from `SkeletonPropsToken` (`properties.json`) to `SkeletonPropsBasic` (`src/constructors/Skeleton/props.ts`) and added `[this.naming.getStatusClass('active')]: this.isActive()` to `Skeleton.classes` (`src/constructors/Skeleton/Skeleton.ts`) so nested skeletons inheriting state via `SKELETON_NAME_STATUS` also receive the `--active` modifier.
  - Added `isInvisible()` method (`Boolean(this.props.invisible && (this.isActive() || this.visible.value))`) in `Skeleton` to preserve `--invisible` masking and bind the native `inert` attribute (`inert: this.isInvisible() || undefined`) on the root element during active loading and `delayHide` transitions.
  - Synchronized `aria-busy` in `Skeleton.aria` (`AriaStaticInclude.busy(this.isActive() || this.visible.value)`) so assistive technologies keep `aria-busy="true"` until `delayHide` completes.
  - Scoped content masking inside `@include ui.state('visible')` (`src/constructors/Skeleton/style.scss`) to skeleton utility subclasses (`$skeletonSubclasses` via `mixinSkeletonSubInvisible`) instead of the root container, keeping unmasked child nodes visible when `invisible` is `false`.
  - Added `contain: style` and `@include ui.mediaPrefersReducedMotion { animation: none; }` in `src/constructors/Skeleton/style.scss`.
  - Updated unit and type contract tests in `Skeleton.test.ts` and `Skeleton.types.test.ts`.

## [1.4.5] - 2026-11-09

### Added
- **`ComponentOutlet` Constructor (`ComponentOutlet` & `ComponentOutletDesign`)**:
  - Introduced `ComponentOutlet` logic orchestrator (`src/constructors/ComponentOutlet/ComponentOutlet.ts`) extending `DesignLogicAbstract` to resolve registered Vue components from `ComponentStorage` by `props.name`, merge registered default properties with `props.props`, bind `ref: this.element`, and expose typed instance/DOM access via `getElement<T>()`.
  - Introduced `ComponentOutletDesign` rendering class (`src/constructors/ComponentOutlet/ComponentOutletDesign.tsx`) extending `DesignConstructorAbstract` to render resolved components without a wrapper element, merging `binds`, `getAttrs()`, `classes`, `styles`, and `component.props` via `toBinds`, forwarding `default` and named slots, and falling back to the `default` slot when a component is not found.
  - Added `ComponentOutletProps`, `ComponentOutletPropsBasic`, `ComponentOutletPropsToken`, and `defaultsComponentOutlet` (`props.ts`), `ComponentOutletComponents`, `ComponentOutletEmits`, `ComponentOutletExpose`, `ComponentOutletSlots`, and `ComponentOutletClasses` (`types.ts`), `mixinComponentOutlet` (`style.scss`, `src/library/style.scss`), and `./ComponentOutlet` subpath export (`src/library/componentOutlet.ts`, `package.json`).
  - Added unit, complete component integration, SSR, and TypeScript contract test suites (`ComponentOutlet.test.ts`, `ComponentOutletDesign.test.ts`, `ComponentOutlet.integration.test.ts`, `ComponentOutlet.ssr.test.ts`, `ComponentOutlet.types.test.ts`).

## [1.4.4] - 2026-11-08

### Added
- **`InputPhoneMask` Domestic Trunk Prefix (`'?'`) Rule**:
  - Added `'?'` special mask symbol rule (`pattern: '^(?!06)[0-9]+$'`) in `src/constructors/InputPhone/InputPhoneMask.ts` to disallow the `'06'` domestic trunk prefix.
- **`FieldInputModeInclude` & `FieldAttributesInclude` Enhancements**:
  - Added `search` and `url` input mode mappings in `FieldInputModeInclude` and set `autocomplete: 'off'` for masked `date` and `number` field types.
  - Added `capture` attribute support in `FieldAttributesInclude`.
- **Unit & Lifecycle Test Suites**:
  - Added `InputPhone.test.ts` and expanded unit test suites across `AriaStaticInclude`, `ComponentIncludeAbstract`, `ClientOnlyInclude`, `ModelInclude`, `Field/*` includes, `Plugin/*` classes, `Image/*` sub-constructors, and `MotionTransformElement`.

### Changed
- **`InputPhone` & `Field/*` Migration to `DesignLogicAbstract`**:
  - Migrated `InputPhone` orchestrator (`InputPhone.ts`, `InputPhoneData.ts`, `InputPhoneMask.ts`, `InputPhoneDesign.tsx`) and `Field/*` include classes (`FieldArrowInclude`, `FieldAttributesInclude`, `FieldChangeInclude`, `FieldCodeInclude`, `FieldElementInclude`, `FieldEventInclude`, `FieldFormInclude`, `FieldInputCheckInclude`, `FieldInputModeInclude`, `FieldMatchInclude`, `FieldPatternInclude`, `FieldTypeInclude`, `FieldValidationInclude`, `FieldValueInclude`) to `DesignLogicAbstract` and `DesignLifecycleAbstract` with lazy getter dependencies across `FieldInclude`, `MaskInclude`, `Checkbox`, `Input`, `InputImage`, `InputSearch`, `InputSocial`, `Select`, `SelectAbstract`, `SliderField`, and `Textarea`.
- **`Image` `<picture>` Source Ordering, Lifecycle & Styling**:
  - Updated `ImageImg.picture` (`src/constructors/Image/ImageImg.ts`) to automatically reverse numeric-keyed breakpoint records into descending order while preserving specified order for CSS unit string keys, and documented key constraints in `basicTypes.ts` and `props.ts`.
  - Simplified `img` element positioning in `src/constructors/Image/style.scss` by removing redundant `top: 50%`, `left: 50%`, `min-width: 100%`, `min-height: 100%`, and `-50%` translation overrides in default and `--static` modes.
  - Deferred `ImageEvent`, `ImageLazy`, and `ImageUint8Array` watchers to `onMounted` lifecycle and cleanly reset `ImageData` async state.
- **Class Member Ordering & `Plugin/*` Refinements**:
  - Standardized class member ordering, strict TypeScript types, and bilingual JSDoc across `AriaStaticInclude`, `ComponentIncludeAbstract`, `ImageAdaptiveGroup`, `ImageCoordinator`, `ImageFile`, and `Plugin/*` (`Plugin`, `PluginCode`, `PluginComponents`, `PluginData`, `PluginImport`, `PluginMap`, `PluginStyle`, `PluginTool`), and updated `ai-resources/constructor.md`.
- **Dependencies**:
  - Updated `@dxtmisha/functional` (`>=2.0.3`), `@dxtmisha/functional-basic` (`>=2.1.4`), and `@dxtmisha/media` (`>=1.1.2`) version constraints in `package.json`.

### Fixed
- **`FieldCodeInclude` Native `ValidityState` & Multi-Error Resolution**:
  - Replaced `Object.entries(state)` with `for...in` traversal in `FieldCodeInclude.getIndex()` to properly read Web IDL `ValidityState` prototype getters on native input elements and check key presence in `validationCode` when multiple validity flags are active simultaneously.
- **`FieldPatternInclude`, `FieldInputModeInclude` & `FieldAttributesInclude` Attribute Resolution**:
  - Resolved `pattern`, `inputMode`, and `autocomplete` directly from `props.type` so toggling password visibility does not reset input constraints.
  - Fixed `FieldAttributesInclude.getData` to evaluate `type`, `pattern`, `inputMode`, and `autocomplete` when keys are omitted in `props`, handled `0` values for `min`, `max`, and `step` in `listForCheck`, preserved `typeDefault` in `listForInput`, and avoided overwriting `inputAttrs.value` with `undefined` `valueVariant` in `listForCheckbox`.
- **`MotionTransformElement` CSS ID Escaping & `IconSlots` Typing**:
  - Escaped root element ID selector via `CSS.escape` in `MotionTransformElement` when running in a DOM runtime.
  - Restored `IconSlots` default slot return type compatibility with Vue `SlotsType` in `src/constructors/Icon/types.ts`.

## [1.4.3] - 2026-11-03

### Added
- **Source Maps Generation via `magic-string` (`PluginMap`)**:
  - Introduced `PluginMap` class (`src/classes/Plugin/PluginMap.ts`) generating high-resolution boundary source maps for modified code using `magic-string`.
  - Implemented common prefix (`getPrefixLength`) and suffix (`getSuffixLength`) diffing algorithms to isolate modified code ranges and optimize map generation.
  - Added `map?: boolean` option to `PluginOptions` in `src/types/pluginTypes.ts` to control source map generation.
  - Exported `PluginMap` in `src/library.ts`.
  - Added unit test suite in `src/classes/Plugin/__tests__/PluginMap.test.ts`.
- **`PluginCode` State & Mutation Tracking**:
  - Added `isModified()` method to verify whether code content was altered.
  - Added `set(code: string)` method to update or reset the modified code buffer.
  - Updated unit tests in `src/classes/Plugin/__tests__/PluginCode.test.ts`.

### Changed
- **`Plugin` Source Map & Transform Integration**:
  - Updated `Plugin.transform` to generate source maps via `this.getMap(magicCode)` and return `Rolldown.TransformResult` (`{ code, map }`).
  - Added early return (`null`) when code is not modified (`!magicCode.isModified()`), skipping unnecessary bundler overhead.
  - Added automatic sourcemap detection in `apply()` from Vite build options (`config?.build?.sourcemap`) or dev mode (`PluginTool.isDev(env.mode)`).
  - Added `isMap()` and `getMap()` helper methods.
  - Updated `Plugin` unit tests in `src/classes/Plugin/__tests__/Plugin.test.ts`.
- **Dependencies**:
  - Added `magic-string` (`>=0.30.21`) dependency in `package.json`.

## [1.4.1] - 2026-11-03

### Added
- **`Icon` Unit, SSR & Type Test Suites**:
  - Added comprehensive test suites in `Icon.test.ts`, `Icon.ssr.test.ts`, `Icon.types.test.ts`, and `IconInclude.test.ts` covering ARIA attributes, active/inactive icon bindings, skeleton loading states, lazy dependency instantiation, SSR rendering, and `IconLiteInclude` / `IconInclude` / `IconTrailingInclude` integration.
- **`Arrow` Unit & SSR Test Suites**:
  - Added `Arrow.test.ts`, `Arrow.ssr.test.ts`, and `ArrowInclude.test.ts`, and expanded `ArrowElementTarget.test.ts`, `ArrowEvent.test.ts`, `ArrowParent.test.ts`, and `ArrowPosition.test.ts` covering lifecycle management, DOM rect calculations, and edge cases.

### Changed
- **`Icon` Migration to `DesignLogicAbstract`**:
  - Refactored `Icon` orchestrator (`src/constructors/Icon/Icon.ts`) to extend `DesignLogicAbstract` with lazy dependency instantiation (`enabled`, `event`, `skeleton`).
  - Encapsulated ARIA attributes and interactive bindings (`role`, `ariaLabel`, `tabindex`, `aria-disabled`, `aria-hidden`) in `Icon` via `aria` and `binds` getters.
  - Updated `EventClickInclude` to accept a lazy getter function for `EnabledInclude` across `Avatar`, `BreadcrumbItem`, `Button`, `Cell`, `ClockPeriod`, `Field`, `Icon`, `ListItem`, `NavigationRailItem`, `SelectValue`, and `TabItem`.
  - Refined RTL directional mirroring in `Icon/style.scss` and updated `IconLiteInclude`, `IconInclude`, and `IconTrailingInclude` bindings.
- **`Arrow` Migration to `DesignLogicAbstract`**:
  - Refactored `Arrow` orchestrator (`src/constructors/Arrow/Arrow.ts`) to extend `DesignLogicAbstract` with lazy dependency instantiation (`element`, `elementTarget`, `event`, `parent`, `position`).
  - Encapsulated ARIA attributes in `Arrow` via `aria` and `binds` getters and forwarded `getAttrs()` in `ArrowDesign`.
  - Extended `DesignLifecycleAbstract` in `ArrowPosition`, `ArrowEvent`, and `ArrowParent` with `cancelAnimationFrame` cleanup and single-frame `getBoundingClientRect` caching in `ArrowPosition.update`.
  - Replaced `parseFloat` with `toNumber` in `ArrowElement` and refined `ArrowInclude.toBinds` merge precedence to respect `arrowAttrs`.
- **Vite 8 Compatibility & Dependency Updates**:
  - Updated `Plugin.transform` return type in `src/classes/Plugin/Plugin.ts` to `Rolldown.TransformResult` from `vite`.
  - Updated dependencies `@dxtmisha/functional` (`>=2.0.1`), `@dxtmisha/functional-basic` (`>=2.0.1`), `@dxtmisha/media` (`>=1.0.0`), and `@dxtmisha/styles` (`>=1.0.14`).

### Fixed
- **Strict Type Narrowing & Lifecycle Cleanup**:
  - Parameterized `InputSocialItem<MaskPropsInclude['mask']>` in `InputSocial.data` so `mask` bindings strictly match `MaskPropsInclude['mask']`.
  - Added `!isArray(value)` guard in `MenuValue.setValue` to narrow `ListSelectedList` to `NumberOrStringOrBoolean` before emitting `updateValue`.
  - Fixed `HTMLElement` target resolution in `ArrowElementTarget` via `getElement` and guaranteed parent style cleanup on unmount in `ArrowParent` by retaining the parent element reference.

## [1.4.0] - 2026-10-23

### Added
- **`Image` Decoding & Binary MIME Sniffing**:
  - Added `decoding` property support (`async`, `sync`, `auto`) across `Image` props, `basicTypes.ts`, and `ImageImg`.
  - Implemented binary magic byte sniffing in `ImageUint8Array` for PNG, GIF, WebP, AVIF, SVG, BMP, ICO, and fallback JPEG.
  - Ensured valid length units in picture breakpoint media queries and added icon font support for filled and two-tone styles.
  - Preserved `onLoad` bind override in `ImageInclude` and expanded comprehensive test suites.
- **`DraggableWrapper` Comprehensive Test Suite**:
  - Added complete unit test suites across all 15 classes and sub-constructors: `DraggableWrapper.test.ts`, `DraggableWrapperDesign.test.ts`, `DraggableWrapperClassesData.test.ts`, `DraggableWrapperClient.test.ts`, `DraggableWrapperDelay.test.ts`, `DraggableWrapperEmit.test.ts`, `DraggableWrapperEvents.test.ts`, `DraggableWrapperItem.test.ts`, `DraggableWrapperItemActive.test.ts`, `DraggableWrapperItemFocus.test.ts`, `DraggableWrapperItemGo.test.ts`, `DraggableWrapperItemSelection.test.ts`, `DraggableWrapperPosition.test.ts`, `DraggableWrapperSelection.test.ts`, and `DraggableWrapperSquare.test.ts` (121 passing tests).
- **`Scrollbar` & `Ripple` Test Suites**:
  - Added unit test suites for `Scrollbar`, `ScrollbarDesign`, `ScrollbarInclude`, `ScrollbarBorder`, `Ripple`, and `RippleItem`.
- **Bilingual JSDoc Documentation**:
  - Added full bilingual JSDoc (English and Russian) adhering to project standards across `DraggableWrapper` classes, methods, properties, and auxiliary types.

### Changed
- **`DraggableWrapperEvents` Lifecycle Orchestration**:
  - Refactored `DraggableWrapperEvents` to inherit `DesignLifecycleAbstract` with automatic global event listener cleanup on component unmount (`onUnmounted`).
- **Alphabetical Dependency Injection**:
  - Sorted constructor dependencies in alphabetical order across `DraggableWrapper`, `Image`, `Ripple`, and `Scrollbar` orchestrator classes.
- **`DesignName` Rest Parameters Migration**:
  - Updated all constructor naming calls (`getStatusClass`, `getStyle`, `getSubClass`) to use rest arguments (`...names: (string | number | undefined)[]`) instead of array parameters.
- **Code Style Refactoring**:
  - Replaced abbreviated and temporary variable names (`dx`, `temp`, `val`, `el`) with descriptive identifiers in `DraggableWrapperSquare`.

### Fixed
- **Type Instantiation & TS Compatibility**:
  - Made `item?: FieldMasks` parameter optional in `FieldPatternItemOrFunction` to support `executeFunction(pattern)` invocations in `FieldInputCheckInclude`.
  - Fixed `isArray` generic type arguments in `ImageCoordinator`.
  - Resolved `TS2589` (infinite type instantiation recursion) in `DraggableWrapperDesign`, `ScrollbarDesign`, and `ScrollbarInclude` test suites by eliminating recursive reactive wrapper unwrapping.

## [1.0.0] - 2026-10-18

### Added
- **`InputSearch` Component Constructor**:
  - Introduced `InputSearch` constructor (`src/constructors/InputSearch/`) coordinating search input, URL query state synchronization (`query`), debounced typing, clear actions, and loading states.
  - Decomposed into modular helper classes: `InputSearch` (master orchestrator), `InputSearchDesign` (JSX rendering engine), and `InputSearchQuery` (URL query synchronization and debounced input handling).
  - Added `textSearch` property to `TextInclude` and `textTypes.ts` with English and Russian translations.
  - Added library export entrypoint in `src/library/inputSearch.ts` and style registration in `src/library/style.scss`.
  - Added unit test suite in `src/constructors/InputSearch/__tests__/InputSearchQuery.test.ts`.
- **`InputFileItem` Crop Integration**:
  - Integrated image cropping dialog into `InputFileItem` via `crop` prop, `iconCrop`, `textCrop`, and `onCrop` event emission.
  - Added `getCrop()` method to `InputFileItemExpose` to retrieve current `CropAreaCoordinator` values.
  - Decomposed crop handling into dedicated `InputFileItemCrop` class.
  - Added `#buttonCrop` subclass in `properties.json`.
- **`ImageSource` Helper**:
  - Introduced `ImageSource` utility class to handle explicit image prefixes (`image:*`) and isolate image type detection from font icon fallbacks.
  - Added support for `Uint8Array` image sources in `isType()`.
- **`Image` Unit & Integration Test Suites**:
  - Added `Image.integration.test.ts`, `Image.ssr.test.ts`, `Image.types.test.ts`, and `domFixtures.ts` for comprehensive DOM and SSR testing.
- **`Ripple` Programmatic Control**:
  - Added `add(eventOrCoordinator)` and `addCenter()` methods in `RippleItem` and exposed them on `RippleExpose` and `RippleDesign`.
  - Added support for `ImageCoordinator` coordinates in `RippleItem.add`.

### Changed
- **Architecture & Lifecycle Overhaul (Removal of `this.init()` and `this.refs`)**:
  - **Removed Manual `this.init()`**: Eliminated manual `this.init()` requirement across all 99 component design classes (`*Design.tsx`); classes, styles, and exposed data are now dynamically evaluated.
  - **Migrated to `DesignName`**: Subclass resolution migrated from `this.getSubClass(...)` to `this.naming.getSubClass(...)` across all design constructors.
  - **Removed `refs` Parameter**: Eliminated unused `refs` (`toRefs`) parameter across all design constructors to streamline constructor signatures and reduce reactive overhead.
  - **Optional `components`**: `this.components` is now instantiated conditionally with safe optional chaining (`?.`) on child component renders.
- **`Image` Constructor Overhaul**:
  - Extracted lazy loading logic into dedicated `ImageLazy` helper class with margin tracking, preload offsets, and lifecycle management.
  - Injected `ImageLazy` into `ImageData` and `ImageImg` via dependency injection, orchestrated by `Image.ts`.
  - Decomposed sub-element renderers in `ImageDesign` into readonly arrow function properties (`renderImage`, `renderPicture`, `renderAdaptive`, `renderBackground`).
  - Added reactive `elementSize` and `EventRef` resize listeners to `ImageAdaptiveItem`, disposing properly on unmount.
  - Made `ImageCalculation.factorMax` reactive via `ref<number>(1)`.
  - Normalized coordinates in `ImageCoordinator` to percentages (0–100) via `getValue()`.
  - Preserved query parameters and merged viewer parameters into PDF URLs in `ImagePdf`.
  - Supported standalone `fetchPriority` in `ImageImg` regardless of lazy loading state.
  - Strictly typed `ImageAttrs`, `ImagePictureItem`, and `CSSProperties`, eliminating residual `any` types.
- **`InputFileItem` Enhancements**:
  - Decomposed file actions into `InputFileItemButton`, `InputFileItemDelete`, and `InputFileItemCrop`.
  - Added `tile` appearance overlay improvements with border-radius inheritance.
- **`Ripple` Improvements**:
  - Filtered `pointerdown` events to primary button and primary pointer only.
  - Added timeout fallback cleanup to prevent orphaned DOM ripple elements.
- **`Field` Include Enhancements**:
  - Supported optional `type` in `FieldInputModeInclude` and functional props evaluation in `FieldAttributesInclude`.
- **`Scrollbar`**:
  - Refactored `ScrollbarBorder` coordinate calculations and refined SCSS selectors.
- **Dependencies**:
  - Updated `@dxtmisha/functional` dependency to `>=1.15.18`.
  - Updated `@dxtmisha/functional-basic` dependency to `>=1.11.2`.

### Fixed
- **Circular Dependencies**:
  - Decoupled `InputFileItemCrop` to eliminate circular dependency issues between `InputFileItem` and `ImageCrop`.
- **DOM & SSR Stability**:
  - Added `jsdom` test directives and stabilized click handling in `ScrollbarBorder` and `InputCodeItemEvent` tests.
  - Stabilized dynamic slot updates and keyed pagination content preservation.

## [0.118.3] - 2026-10-07

### Added
- **`Plugin` Style Main Configuration**:
  - Added `styleMain?: boolean` option to `PluginOptions` in `src/types/pluginTypes.ts` to control automatic injection of the library's main style file (`style.css`).
  - Added `isStyleMain()` helper method in `Plugin` class (`src/classes/Plugin/Plugin.ts`).
  - Updated `transform()` in `Plugin` to conditionally execute `this.initMain(code)` when `isStyleMain()` is `true`, resetting `this.first = false` on the first JS/TS file regardless of the style import setting.

## [0.118.2] - 2026-10-05

### Added
- **`InputFileItem` Component Constructor**:
  - Introduced `InputFileItem` constructor (`src/constructors/InputFileItem/`) for rendering and managing individual uploaded files with metadata display, preview thumbnail, upload progress, and status indicators.
  - Decomposed into modular helper classes:
    - `InputFileItem`: Master orchestrator class coordinating file resolution, appearance modes, progress state, delete confirmation dialog, and events.
    - `InputFileItemAppearance`: Resolves visual appearance variants (`standard`, `card`, `list`) and design token bindings.
    - `InputFileItemDesign`: JSX rendering engine assembling thumbnails, captions, status icons, progress bars, delete buttons, and confirmation dialogs.
    - `InputFileItemEvent`: Manages click events and delete actions (`onDelete`, `onDeleteConfirm`).
    - `InputFileItemFile`: Handles file parsing, object URL creation, type detection via `@dxtmisha/media` `MediaFile`, and size formatting.
    - `InputFileItemProgress`: Manages upload and processing progress state.
    - `InputFileItemStatus`: Manages file status states (`pending`, `uploading`, `uploaded`, `error`) and status icons.
  - Added delete confirmation dialog with customizable texts (`textDeleteConfirmTitle`, `textDeleteConfirmMessage`, `textDelete`, `textCancel`).
  - Added support for warning icon (`iconWarning`) and custom status icons.
  - Added library export entrypoint in `src/library/inputFileItem.ts` and export mapping in `package.json`.
  - Added comprehensive unit tests in `src/constructors/InputFileItem/__tests__/`.
- **`InputFileDropzone` Component Constructor**:
  - Introduced `InputFileDropzone` constructor (`src/constructors/InputFileDropzone/`) for drag-and-drop file upload zones.
  - Decomposed into helper classes `InputFileDropzone`, `InputFileDropzoneDesign`, `InputFileDropzoneEvent`, `InputFileDropzoneFiles`, and `InputFileDropzoneInclude`.
  - Added library export entrypoint in `src/library/inputFileDropzone.ts` and export mapping in `package.json`.
  - Added unit tests in `src/constructors/InputFileDropzone/__tests__/`.
- **`ClockPeriod` Component Constructor**:
  - Introduced `ClockPeriod` constructor (`src/constructors/ClockPeriod/`) providing AM/PM period selection logic and keyboard/click navigation for time picker components.
  - Decomposed into helper classes `ClockPeriod`, `ClockPeriodDesign`, `ClockPeriodEvent`, and `ClockPeriodValue`.
  - Exposed `setByHour(hour)` method to dynamically synchronize AM/PM period with selected hour value.
  - Added library export entrypoint in `src/library/clockPeriod.ts` and export mapping in `package.json`.
  - Added unit tests in `src/constructors/ClockPeriod/__tests__/`.
- **`Skeleton` Enhancements**:
  - Added `invisible` prop to preserve skeleton layout dimensions while hiding visual shimmer elements.
  - Added configurable display delay and smooth visibility transitions (`delayHide`, opacity state management).
- **`TextInclude` & Localization**:
  - Added delete confirmation translation properties (`textDeleteConfirmTitle`, `textDeleteConfirmMessage`, `textDelete`, `textCancel`, `textLoading`) with default English/Russian translations.

### Changed
- **`CaptionInclude` Refactoring**:
  - Enhanced caption and subcaption rendering logic to support flexible custom formats and slot fallbacks.
- **`InputImage` Improvements**:
  - Standardized file handling with `FieldFileValue` and updated `InputImageFiles` resolution.

## [0.118.1] - 2026-09-23

### Added
- **`CarouselItem` Component Constructor**:
  - Introduced `CarouselItem` constructor (`src/constructors/CarouselItem/`) coordinating slide elements, indexing, aspect ratio, image binding, snapping, and layout states in carousel compositions.
  - Decomposed into helper classes `CarouselItemData` and `CarouselItemDesign`.
  - Added `data-value` attribute binding and support for image and snap props.
  - Added export entrypoint `./CarouselItem` in `package.json` and styles in `src/library/style.scss`.
  - Added dedicated unit tests in `src/constructors/CarouselItem/__tests__/CarouselItemData.test.ts`.
- **Mask Unit Tests Modularization**:
  - Split monolithic test suites into 24 dedicated, modular unit test files in `src/constructors/Mask/__tests__/` covering buffer, characters, dates, events, formatting, patterns, rubber transitions, selections, validation, and views.

### Changed
- **SSR Lifecycle & Watcher Optimization**:
  - Migrated immediate watchers to `onMounted()` hooks and extracted dedicated update/event handlers across constructor classes (`BarsAction`, `ImageData`, `WindowHidden`, `MotionStickyScroll`, `ScrollSticky`, etc.) to guarantee SSR safety and avoid premature DOM access during server rendering.
  - Updated unit tests and type declarations across `CarouselPagination`, `Collage`, and `Form`.
- **Mask Event & Clear Handling**:
  - Enhanced `clear` method in `Mask` with explicit value assignment and animation frame focus execution.
  - Enhanced `onPaste` handler in `MaskEvent` with `stopPropagation` and change propagation.
- **Dependencies**:
  - Added `rollup` (`>=4.63.4`) dependency to resolve Vite plugin types.
  - Updated workspace and external dependencies to latest stable versions (`vue` `>=3.5.43`, `vue-router` `>=5.3.1`).
- **AI Types Optimization**:
  - Added `// ai-none` directive to secondary helper classes across constructor components to optimize AI types scanning and token consumption.
- **Documentation**:
  - Added comprehensive bilingual JSDoc documentation (English and Russian) for all methods and properties in `AriaStaticInclude.ts`.

### Fixed
- **Mask Unit Tests & Type Safety**:
  - Fixed deep type instantiation and read-only `Ref` type compatibility errors across `Mask` unit test suites.

## [0.118.0] - 2026-09-21

### Added
- **`CarouselPagination` Component Constructor**:
  - Introduced `CarouselPagination` constructor (`src/constructors/CarouselPagination/`) coordinating pagination indicators, slide selection, dynamic scaling, fraction display, and progress bar mode.
  - Decomposed into specialized helper classes: `CarouselPaginationDesign`, `CarouselPaginationItems`, `CarouselPaginationSelected`, and `CarouselPaginationFocus`.
  - Added export entrypoint `./CarouselPagination` in `package.json` and styles in `src/library/style.scss`.
- **`ControlAbstract` & Keyboard Navigation**:
  - Extracted base controller `ControlAbstract` (`src/classes/ControlAbstract.ts`) for managing roving tabindex, element registration, and keyboard navigation.
  - Implemented W3C WAI-ARIA Roving Tabindex in `CarouselPaginationFocus` supporting directional navigation (`ArrowRight`, `ArrowLeft`, `ArrowUp`, `ArrowDown`, `Home`, `End`).
- **`Collage`, `CollageItem`, and `CollageBar` Component Constructors**:
  - Introduced `Collage` constructor (`src/constructors/Collage/`) supporting multiple layout variants (`grid`, `masonry-vertical`, `masonry-horizontal`, `woven`), dynamic container query column height calculations, selection tracking, and dynamic item scaling.
  - Introduced `CollageItem` constructor (`src/constructors/CollageItem/`) handling item aspect ratio, grid row/column spans, image fitting, selection states, and focus styling.
  - Introduced `CollageBar` constructor (`src/constructors/CollageBar/`) for floating or embedded action bars with counter badges and custom actions.
  - Added export entrypoints `./Collage`, `./CollageItem`, and `./CollageBar` in `package.json` and styles in `src/library/style.scss`.
- **`ModelValueInclude` Support**:
  - Added support for function values and primitives in `ModelValueInclude` for dynamic value evaluation and reactivity synchronization.

### Changed
- **`CarouselPagination` Interactivity**:
  - Unified all interactive capabilities (mouse click selection and keyboard arrow navigation) strictly under the `control` prop, removing the separate `clickable` prop.
  - Added `dots` pagination type support alongside `bullets`, `lines`, `fraction`, and `progressbar`.
- **`Collage` Architecture**:
  - Renamed `appearance` property to `variant` across constructors, types, and styles.
  - Introduced `__body` container element to encapsulate grid layouts and provide clean styling isolation.
- **Watcher Lifecycle Refactoring**:
  - Moved `watch()` calls outside `onMounted()` to constructor scope across 44 component constructors (`Arrow`, `Bars`, `Checkbox`, `Collage`, `CropArea`, `Field`, `Form`, `Image`, `InputCode`, `InputImage`, `InputPhone`, `List`, `Mask`, `Modal`, `MotionAxis`, `MotionFlip`, `MotionSticky`, `MotionTransform`, `Progress`, `ScrollSticky`, `Scrollbar`, `SelectableArea`, `Tabs`, `TabsNavigation`, `TextareaAutosize`, `Tooltip`, `Window`) ensuring proper Vue 3 effect scope tracking.
  - Extracted `update` method in `FieldElement` for element querying and reference synchronization.

### Removed
- **`CarouselPagination`**:
  - Removed `clickable` prop and default value from `CarouselPaginationPropsBasic`.

### Fixed
- **`Mask` Cross-Browser Autofill**:
  - Supported cross-browser autofill detection and model synchronization in `MaskEvent` for Safari and Firefox.
- **`CollageDesign` Model Synchronization**:
  - Fixed full dataset retrieval and selection updates using `fullData.value` in bidirectional model bindings.

## [0.114.1] - 2026-09-17

### Changed
- **Dependencies**:
  - Updated workspace package dependencies: `@dxtmisha/functional` (`>=1.15.16`), `@dxtmisha/functional-basic` (`>=1.11.0`), `@dxtmisha/media` (`>=0.7.4`), and `@dxtmisha/styles` (`>=1.0.13`).
- **AI Package Guidelines**:
  - Refined architectural guidelines in `ai-memory.md` regarding dependency injection in constructor classes, `properties.json` scoping for external control modifiers, and avoiding manual class mapping for design tokens.

### Fixed
- **Model Event Synchronization**:
  - Fixed event emission order across `Form`, `InputCode`, and `Window` components (`FormEvent`, `InputCode`, `WindowInclude`).
  - Guaranteed that reactive `model.emit(...)` is executed before emitting `change`, `input`, or `window` events, ensuring that parent `v-model` binding state is synchronized before event callbacks trigger.

## [0.114.0] - 2026-09-07

### Added
- **`Form` Component Constructor**:
  - Introduced `Form` constructor (`src/constructors/Form/`) managing form context, validation submission pipelines, child element registration, and serialization.
  - Implemented `FormContext` for dependency injection and lifecycle tracking of registered form elements.
  - Added composable `useForm` and export entrypoint `./Form` in `package.json`.
- **`FieldFormInclude`**:
  - Implemented `FieldFormInclude` mixin allowing field components (`C3Field`, `C3Input`, `C3Select`, `C3Checkbox`, `C3Radio`, etc.) to automatically register and synchronize their values and validation states with parent `Form` contexts.
  - Extended `FieldExpose` interface with form association methods and validation hooks.
- **AI Documentation**:
  - Added `vue-integration.md` in `ai-resources/` documenting Vue integration patterns, constructor classes, props, and render bindings.

### Changed
- **Dependencies**: Updated workspace package dependencies to explicit `>=` semver ranges.
- **Storybook**: Reorganized constructor story titles hierarchy to `1. UI`.

### Fixed
- **Arrow Geometry**: Fixed arrow geometry and coordinate calculation for non-square dimensions with unequal width and height.
- **Form Elements**: Fixed element registration and unregistration lifecycle within `FormContext`.
- **Slider**: Fixed event emission and value clamping behavior in `C3Slider`.
- **Button**: Corrected TypeScript types and variant declarations for `C3Button`.

## [0.113.0] - 2026-08-30

### Added
- **`ImageCrop` Component Constructor**:
  - Introduced `ImageCrop` constructor (`src/constructors/ImageCrop/`) for interactive image cropping, aspect ratio constraint handling, and coordinate calculation.
  - Decomposed into specialized helper classes: `ImageCropCoordinates`, `ImageCropElement`, `ImageCropEvent`, and `ImageCropImage`.
  - Added crop coordinate rounding, image load events (`onLoad`), and `resize` event bubbling from `CropArea`.
  - Added export entrypoint `./ImageCrop` in `package.json` and styles in `src/library/style.scss`.
- **`InputImage` Component Constructor**:
  - Introduced `InputImage` constructor (`src/constructors/InputImage/`) combining drag-and-drop file upload (`Dropzone`), image cropping (`ImageCrop`), action buttons (`Actions`), and previews.
  - Integrated automatic client-side image scaling via `resizeImage` from `@dxtmisha/functional-basic`.
  - Added `counterType` prop (`'files' | 'size' | 'filesAndSize'`), `aspectRatio`, `maxSize`, and `isSkeleton` loading states.
  - Added export entrypoint `./InputImage` in `package.json` and styles in `src/library/style.scss`.
- **Documentation**:
  - Migrated package Storybook MDX documentation into `src/storybook/` across English, Russian, and Vietnamese.

### Changed
- **`Dropzone` Refinement**:
  - Streamlined `Dropzone` event flow to emit standard `FieldBasicEmits` and native input change events.

## [0.111.3] - 2026-08-21

### Fixed
- **Mask Browser Autofill & Undefined Event Key**:
  - Fixed `TypeError: Cannot read properties of undefined (reading 'toLowerCase')` in `MaskEvent.isCut` when processing browser autofill or synthetic keyboard events with `event.key === undefined`.
  - Hardened `MaskEvent.isKey` check to verify that `event.key` is defined and non-empty before processing key events.
  - Added native browser autofill support in `MaskEvent.onInput` for `event.inputType === 'insertReplacementText'`, ensuring the entire autofilled value is correctly reset and formatted via `MaskData.reset`.
  - Added unit test coverage for undefined key events and `insertReplacementText` browser autofill handling in `MaskEvent.test.ts`.

## [0.111.2] - 2026-08-20

### Added
- **AI Documentation & Resources Export**:
  - Added `"./ai-resources/*"` export entry and included `"ai-resources/"` in the `"files"` distribution list in `package.json`.
  - Added `ai-resources/skeleton.md` architecture guide detailing non-destructive skeleton loading patterns and single-markup placeholders.
  - Added `llms.txt` configuration for LLM context indexing and documentation discovery.

### Changed
- **AI Infrastructure & Tooling**:
  - Cleaned up obsolete `ai-mcp-resources.json`, `ai-description.md`, and `prompts.json` files.
  - Updated `.gitignore` to ignore generated AI metadata and type files (`ai-types.md`, `ai-description.md`, `ai-mcp-resources.json`).

## [0.111.0] - 2026-08-20

### Added
- **CropArea Keyboard Navigation & W3C ARIA Accessibility**:
  - Implemented keyboard navigation in `CropAreaEvents` according to W3C ARIA standards:
    - Arrow keys (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`): move the entire crop area by step (`moveByStep`).
    - `Shift + Arrow keys`: resize primary edges (`right` and `bottom`) by step (`resizeByStep`).
    - `Ctrl/Meta + Arrow keys`: resize opposite edges (`left` and `top`) by step (`resizeByStep` with `isOpposite = true`).
    - `Alt + Arrow keys`: apply a 10x step multiplier for fast positioning and resizing.
  - Added `step` (default `1`) and `tabindex` props to `CropAreaPropsBasic` in `props.ts`.
  - Added `tabindex` getter and `onKeydown` listener to `CropAreaEvents`, exposed via `binds`.
  - Added `moveByStep`, `resizeByStep`, and protected `updateSingle` methods to `CropAreaCoordinates` for unified coordinate updates, boundary checks, and resize event emissions.
  - Integrated `AriaStaticInclude.disabled` into `CropArea` via `get aria()` and aggregated into root element `get binds()`.
  - Added unit test suites for keyboard navigation, resizing, opposite resizing, modifier keys, and ARIA attributes in `CropAreaCoordinates.test.ts`, `CropAreaEvents.test.ts`, and `CropArea.test.ts`.

### Changed
- **CropArea**:
  - Updated `CropAreaDesign.tsx` to bind `...this.item.binds` containing both ARIA accessibility attributes and event listeners to the root element.
  - Added `outline: none;` to `mixinCropArea` in `style.scss` to allow customized design-token focus rings.
  - Reordered class methods in `CropAreaCoordinates` and `CropAreaPosition` to strictly adhere to architectural method ordering standards (`get/set` -> `is/has` -> `update/reset` -> remaining methods).

## [0.110.1] - 2026-08-16

### Added
- **ClockDial Keyboard Navigation & Step Control**:
  - Introduced `ClockDialControl` (`src/constructors/ClockDial/ClockDialControl.ts`) to manage keyboard navigation, step increments (`increase`, `decrease`), edge bounds (`toEdge`), and closest mark selection.
  - Added unit test suite `ClockDialControl.test.ts`.
- **ClockDial Time Display & ARIA Support**:
  - Added `showTime` prop to `ClockDialPropsBasic` to support displaying formatted time text in the center of the clock face.
  - Added `text` getter to `ClockDialValue` using `GeoIntl` for localized time formatting and screen-reader accessibility.
  - Added `isTextVisible` and `isArrowSelectVisible` helper methods to `ClockDialValue`.

### Changed
- **ClockDial Component**:
  - Integrated keyboard navigation (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `Home`, `End`) into `ClockDialEvent` delegating to `ClockDialControl`.
  - Added container element ref and focus management upon click and drag interaction in `ClockDialEvent` and `ClockDialDesign.tsx`.
  - Updated `ClockDialDesign.tsx` with center time text rendering, focus styling, and keyboard event bindings.
  - Simplified event emission handling in `ClockDialEmit`.
- **Field Styling**:
  - Updated `src/constructors/Field/style.scss` to use `@include ui.paletteBorder` instead of `@include ui.borderColor`.

## [0.110.0] - 2026-08-16

### Added
- **ClockDial Component Constructor**:
  - Introduced `ClockDial` constructor (`src/constructors/ClockDial/`) for circular clock face selection and visual dial displays (hours, minutes, seconds).
  - Decomposed architecture into specialized helper classes:
    - `ClockDialValue`: Manages value bounds, step increments, 12/24-hour modes, angle snapping, and degree calculation.
    - `ClockDialList`: Computes mark data points, label positioning, and dynamic CSS rotation angles (`--sys-value-rotate`).
    - `ClockDialArrows`: Calculates clock hand rotations and lengths for hour, minute, second, and selection indicator hands.
    - `ClockDialSelect`: Coordinates pointer/touch selection, coordinate-based hit testing (`selectByCoordinates`), and DOM element registry.
    - `ClockDialEvent`: Handles pointer drag tracking, click events, and document window listener binding.
    - `ClockDialEmit`: Triggers reactive `input`, `inputLite`, `change`, and `changeLite` event emissions.
  - Added export entrypoint `./ClockDial` in `package.json`, `src/library/clockDial.ts`, and registered `@forward "../constructors/ClockDial/style"` in SCSS library entry.
  - Registered arrow subclasses (`arrowHour`, `arrowMinute`, `arrowSecond`, `arrowSelect`) in `properties.json` and `types.ts`.
  - Added unit test suites covering `ClockDialArrows`, `ClockDialEmit`, `ClockDialEvent`, `ClockDialList`, `ClockDialSelect`, and `ClockDialValue`.
- **InputCodeItem Property Inclusion**:
  - Added `hide` property to `InputCodeItemPropsInclude` in `basicTypes.ts` to support hiding characters/inputs.
- **AI Documentation & Types**:
  - Added `ai-resources/constructor.md` reference guide and updated `ai-description.md`, `ai-mcp-resources.json`, and `ai-resources/prompts.json`.
  - Generated modular AI type definitions under `ai-types-list/constructors/ClockDial/` and `ai-types-list/library/clockDial.d.ts`.

### Changed
- **ClockDial**:
  - Refactored `ClockDialDesign.tsx` using standard children variables, object class bindings, and `aspectRatio` mixin.
  - Migrated styling variables `_valuePadding` and `sys-value-rotate` to `sys.valuePadding` and `sys.valueRotate`.
  - Integrated `FieldStepProps` and converted class methods (`getValue`, `setValue`, `selectByCoordinates`) to arrow functions.
- **InputCodeItem**:
  - Renamed custom property `padding` to `paddingX` in `properties.json`.
- **ModelValueInclude**:
  - Converted `getValue` and `set` methods to arrow functions.

### Fixed
- **Event Typing**:
  - Updated `WindowEventClickType` and `WindowEvent.ts` to support `KeyboardEvent | MouseEvent | TouchEvent` union type.
  - Updated `DraggableWrapperEvents.ts` to pass unified `MouseEvent | TouchEvent` into `getMouseClient`.
- **InputCodeItem Autofill & Input**:
  - Fixed undefined key match crash during browser autofill in `InputCodeItemEvent.ts`.
  - Added multi-character input event handling to properly treat pasted or autofilled character sequences.

## [0.109.0] - 2026-08-14

### Added
- **Dropzone Constructor**:
  - Introduced `Dropzone` component logic constructor (`src/constructors/Dropzone/`) supporting drag-and-drop file upload, file selection, and custom drag states.
  - Added export entrypoint `./Dropzone` in `package.json` and registered `@forward "../constructors/Dropzone/style"` in SCSS entry.
  - Generated AI type definitions under `ai-types-list/constructors/Dropzone/` and `ai-types-list/library/dropzone.d.ts`.
- **Model Files Binding Types**: Added `ModelPropsFiles` (`modelFiles`, `onUpdate:files`, `onUpdate:modelFiles`) and `ModelEmitsFiles` (`update:files`, `update:modelFiles`) in `modelTypes.ts` for file `v-model` integration.
- **TextDropzone Property Inclusion**: Added `TextDropzonePropsInclude` (`textDropzone`) interface in `textTypes.ts` and default string fallback in `TextIncludeInstance` and `TextInclude`.

### Changed
- **AI Workspace Memory**: Added directives for automatic subclass generation via `properties.json` and script execution constraints to `ai-memory.md`.

## [0.108.0] - 2026-08-13

### Added
- **SliderField Event Architecture**: Introduced `SliderFieldEvent` class to encapsulate event listeners, focus states, and input synchronization logic for `SliderField`.

### Changed
- **SliderField & Slider**:
  - Refactored `SliderField` SCSS structure and selector nesting for design system compliance.
  - Integrated vertical orientation support (`vertical` prop) and refined value clamping across `Slider` and `SliderField`.
  - Connected component include interfaces (`IconPropsInclude`, `FieldLabelPropsInclude`, `FieldMessagePropsInclude`, `SliderPropsInclude`) into `SliderField` props.
- **Scripts**: Updated `types` script to `npm run library && npm run constructor && npm run build && dxt-types` and `prepublishOnly` to execute `dxt-types-save`.
- **AI Documentation & Types**: Added `.gitignore` rule for `ai-types.md` and generated modular `ai-types-list/` type declaration files.

## [0.100.0] - 2026-08-10

### Added
- **Slider Component Constructor**:
  - Migrated and refactored the `Slider` logic constructor component.
  - Decomposed architecture into specialized logic helper classes: `SliderElement` (DOM geometry calculations), `SliderMarks` & `SliderMarksData` (tick marks generation and step snapping), `SliderThumb` (min/max handle positioning), `SliderValue` (value range processing and step clamping), and `SliderEvent` & `SliderDrag` (drag tracking, pointer events, and keyboard step adjustment).
  - Added vertical orientation support (`vertical` prop) with dedicated CSS layout positioning.
  - Added support for string and number values via `SliderValueProp` (`NumberOrString | [NumberOrString, NumberOrString]`).
  - Added `markSize` token support and disabled state styling for slider track, rail, and thumbs.
  - Added accessible dual-handle focus event handlers (`onFocusMin`, `onFocusMax`, `eventsMin`, `eventsMax`).
- **SliderField Component Constructor**:
  - Introduced `SliderField` constructor integrating slider controls with form field inputs and labels.
  - Extracted min/max calculation into `SliderFieldValue` class and label formatting into `SliderFieldLabel` class.
  - Added `showInput`, `showValueInLabel`, `labelMin`, `labelMax`, `labelLeading`, and `labelTrailing` props, and exported `FieldSliderProps`.
- **TableFlex & Flex Table Sub-Components**:
  - Introduced `TableFlex` component constructor for flexible CSS flexbox table layouts.
  - Added `TableFlexItem`, `TableFlexHeaderItem`, and `TableFlexRecord` sub-components for flex table header cells, data cells, and row records.
- **Table Component Overhaul**:
  - Integrated `SearchInclude` (client-side list search via `useSearchRef`), `PaginationInclude` (pagination controls), and `SortInclude` (3-state column sorting: `asc` -> `desc` -> reset `undefined`).
  - Added `bleed` prop and `marginBleedX` layout properties.
  - Added multi-row table header support, header cell merging (`colspan`, `rowspan`), tooltips, and sticky header positioning (`headerTop`, `scrollBottomSticky`).
  - Added lazy loading (`TableRecordLazy`) with `ClientOnlyInclude` integration for SSR optimization and deferred viewport rendering in `TableRecord`.
- **Sticky Positioning Utility (`StickyInclude`)**:
  - Implemented `StickyInclude` class to manage sticky positioning of elements relative to visible viewport boundaries, supporting multi-container scroll tracking and dynamic activation.
- **SkeletonItem**:
  - Ported `SkeletonItem` constructor supporting `textVariant` property and skeleton loading wrappers.
- **Placeholder**:
  - Ported `Placeholder` constructor with `AriaStaticInclude` for dynamic ARIA label references.
- **Unit Tests**:
  - Added unit test suites for `Slider`, `SliderEvent`, `SliderFieldValue`, `SliderFieldLabel`, `StickyInclude`, `SortInclude`, `SearchInclude`, `PaginationInclude`, `TextareaAutosize`, `Tooltip`, and `Window`.

### Changed
- **Skeleton**:
  - Applied scrollbar hiding (`ui.scrollbarHide`) to active skeleton components to visually hide scrollbars during loading states while maintaining scrollability.
- **AI Infrastructure**:
  - Updated AI prompt references to `ai-resources` and configured `ai-mcp-resources.json` in `package.json`.

## [0.84.3] - 2026-07-16

### Changed
- **Dialog**:
  - Added styling overrides to remove top/bottom padding for consecutive window body slots (`[data-window-body]:not(:first-child)` and `not(:last-child)`) inside the dialog information section.

## [0.89.0] - 2026-07-16

### Added
- **TableItem & TableHeaderItem**: Introduced the new `TableItem` and `TableHeaderItem` constructors and properties definitions.
- **TableRecord**: Introduced the new `TableRecord` constructor component for rendering structured table rows and cells.
- **ScrollSticky**: Introduced the generic `ScrollSticky` component constructor supporting horizontal and vertical sticky scroll synchronization, scrollbar width tracking, and custom slot rendering.
- **ProgressBar**: Ported the `ProgressBar` constructor logic, property configurations, standard getters, and computed item mappings.
- **Placeholder**: Ported the `Placeholder` constructor and styling, integrating `AriaStaticInclude` for dynamic ARIA label references.

### Changed
- **TableHeaderItem**: Refactored `TableHeaderItem` to directly inherit its properties and types from `TableItem`.
- **Table**:
  - Integrated `ScrollStickyInclude` for horizontal sticky scrolling, replacing the previous custom sticky scrollbar implementation.
  - Refactored `headerData` from a computed property to a getter.
  - Extracted `renderList` and `renderBody` methods in `TableDesign`.
  - Refactored `initRender` in `TableDesign` into separate helper methods (`renderScrollSticky`, `renderMain`, `renderTable`).
  - Supported sticky columns/headers and resolved property overrides in `TableItemInclude` and `TableRecordInclude`.
  - Handled hidden cells (using `*none`) via CSS hiding (`none` class) instead of exclusion to preserve grid alignment.
- **ProgressBar**:
  - Extracted selection logic into the `getItemClassName()` method.
  - Added skeleton loading support (`isSkeleton` mode) and applied skeleton styles to labels and tracks.
  - Enhanced accessibility by moving ARIA bounds (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`) and labels from the main container to individual data segments, and hid spacer segments with `aria-hidden="true"`.
- **SegmentControl / TabItem**:
  - Fixed layout coordinates logic in styling definitions.
  - Corrected subcomponent class naming in `TabsNavigationIndicator`.
- **Modal**:
  - Added styling overrides to remove top/bottom padding for consecutive window body slots inside the modal (`[data-window-body]:not(:first-child)` and `not(:last-child)`).

## [0.88.0] - 2026-07-06

### Added
- **SegmentControlItem**:
  - Introduced the `SegmentControlItem` constructor component, properties definition (`SegmentControlItemPropsBasic`), events mapping, slots binding, and bilingual JSDoc annotations.
  - Configured `SegmentControlItem` to directly inherit its properties configuration (`SegmentControlItemPropsBasic`), logic class (`SegmentControlItem`), types, and rendering design (`SegmentControlItemDesign`) from `TabItem`.
  - Created properties definition using linked tokens `"link|tabItem": "{d.tabItem}"` in `properties.json`.
  - Refactored `style.scss` to use `@use "../TabItem/style" as tabItem` and `@include tabItem.mixinTabItem`.

### Changed
- **TabsNavigation**:
  - Refactored `TabsNavigationFocus.ts` to accept `HorizontalScrollInclude` directly, replacing raw ref element usage.
- **HorizontalScroll**:
  - Exposed the `getElement` method in `HorizontalScrollExpose` and `HorizontalScroll.ts` returning the underlying HTML element.

## [0.83.0] - 2026-07-02

### Added
- **FormattedNumber**:
  - Introduced the `FormattedNumber` constructor component, properties definition (`FormattedNumberPropsBasic`), slots, and layout renderer (`FormattedNumberDesign`).
  - Merged logic from `Currency` and `Number` constructors into this unified formatting utility.
  - Implemented unit of measurement formatting using `GeoIntl.unit(value, unit)` via the `unit` property.
  - Implemented localized language selection via the `language` property.
  - Implemented formatting bypass via the `format` property (returning raw string if false).
  - Designed clean class property accessor `get item(): string` to return the formatted text.
  - Provided comprehensive bilingual (EN/RU) JSDoc/TSDoc API annotations.

## [0.82.0] - 2026-07-02

### Changed
- **Bullet**:
  - Added the `getHtml()` helper method to process raw HTML lists by injecting styling classes.
  - Refactored `initRender` in `BulletDesign` to render via `innerHTML` when the `html` prop is provided.
  - Added the `item` subclass inside `BulletClasses` system labels.
  - Added `@include ui.flexStretchY;` mixin alignment to `mixinBullet` styling.

## [0.79.0] - 2026-06-29

### Added
- **BreadcrumbItem**: Introduced the `BreadcrumbItem` constructor component, properties definition (`BreadcrumbItemPropsBasic`), events mapping, slots binding, and bilingual JSDoc annotations.
- **Breadcrumbs**: Introduced the `Breadcrumbs` constructor component, properties definition (`BreadcrumbsPropsBasic`), events, and slots. Added skeleton loading support and integrated text translations.
- **Bullet / BulletItem**: Introduced the new `Bullet` and `BulletItem` constructor components for rendering structured bullet lists. Decomposed list inclusion into `BulletItemInclude` and `BulletItemPropsInclude` classes/types.
- **MotionSticky**: Refactored calculations and scroll events, standardized orchestrator overrides, and added bilingual JSDoc comments.
- **Scripts / Tooling**: Added ServerStorage error status configuration inside `AiDoc` constructor.

## [0.77.0] - 2026-06-28

### Added
- **Avatar**:
  - Integrated `EnabledInclude` and `EventClickInclude` controllers to support interactive states (clicks, keyboard focus, and event emitters).
  - Added the `reduction` property (boolean) to `AvatarPropsBasic` to dynamically shorten user names to initials (e.g., "John Doe" to "JD") with bilingual initials extraction logic.
  - Added the `tabindex` property and custom bindings inside `get binds()`, updating the root tag to dynamically resolve to `'a'` (when link props like `href` or `to` are active) or `'div'`.
  - Integrated ARIA attributes via `AriaStaticInclude` dynamically mapping role as `button` (when active/enabled) or `img`.

## [0.76.0] - 2026-06-27

### Added
- **Alert**: Introduced the `Alert` constructor component to manage notification messages, banners, and feedback alerts:
  - Supports structural configuration including title/label (`LabelInclude`), descriptions (`DescriptionInclude`), customized trailing icons (`IconTrailingInclude`), and external links (`AlertLinkInclude`).
  - Added localized text interpolation for alert content (`TextInclude`) and close button states.
  - Decomposed behaviors into specialized sub-manager classes: `AlertHide` (toggling visible, destroyed, and CSS transition class state) and `AlertEvent` (onClose trigger, transition completion detection, and close event emitter).
  - Outlined default properties (`role="alert"`, `itemCenter=true`), dynamic theme/palette bindings, and CSS/SCSS layout/styling definitions (`style.scss`, `properties.json`).
- **AlertLink**: Introduced the `AlertLink` constructor component for hyperlinking actions within notification flows:
  - Supports divider styling rules, flex layout, action events, and custom slot rendering.
  - Implemented bilingual JSDoc/TSDoc API annotations.

### Changed
- **MenuCountry / MenuLanguage**: Renamed `countryList` property to `list` (and updated flag listing queries to reference `this.refs.list`).

## [0.74.1] - 2026-06-25

### Changed
- **InputSocial**: Refactored the `data` getter property to a reactive `computed` reference (`data`), updating subsequent property getters (`label`, `prefix`, `suffix`, `bindsMask`, and `icon`) to safely access its value via `.value`.
- **Package Scripts**: Simplified the `constructor` run script from `dxt-constructor InputSocial` to `dxt-constructor`.

## [0.74.0] - 2026-06-25

### Added
- **InputSocial**: Introduced the `InputSocial` constructor component to manage user social media links and username formats with predefined input masks. Key capabilities include:
  - Component structure, layouts, dynamic styles, and custom property configurations.
  - Integration of 35 social media platforms (e.g. GitHub, Discord, Telegram, LinkedIn, Facebook, Zalo, WeChat, X/Twitter, etc.) with corresponding profile prefixes and validation rules.
  - Standardized property definitions (`props.ts`), events mapping, and slots binding.
  - Bilingual JSDoc/TSDoc API annotations.

## [0.73.0] - 2026-06-24

### Added
- **MenuLanguage**: Introduced the `MenuLanguage` constructor component for building select components dedicated to system language selection, coordinating languages list rendering, country flag resolution, and locale updates.

## [0.72.0] - 2026-06-18

### Added
- **SelectableArea**: Introduced the core component constructor (`SelectableArea`) to manage drag-to-select and click selection behaviors. Key capabilities include:
  - Overlay square bounding box coordinates calculation during drag gestures.
  - Spatial selection calculation (intersection of elements with the selection square).
  - Support for Shift-based selection ranges and standard platform-specific modifier key toggles (Ctrl, Cmd).
  - Decomposition of behaviors into sub-manager classes: `SelectableAreaClassesData` (DOM classes & IDs), `SelectableAreaEvents` (mouse/touch event handlers), `SelectableAreaItem` (item state management), `SelectableAreaSquare` (selection overlay metrics), and `SelectableAreaEmit` (events triggers).
  - Standardized properties (`tag`, `disabled`, `active`, `selected`) and action slots (`reset`, `setSelected`).
  - Fully structured BEM layout templates and SCSS rules.

## [0.71.0] - 2026-06-17

### Added
- **DraggableWrapper**: Introduced a new component constructor (`DraggableWrapper`) to manage draggable list/grid reordering logic. Key capabilities include:
  - Coordinate-based dragging and reordering calculations.
  - Decomposition of dragging logic into specialized helper classes: `DraggableWrapperClassesData` (CSS classes/IDs), `DraggableWrapperClient` (dragging coordinates), `DraggableWrapperDelay` (drag timer), `DraggableWrapperEmit` (event triggers), `DraggableWrapperEvents` (window event listeners), `DraggableWrapperItem` (elements model), `DraggableWrapperItemActive` (active dragging elements), `DraggableWrapperItemFocus` (focus management), `DraggableWrapperItemGo` (drop destination spot), `DraggableWrapperItemSelection` (selection tracking), `DraggableWrapperPosition` (position updates), `DraggableWrapperSelection` (multi-item stack selection), and `DraggableWrapperSquare` (layout spacer placeholder).
  - Support for multi-item (stack) selection and drag-and-drop.
  - Drop event parameters (`DraggableWrapperEventParameters`) mapping active elements, drop targets, and selection details.
  - Helper method `toNewPosition` to compute the newly reordered array of items after dropping.
  - Bilingual (EN/RU) JSDoc/TSDoc API annotations.

### Changed / Improved
- **DraggableWrapper**: Reorganized and decomposed drag-and-drop algorithms to improve performance and code readability.
- **DraggableWrapper**: Added a `stop()` method to `DraggableWrapperSelection` to reset CSS properties and state classes (`--selection`, `--selectionMore`) of all items in the stack upon drag completion.
- **DraggableWrapper**: Configured window-level touch event listeners to be non-passive (`{ passive: false }`) to reliably allow preventing default browser touch action scrolling during drag operations.
- **DraggableWrapper**: Optimized CSS/SCSS transitions, active/selection styles, set `z-index: -1` and `border-radius: inherit` on base pseudo-elements, and renamed selection class selectors (`--selection` and `--selectionMore`).

## [0.70.0] - 2026-06-08

### Added
- **Pagination**: Introduced a new `Pagination` component constructor supporting:
  - Navigation controls: First, last, previous (back), and next page button rendering.
  - Page links rendering with configurable visible page count (`visible` prop), ends count (`ends` prop), and custom ellipsis text separator (`ellipsis` prop).
  - Dynamic page range layout info display (`showInfo` prop) and customizable items-per-page select dropdown (`menuRows` and `showRowsPerPageLabel` props).
  - "Show more" (`showMore`) button for loading next page records accumulatively, and "Show more previous" (`showMorePrev`) button for prepending previous page records.
  - Slot support for `leading`, `info`, and `trailing` customizable content.
  - Full model bindings for active page (`value`) and items-per-page (`rows` / `modelRows`).
  - Accessibility: Dynamic ARIA attributes via `AriaStaticInclude`, including `role="navigation"` for the container and custom `aria-label` tags for all action buttons.
  - Telemetry: Integrated `AreaInclude` layout/scoped telemetry properties (`area` prop).
  - Translations: Added localized navigation strings and active page formatting under the new translation key `page` (`TextPagePropsInclude`).
- **FocusDirectionInclude**: Added a new coordinate-based layout utility to calculate spatial distances and navigate focus between candidate sibling nodes using arrow keys.

### Changed / Improved
- **FocusDirectionInclude**: Refactored keyboard traversal logic, decomposing helper utilities for coordinates difference (`getCoordinatesDifference`), distance (`getDistance`), and container active class resets (`clearAllActiveClasses`). Enhanced bilingual (EN/RU) JSDoc.
- **TextInclude / SSR**: Extracted the global text registry into a dedicated `TextIncludeInstance` class managed via `ServerStorage` (key `__ui:text-include-instance__`), ensuring isolated translation states across requests and preventing SSR cross-request contamination.
- **Properties / Adaptivity**: Standardized adaptive prop types (`adaptive`, `adaptiveMore`) in the Pagination schema from `boolean` to the explicit literal string `'lineAlways'`.

## [0.68.0] - 2026-06-05


### Added
- **InputPhone**: Introduced `countryDefault` property to specify the default country code during initialization.

### Changed / Improved
- **InputPhone**: Refactored `InputPhoneData` to initialize country watching inside the `onMounted` lifecycle hook, preventing early synchronization side-effects.
- **InputPhone**: Optimized `InputPhoneDesign` to render a standard `<input>` element instead of the interactive mask component when the field is in `disabled` or `readonly` state.
- **InputPhone**: Forced `inputMode="tel"` in input attributes within the mask renderer.
- **InputPhoneDialCode**: Hid the dropdown indicator arrow when the component is `disabled`.
- **Actions**: Updated the component constructor to pass `disabled` status down to the nested `icon` component instantiations.
- **Image**: Added support for `.flag-compressed` modifier class in stylesheet rule definitions.

## [0.67.3] - 2026-06-02

### Added
- **InputPhoneDialCode**: Introduced `InputPhoneDialCode` component constructor for selecting and rendering country telephone dial codes.
- **InputPhoneDialCode**: Created `InputPhoneDialCodeDesign` to handle layout, bindings, and dropdown menu of dial codes.
- **ModelValueInclude**: Supported computed default values for selected country dial codes.

## [0.67.2] - 2026-05-26

### Added
- **ComponentIncludeAbstract**: Added `is` getter to define baseline visibility for components.

### Changed / Improved
- **ComponentIncludeAbstract**: Refactored component render/init-render methods to check `this.is` for `isShow` condition by default.
- **Visibility Setup**: Simplified subclasses inside `ActionsInclude`, `BarsInclude`, and `ImageInclude` by overriding the `is` getter and removing redundant custom render methods.

## [0.67.1] - 2026-05-25

### Changed / Improved
- **MenuButton**: Cleaned up component architecture by removing duplicate search/filter input handling, including `iconSearch` and `inputSearchAttrs` props, fully delegating search logic to the parent `Menu` component.
- **MenuChip**: Removed duplicate search/filter input implementation to offload option filtering and input rendering entirely to the `Menu` layer.
- **Select**: Simplified filtering design by deleting the custom `SelectFilter` class and delegating list searching/filtering to `Menu`. Kept `SelectInput` and `onInputValue` to support native-like text input interaction.
- **SelectAbstract**: Streamlined selection setup by passing `showSearch` property directly to `MenuInclude` configuration, and removed outdated callbacks such as `onWindow` and search event triggers.
- **Formatting and Typing**: Cleaned up minor layout spacing issues and standardized type intersections for `InputPhoneDialCode`, `List`, `ListItem`, `Menu`, `MotionAxis`, and `Tooltip`.

## [0.67.0] - 2026-05-24

### Added
- **MenuButton**: Introduced the `MenuButton` constructor component for creating action buttons that trigger standard interactive dropdown overlay menus.
- **Select**: Introduced the base `SelectAbstract` class to encapsulate shared selection, focus, and state logic between `Select` and `Menu` components.
- **Window**: Created the `WindowOpen` class helper to coordinate entry transitions and open-end triggers.

### Changed / Improved
- **List**: Refactored list focus, navigation, search, and interaction models (`List.ts`, `ListFocus.ts`, `ListGo.ts`, `ListSearch.ts`, and `ListControl.ts`) to improve keyboard-guided list traversing.
- **Select**: Re-engineered the core `Select` class to subclass `SelectAbstract`, simplifying the code structure and improving state management.
- **TabIndexInclude**: Replaced the redundant internal `isTab` handler with the new global `isTab` utility from `@dxtmisha/functional-basic`, and wrapped focus resets in `requestAnimationFrame` inside `reset()` for better browser compatibility.
- **Window**: Refactored visibility and inert triggers inside `WindowHidden` and event handler registrations inside `WindowEvent` to leverage the lifecycle mounting changes.
- **ButtonInclude**: Refactored keydown tracking and event handling to provide safer execution paths.
- **Cleanups**: Removed leftover debug logs inside `TabIndexInclude`, `ListFocus`, and `WindowEvent`.

## [0.65.3] - 2026-05-23

### Added
- **ListItem**: Added `selectionStyle` prop (`checkbox`, `radio`, `checkmark`, `none`) to allow built-in selection controls.
- **ListItem**: Added `checkboxAttrs` and `radioAttrs` props for passing custom properties to the selection components.
- **ListItem**: Added `iconCheckbox` prop to allow specifying a custom checkmark icon.
- **ListItem**: Added BEM subclass `#control` to support rendering built-in selection controls.
- **ListItem**: Added `controlPosition` prop (`start` or `end`) to customize the alignment and order of the control part in the list item.
- **List / Menu**: Forwarded the new `selectionStyle` prop to list items.
- **Select**: Added `selectionStyle` prop (supporting `'auto'` or specific selection styles), dynamically resolving to `'checkbox'` for multi-select, and `'radio'` for single-select.

### Changed / Improved
- **ListItem**: Refactored `ListItemComponents` typing to make `checkbox` and `radio` elements optional to maintain compatibility.
- **ListItem**: Removed `selected` from `ListItemPropsToken` to allow the value to be resolved correctly.
- **Field**: Expanded `FieldSelectProps` types with `selectionStyle` property definition.

## [0.65.2] - 2026-05-22

### Added
- **MenuCountry**: Introduced the `MenuCountry` constructor component for standardized country selection menus.
- **Teleport**: Extended `TeleportInclude` with `isTeleportElement` to query and verify teleport target nodes reactively in the DOM.

### Changed / Improved
- **Window**: Introduced `WindowEventClickType` to consolidate `MouseEvent`, `TouchEvent`, and `KeyboardEvent` into a single, standardized type signature.
- **Window**: Standardized control element event properties from lowercase/kebab-case (`onclick`, `oncontextmenu`) to standard camelCase (`onClick`, `onContextmenu`) inside `WindowControlItem` type definitions and instantiations.
- **Window**: Refactored `WindowEvent` handler signatures and safely checked target elements before updating window verification.
- **Window**: Refactored `WindowHidden` to skip/ignore teleport target elements during inert and attribute visibility iterations, preventing unintended focus-trapping or styling restrictions.
- **Window**: Removed debug log inside `WindowStatic.isStatic()`.

## [0.65.1] - 2026-05-22

### Added
- **Window**: Added `iconPaddingX` and `iconPaddingY` variables to Window custom properties under `properties.json`.

### Changed / Improved
- **Tooltip**: Deferred the registration of `scroll-sync` event listeners and the `open` status watcher until `onMounted` within `TooltipOpen` to improve SSR hydration stability.
- **Tooltip**: Standardized control event listener properties in type definitions and bindings from lowercase/kebab-case (`onclick`, `onmouseover`, `onmouseout`) to camelCase (`onClick`, `onMouseover`, `onMouseout`).
- **Window**: Introduced a new `openEnd` reactive boolean ref in `WindowOpen` to track the actual completion of opening transitions.
- **Window**: Refactored `WindowHidden` visibility and inert watchers to observe `openEnd` instead of `open.item` to avoid screen flashing or pre-mature focus-trapping.
- **Window**: Adjusted transition properties for opening states in SCSS to utilize standard fade exit duration.
- **MotionTransform**: Renamed the internal component background class/element from `&__background` to `&__scrim` in SCSS to align with naming conventions.

## [0.65.0] - 2026-05-22

### Changed / Improved
- **ModelInclude**: Fixed `syncValue` reactivity watching by removing the `immediate` trigger option from the watcher to prevent unintended early state emissions during setup.
- **ModelValueInclude**: Refactored the internal state synchronization flow. Replaced the immediate array watcher on `inputValue` with initial assignment and a direct reactive watch. Added a dedicated `update` helper method and enhanced bilingual JSDoc annotations (EN/RU).
- **MotionAxis**: Added bilingual JSDoc comments detailing the `isInDom` and `isInDomSlide` utility functions.
- **Window**: Adjusted `adaptive` body property definitions in `properties.json`, increasing the subtraction modifier for `max-height` in adaptive mode from `({??padding} * 2)` to `({??padding} * 6)` to optimize layout display and avoid screen clipping.

## [0.64.0] - 2026-05-20

### Added
- **TextLabel**: Introduced the `TextLabel` constructor component, standardizing inline textual label presentation with dynamic tag forwarding (`tag` prop, defaulting to `'span'`) and full `LabelInclude` integration.
- **TextDescription**: Introduced the `TextDescription` constructor component, standardizing auxiliary description blocks with dynamic tag forwarding (`tag` prop, defaulting to `'span'`) and full `DescriptionInclude` integration.

### Changed / Improved
- **DescriptionInclude**: Refactored the core class to support dynamic HTML wrapper tags (via constructor tag delegation) and extra attributes binding.

## [0.59.3] - 2026-05-14

### Added
- **Tabs**: Enhanced `Tabs` and `TabsNavigation` components with intelligent initial selection logic, utilizing the new `getFirst` utility to resolve the active tab from lists or objects when no explicit selection is provided.
- **Demos**: Introduced new interactive demo pages for `Badge`, `Actions`, `MotionTransform`, and `Tabs` components to the demo application.

### Changed / Improved
- **Tabs Navigation**: Standardized element identifier generation in `TabsNavigationIds` using a stable, unique prefix for more reliable DOM interactions.
- **Tab Item**: Improved accessibility by dynamically linking tab elements to their labels via the `aria-labelledby` attribute.
- **Motion Components**: Refactored `MotionTransform` and `MotionAxis` constructors to defer DOM-specific event registrations until the component is mounted, significantly improving SSR compatibility.
- **Tabs Rendering**: Refactored `TabsDesign` to ensure consistent rendering of navigation and animation layers, regardless of the initial ID state.
- **Keyboard Navigation**: Fixed an issue in `TabsNavigation` keyboard handling where focus selection was incorrectly mapped; it now correctly uses the item index for selection updates.
- **Core Classes**: Optimized `DescriptionInclude`, `LabelInclude`, `PrefixInclude`, and `SuffixInclude` by implementing stable internal identifier management.
- **Maintenance**: Performed cleanup of debug logs and refined internal property resolution logic across several core classes.

## [0.59.1] - 2026-05-13

### Changed
- **Properties**: Implemented stricter typing for component properties by removing generic `string` from union types in all `props.ts` files across the package. This ensures better IDE support and type safety for property literal values (e.g., `palette`, `size`, `textAlign`).
- **Scripts**: Updated internal code generation scripts to support the new strict typing standard for property definitions.

## [0.59.0] - 2026-05-13

### Added
- **Radio**: Introduced the `Radio` constructor component, providing standardized logic for single-choice selection.
- **Checkbox**: Added `CheckboxSelected` class to centralize and share selection management logic between `Checkbox` and `Radio` components.
- **Documentation**: Added comprehensive bilingual (EN/RU) MDX documentation for the `Radio` component.
- **Demos**: Implemented interactive demo pages for the `Radio` component in the demo application.

### Changed
- **Checkbox**: Refactored internal selection management to utilize the new `CheckboxSelected` helper class for improved maintainability.
- **Header / Input**: Updated design implementations to align with internal property and selection logic changes.

## [0.57.6] - 2026-05-11

### Changed / Improved
- **Core Architecture**: Refactored internal `Field` classes (`FieldArrowInclude`, `FieldInputModeInclude`, `FieldPatternInclude`, `FieldTypeInclude`, `FieldValidationInclude`) from Vue `computed` properties to standard TypeScript getters to improve performance and simplify property access.
- **Mask**: Introduced a centralized `binds` computed property in the `Mask` class to manage input attributes and event listeners, streamlining the rendering logic in `MaskDesign.tsx`.
- **SSR Optimization**: Integrated `ClientOnlyInclude` into `FieldValidationInclude` to ensure native validation checks only run on the client side, enhancing hydration stability.
- **Input/Field**: Updated `FieldInclude` and `FieldAttributesInclude` to support the new getter-based property access, ensuring consistent behavior across the library.

## [0.57.5] - 2026-05-11

### Added
- **Header**: Expanded `HeaderComponents` types to include `IconComponentInclude`, enabling native icon support within header components.
- **Checkbox**: Implemented a hidden input strategy to support custom values for the unchecked state.
- **Testing**: Added interactive demo pages for `Mask` and other core components to facilitate better manual and automated testing.

### Changed / Improved
- **Mask**: Refactored `MaskEmit` logic to explicitly map native `input` and `change` events to `inputLite` and `changeLite` emitters, ensuring more reliable event propagation.
- **Checkbox**: Major redesign of `CheckboxDesign.tsx` using granular rendering methods and improved accessibility standards via `AriaStaticInclude`.
- **AI Integration**: Updated documentation and internal types to support the new automated recursive AI prompt generation system.
- **Figma Synchronization**: Synchronized package configurations and documentation with Figma-related packages (v0.1.0 release).
- **Core Refactoring**: Performed a general overhaul of core components for better design token integration and SSR stability.
- **Maintenance**: Standardized `prepublishOnly` scripts and simplified script naming conventions across the package.

## [0.57.0] - 2026-05-02

### Added
- **ClientOnly**: Introduced a new constructor for components that should only render on the client side, improving hydration consistency.
- **PageArea**: Added a new constructor for managing standardized page area layouts.
- **Functions**: Added `getClassTagAStatic` utility for generating CSS classes for static links.
- **Documentation**: Added comprehensive bilingual (EN/RU) MDX documentation and structured descriptions for `ClientOnly` and `PageArea`.

### Changed / Improved
- **Progress**: Refactored the component to utilize `ClientOnlyInclude` and optimized lifecycle management (using `onMounted`) for better SSR stability.
- **Actions**: Integrated with `AreaInclude` to support the new area-based layout system.
- **SnackbarItem**: Integrated with `AreaInclude` and refined internal logic for improved consistency.
- **JSDoc**: Added detailed bilingual documentation for the `setAreaValue` function.
- **Properties**: Updated `wikiTechnical.ts` with technical specifications and Storybook controls for the latest component updates.

## [0.53.1] - 2026-05-01

### Added
- **Container**: Introduced a new `Container` component to unify layout architecture and standardize container token generation.
- **Area**: Added `Area` constructor component for flexible area-based layouts.
- **Header**: Added `Header` constructor component for building standardized application headers.
- **Classes**: Implemented `AreaInclude` class for handling area state and related logic.
- **Functions**: Added `getAreaValue` and `setAreaValue` utility functions for area state management.

### Changed / Improved
- **Layout Components**: Refactored core layout components (`Block`, `Group`, `Page`, `Section`) to improve visual consistency and ensure better design token integration.
- **Image**: Major improvements to the `Image` component, including better SSR support and updates to the `ImagePdf` component.
