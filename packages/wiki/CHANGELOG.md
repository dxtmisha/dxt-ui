# Changelog

All notable changes to this project will be documented in this file.

## [1.10.0] - 2027-01-02

### Added
- Descriptions, MDX documentation and stories for `ArticleCard`, `ArticleContent`, `ArticleMeta`, `FeatureCard`, `Figure`, `Hero`, `Plate`, `PricingCard`, `Quote`, `Share`, `TableOfContents`, `Ticker`.

### Changed
- Updated existing component descriptions and stories.

## [1.9.0] - 2027-01-01

### Added
- Descriptions, MDX documentation and stories for `ChatDivider`, `ChatList`, `ChatListItem`, `ChatReactions`, `Comment`, `CommentList`, `Footer`, `NotificationItem`, `NotificationList`, `PageMain`, `SocialItem`, `SocialList`.

### Changed
- Updated `Window` descriptions and example images.

## [1.8.0] - 2027-01-01

### Added
- Descriptions, MDX documentation and stories for the components added in `@dxtmisha/constructor` 2.6.0.

### Changed
- Updated existing component descriptions and stories.
- **Dependencies**: Updated `@dxtmisha/functional-basic` (`>=2.7.0`) and `@dxtmisha/styles` (`>=1.3.0`).

## [1.7.0] - 2026-12-19

### Added
- **`Surface` Wiki & MDX Documentation**: Added wiki descriptions and MDX documentation for `Surface`.

### Changed
- **Component Descriptions & Stories**: Updated `WikiStorybook*` helpers and synchronized descriptions, props, and MDX documentation across audited components.
- **Dependencies**: Updated `@dxtmisha/functional-basic` (`>=2.6.0`) and `@dxtmisha/styles` (`>=1.2.0`).

## [1.6.1] - 2026-12-08

### Changed
- **Component Descriptions & MDX Synchronization**: Updated wiki descriptions and bilingual (`en`, `ru`) MDX documentation for `DraggableWrapper`, `Dummy`, `FieldCounter`, `FormattedNumber`, `FormattedUnit`, `Headroom`, `HorizontalScroll`, and `Image`.
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.1`) and `@dxtmisha/functional-basic` (`>=2.5.0`).

## [1.6.0] - 2026-12-07

### Added
- **`CarouselPaginationItem` Wiki & MDX Documentation**: Added `wikiDescriptionsCarouselPaginationItem.ts`, `wikiCarouselPaginationItem.ts`, and bilingual (`en`, `ru`) MDX documentation (`src/media/mdx/CarouselPaginationItem/`), and registered them in `wikiDescriptions.ts`, `wiki.ts`, and `wikiMdx.ts`.

### Changed
- **Component Descriptions, Props & MDX Synchronization**: Updated wiki descriptions, property descriptors, and bilingual MDX pages across `CarouselPagination`, `ClientOnly`, `ClockPeriod`, `ComponentOutlet`, `Container`, `CropArea`, `TabsNavigation`, and audited prop modules (`src/media/props/`).
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.7.0`) and `@dxtmisha/functional-basic` (`>=2.4.0`).

## [1.5.0] - 2026-12-03

### Added
- **Bilingual MDX Documentation**: Added English and Russian MDX documentation pages for `DraggableWrapper` (`event.drop`, `event.position`, `expose`), `HorizontalScroll` (`expose.getElement`), `InputFileItem` (`event.crop`, `slots`), `Menu` (`getMenuElement`), and shared `expose` (`expose.isChanged`, `expose.setValue`).

### Changed
- **Component Descriptions & MDX Synchronization**: Updated component wiki descriptions (`wikiDescriptions*.ts` across 33 components from `ActionSheet` through `Textarea`) and refreshed `InputFileItem` (`expose`) and `InputPhone` (`countryReadonly`, `inputPhone`) MDX pages to stay in sync with `@dxtmisha/constructor` and `@dxtmisha/d1`.
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.6.0`) and `@dxtmisha/functional-basic` (`>=2.3.0`).

## [1.4.0] - 2026-12-01

### Added
- **`StorybookComponentsDescriptionItem`**: Added optional `ai.components?: string[]` field (`src/types/storybookTypes.ts`) to declare dependent design components required by AI wiki render templates.

### Fixed
- **Scoped Prop Demo Options**: Moved list-specific `demoOptions` (`selected: 'task-management'`) out of global `labelSeparator` (`wikiInformation.ts`) and `selectionStyle` (`wikiStyle.ts`) descriptors into component-scoped overrides (`wikiList`, `wikiListItem`, `wikiMenu`, `wikiMenuButton`, `wikiMenuChip`, `wikiNavigationItem`, `wikiNavigationList`, `wikiNavigationRailItem`, `wikiSelect`, and `wikiSliderField`) to prevent Vue prop validation warnings on unrelated components.
- **AI Wiki Render Demos**: Configured `ai.components: ['Skeleton']` with `<DesignSkeleton>` and `<DesignComponent>` in `wikiDescriptionsSkeletonItem.ts`, and passed `:window-attrs="{ ...args.windowAttrs, embedded: true }"` in `wikiDescriptionsActionSheet.ts`, `wikiDescriptionsDialog.ts`, and `wikiDescriptionsModal.ts`.

### Changed
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.5.0`), `@dxtmisha/functional-basic` (`>=2.2.1`), `@storybook/addon-docs` (`>=10.6.9`), and `vue` (`>=3.5.46`).

## [1.3.0] - 2026-11-30

### Added
- **Bilingual MDX Documentation**: Added English and Russian MDX documentation pages for `FieldCounter` (`accessibility`), `Icon` (`dynamic`), `InputFileDropzone` (`event.reject`), `InputPhone` (`countryReadonly`), `ListMenu` (`slots`), `TableFlexRecord` (`lazy`), `TableRecord` (`isFoot`), and `Tooltip` (`expose.toggle`).
- **Interactive Storybook Test Stories**: Expanded interactive stories and automated `play` interaction tests across audited UI components.

### Changed
- **Component Descriptions & Property Controls**: Updated wiki property metadata, descriptions, and MDX documentation across the full component catalog (`Accordion` through `Window`) to stay in sync with `@dxtmisha/constructor` and `@dxtmisha/d1`.
- **Dependencies**: Updated `@dxtmisha/functional` (`>=2.4.0`), `@dxtmisha/functional-basic` (`>=2.2.0`), `@dxtmisha/styles` (`>=1.1.0`), `@storybook/addon-docs` (`>=10.6.7`), and `vue` (`>=3.5.45`).

## [1.2.0] - 2026-11-09

### Added
- **`ComponentOutlet` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsComponentOutlet.ts`) in `wikiDescriptions.ts` and MDX mapping (`wikiMdxComponentOutlet.ts`) in `wikiMdx.ts`.
  - Created bilingual MDX documentation pages (`componentOutlet.en.mdx`, `componentOutlet.ru.mdx`), exposed method documentation (`expose.getElement.en.mdx`, `expose.getElement.ru.mdx`), and dynamic named slot forwarding documentation (`slot.any.en.mdx`, `slot.any.ru.mdx`).
  - Created `wikiComponentOutlet.ts` defining `componentOutlet.name` (`string`) and `componentOutlet.props` (`object`) property controls and registered it in `wiki.ts`.
  - Added interactive Storybook documentation stories (`ComponentOutletBasic`, `ComponentOutletSlots`, `ComponentOutletExpose`) and automated test story (`ComponentOutletTestMergingAndFallback`) with `play` test assertions.

### Changed
- **AI Wiki Component Visibility (`ai.hide`)**:
  - Enabled AI layout preview visibility (removed `hide: true`) for standalone visual layout and form components: `CarouselPagination`, `Collage`, `InputFileDropzone`, `InputFileItem`, `Table`, and `TableFlex`.
  - Hid low-level motion/scroll engines, context wrappers, and internal sub-components (`hide: true`) from the visual AI layout showcase: `Area`, `ClockDial`, `ClockPeriod`, `HorizontalScroll`, `MotionAxis`, `MotionFlip`, `MotionSticky`, `MotionTransform`, `NavigationItem`, `NavigationRailItem`, `Skeleton`, `TextDescription`, and `TextLabel`.
- **Dependencies**:
  - Updated `@dxtmisha/functional` (`>=2.1.0`) in `package.json`.

## [1.1.0] - 2026-11-08

### Added
- **`InputSearch` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsInputSearch.ts`) in `wikiDescriptions.ts` and MDX mapping (`wikiMdxInputSearch.ts`) in `wikiMdx.ts`.
  - Created bilingual MDX documentation pages (`inputSearch.en.mdx`, `inputSearch.ru.mdx`, `query.en.mdx`, `query.ru.mdx`) covering search debouncing (`delay`), minimum query threshold (`minQuery`), immediate `Enter` execution, and two-way binding (`v-model:value`).
  - Added interactive Storybook stories (`InputSearchVModel`, `InputSearchQuery`).
- **Storybook Play Function & Component Testing Support**:
  - Added `play` and `test` properties to `StorybookComponentsDescriptionStory` and `StorybookComponentsDescriptionItem` types in `src/types/storybookTypes.ts` for automated Storybook interaction and DOM testing.
- **`Image` Comprehensive Test Stories & Play Suites**:
  - Added interactive test stories and automated `play` test suites in `wikiDescriptionsImage.ts` covering Material icon style variants (`ImageTestIcons`), country flags and solid HEX colors (`ImageTestFlagsAndColors`), `File` / PDF `File` / `Uint8Array` / `ArrayBuffer` binary sources (`ImageTestBinaryAndFile`), visual state combinations (`turn`, `disabled`, `hide`, `static` in `ImageTestStates`), background rendering modes and `coordinator` / `x` / `y` positioning (`ImageTestBackground`), `<picture>` sources, `srcset`, `decoding`, `fetchPriority`, and lazy loading (`ImageTestPictureAndLoading`), adaptive scaling combinations (`ImageTestAdaptiveCombinations`), and `@load` event / exposed `getType()` and `getData()` methods (`ImageTestLoadAndExpose`).
  - Added `play` test assertions to `ImageType`, `ImageSize`, `ImageTagImg`, and `ImageAdaptive` stories.
  - Added `image.decoding` (`'async'`, `'auto'`, `'sync'`) select control in `wikiImage.ts`.
- **`Ripple` Programmatic Expose Documentation**:
  - Added bilingual MDX documentation for `add()` (`expose.add.en.mdx`, `expose.add.ru.mdx`) and `addCenter()` (`expose.addCenter.en.mdx`, `expose.addCenter.ru.mdx`) exposed methods.
  - Registered new expose descriptions in `wikiMdxRipple.ts` and `wikiDescriptionsRipple.ts`.
- **`InputFileItem` Property Controls & Crop Support**:
  - Created `wikiInputFileItem.ts` with `inputFileItem.value` (`FieldFileValue` metadata, `thumbnail`, and `crop` coordinates) and registered it in `wiki.ts`.
  - Added `confirmDelete` and `crop` boolean controls in `wikiOption.ts`.
  - Added `iconCrop` and `iconWarning` icon controls in `wikiIconInclude.ts`.
  - Added `textCrop`, `textDeleteConfirm`, and `textSearch` localization text controls in `wikiText.ts`.
  - Added `minQuery` form property control in `wikiForm.ts`.

### Changed
- **`Image` MDX Documentation & Property Descriptions**:
  - Updated `value.en.mdx` and `value.ru.mdx` to document binary buffers (`Uint8Array`, `ArrayBuffer`), explicit `image:` prefix, compressed country flags (`f-*`), solid HEX colors, and custom icon base `url`.
  - Updated `size.en.mdx` and `size.ru.mdx` to reflect CSS box-model coordinate ordering `[top, right, bottom, left]` (1–4 values) for `coordinator` and CSS unit offsets for `x` and `y`.
  - Updated `img-tag.en.mdx`, `img-tag.ru.mdx`, and `wikiImage.ts` with `decoding` attribute documentation and a warning against mixing numeric and CSS unit string keys in the `picture` object prop.
  - Updated `event.load.en.mdx` and `event.load.ru.mdx` to match the refined `ImageEventData` and `ImageItem` structures.
- **`Icon` MDX & Wiki Documentation**:
  - Expanded `wikiDescriptionsIcon.ts`, `icon.en.mdx`, `icon.ru.mdx`, `expose.isActive.en.mdx`, and `expose.isActive.ru.mdx` to document `DesignLogicAbstract` orchestrator capabilities, interactive `dynamic` mode (keyboard navigation, `@click` / `@clickLite`, automatic `role="button"`, `aria-label`, `aria-disabled`), default decorative `aria-hidden="true"` mode, `overlay` substrate, and exposed `isActive()`, `getValue()`, and `getDetail()` methods.
- **`InputFileItem` Story Templates**:
  - Updated `wikiDescriptionsInputFileItem.ts` story layouts for `list`, `compact`, and `tile` appearances with `idle`, `uploading`, `uploaded`, and `error` statuses, `thumbnail` previews, and diverse file formats.
- **AI Visual Demonstration Property Configurations (`isDemo`, `demo`, `demoOptions`, `hide`)**:
  - Audited and standardized `isDemo`, `demo`, `demoOptions`, and `hide` across all property modules in `src/media/props/` (`wiki*.ts`) for `DxtTestWiki` / `DxtTestWikiPropItem` / `DxtTestWikiDemo`.
  - Enabled visual demonstrations (`isDemo: true`) with explicit `demo` and `demoOptions` contexts for visual properties across shared and component-specific registries (`iconAlign`, `iconTop`, `iconWhenSelected`, `labelSeparator`, `color`, `hour`, `minute`, `second`, `unit`, `divider`, `fill`, `rounded`, `textAlign`, `itemCenter`, `reduction`, `showInput`, `showTime`, `showValueInLabel`, `alert.button`, `carouselPagination.dynamic` / `vertical`, `chipGroup.selected`, `clockDial.clock`, `inputCode.length`, `inputCodeItem.hide`, `inputSocial.socialType`, `mask.view` / `visiblePartly`, `menuButton.hideLabelValue` / `hideValueIcon`, `pagination.*`, `progressBar.focus`, `scrollbar.dividerBottom` / `dividerTop`, `select.editValue`, `skeletonItem.length`, `slider.marks`, `sliderField.vertical`, `table.captionBottom` / `foot`, and `window.dense` / `imageSize` in `staticMode`).
  - Set `hide: true` on non-visual, behavioral, search/sort, validation, and default-populated data properties across 64 property modules so that every visible property card in `DxtTestWiki` renders a meaningful visual demonstration.
- **Dependencies**:
  - Updated `@dxtmisha/functional` (`>=2.0.3`), `@dxtmisha/functional-basic` (`>=2.1.4`), `@dxtmisha/styles` (`>=1.0.14`), `@storybook/addon-docs` (`>=10.6.5`), `react` (`>=19.3.1`), and `vue` (`>=3.5.44`), and added `react-dom` (`>=19.3.1`) and `@types/react-dom` (`^19.3.0`) in `package.json`.

### Fixed
- **`Image` Load Story Typing**:
  - Added explicit `ImageEventData` type import and annotation to the `onLoad` handler in `wikiDescriptionsImage.ts`.
- **AI Demo Property Rendering**:
  - Removed `demo: false` from `itemCenter` in `wikiOption.ts`, removed empty `options: []` from `vertical` in `wikiOption.ts`, and added `sliderField.vertical` in `wikiSliderField.ts` so `DxtTestWikiDemo` renders properly for boolean and multi-line alignment demos.

## [0.118.1] - 2026-10-05

### Added
- **`InputFileItem` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsInputFileItem.ts`) in the central registry `wikiDescriptions.ts`.
  - Created bilingual MDX documentation pages (`inputFileItem.en.mdx`, `inputFileItem.ru.mdx`), events documentation (`event.delete.*.mdx`, `event.retry.*.mdx`), expose signatures (`expose.*.mdx`), and mapping `wikiMdxInputFileItem.ts`.
  - Documented file thumbnail preview, status management (`pending`, `uploading`, `uploaded`, `error`), progress bar, delete confirmation dialog, and layout variants.
- **`InputFileDropzone` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsInputFileDropzone.ts`) and MDX mapping (`wikiMdxInputFileDropzone.ts`).
  - Created bilingual MDX documentation pages (`inputFileDropzone.en.mdx`, `inputFileDropzone.ru.mdx`) and event documentation (`event.add.*.mdx`).
  - Documented drag-and-drop zone interactions, file selection events, and slot customization.
- **`ClockPeriod` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsClockPeriod.ts`) and MDX mapping (`wikiMdxClockPeriod.ts`).
  - Created bilingual MDX documentation pages (`clockPeriod.en.mdx`, `clockPeriod.ru.mdx`), event handling (`event.*.mdx`), and exposed methods (`expose.*.mdx`, `setByHour`).
- **`CarouselItem` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsCarouselItem.ts`) and property controls `wikiCarouselItem.ts`.
  - Created bilingual MDX documentation pages (`carouselItem.en.mdx`, `carouselItem.ru.mdx`), slots documentation (`slots.*.mdx`), and slide access expose (`expose.getSlide.*.mdx`).
- **`Skeleton` Documentation**:
  - Added component descriptions in `wikiDescriptionsSkeleton.ts` covering `invisible` prop behavior, display delay, and opacity transition states.
- **Shared Wiki Property Controls & Exposes**:
  - Added property modules: `wikiIconInclude.ts`, `wikiOption.ts`, `wikiStatus.ts`, `wikiStyle.ts`, `wikiText.ts`, `wikiValue.ts`.
  - Added bilingual expose documentation for `expose.isSelected` (`expose.isSelected.en.mdx`, `expose.isSelected.ru.mdx`).

### Changed
- **`InputImage` Documentation**:
  - Updated `wikiDescriptionsInputImage.ts` with standardized `FieldFileValue` typing, improved file handling descriptions, and enhanced Storybook examples.

## [0.118.0] - 2026-09-21

### Added
- **`CarouselPagination` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsCarouselPagination.ts`) and main registry entry in `wikiDescriptions.ts`.
  - Created MDX documentation pages (`carouselPagination.en.mdx`, `carouselPagination.ru.mdx`, `events.en.mdx`, `events.ru.mdx`, `expose.en.mdx`, `expose.ru.mdx`, `slots.en.mdx`, `slots.ru.mdx`, `type.en.mdx`, `type.ru.mdx`).
  - Added property controls module `wikiCarouselPagination.ts` supporting pagination display types (`bullets`, `dots`, `lines`, `fraction`, `progressbar`), dynamic scaling, `control`, and `v-model:selected`.
- **`Collage`, `CollageItem`, and `CollageBar` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsCollage.ts`, `wikiDescriptionsCollageItem.ts`, `wikiDescriptionsCollageBar.ts`).
  - Created MDX documentation pages for `Collage` (`collage.en.mdx`, `collage.ru.mdx`, `variant.en.mdx`, `variant.ru.mdx`, `expose.update.en.mdx`, `expose.update.ru.mdx`), `CollageItem` (`collageItem.en.mdx`, `collageItem.ru.mdx`), and `CollageBar` (`collageBar.en.mdx`, `collageBar.ru.mdx`).
  - Added property control modules `wikiCollage.ts`, `wikiCollageItem.ts`, and bar slot documentation.
  - Added dimension exposes (`expose.getHeight.*.mdx`, `expose.getWidth.*.mdx`).
  - Added Storybook demo stories showcasing grid layouts, masonry, selection tracking, and action bars.

### Changed
- **`CarouselPagination` Documentation**:
  - Updated wiki descriptions and MDX documentation to reflect interaction unification under `control` (keyboard arrow navigation and click selection).
- **`Collage` Property Definitions**:
  - Migrated wiki documentation and property controls from `appearance` to `variant`.

## [0.114.0] - 2026-09-07

### Added
- **`Form` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsForm.ts`) and metadata.
  - Created MDX documentation pages for `Form` (`form.en.mdx`, `form.ru.mdx`, `native.en.mdx`, `native.ru.mdx`, `events.en.mdx`, `events.ru.mdx`, `event.submit.en.mdx`, `event.submit.ru.mdx`, `expose.en.mdx`, `expose.ru.mdx`).
  - Added property controls module `wikiForm.ts` for form submission, method, encoding, and validation handling.
- **Slot Documentation**:
  - Added header and footer slot documentation (`slot/header.en.mdx`, `slot/header.ru.mdx`, `slot/footerAny.en.mdx`, `slot/footerAny.ru.mdx`).
- **Style Controls**:
  - Added compact style property control in `wikiStyle.ts`.

### Changed
- **Dependencies**: Updated workspace package dependencies to explicit `>=` semver ranges.
- **Storybook**: Reorganized constructor story titles hierarchy to `1. UI`.

## [0.113.0] - 2026-08-30

### Added
- **`CropArea` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsCropArea.ts`), possibilities, story templates, and metadata.
  - Created MDX documentation pages (`cropArea.en.mdx`, `cropArea.ru.mdx`, `cropArea.vi.mdx`).
  - Added property controls module `wikiCropArea.ts` for keyboard navigation steps, aspect ratios, and boundary coordinates.
- **`ImageCrop` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsImageCrop.ts`) and MDX documentation pages (`imageCrop.en.mdx`, `imageCrop.ru.mdx`, `imageCrop.vi.mdx`).
  - Added property controls module `wikiImageCrop.ts` with support for aspect ratio, coordinate rounding, and image load event handling.
- **`InputImage` MDX & Wiki Documentation**:
  - Registered component descriptions (`wikiDescriptionsInputImage.ts`) and MDX documentation pages (`inputImage.en.mdx`, `inputImage.ru.mdx`, `inputImage.vi.mdx`).
  - Added property controls module `wikiInputImage.ts` supporting `counterType` (`files`, `size`, `filesAndSize`), `dropzoneAttrs`, `imageCropAttrs`, `actionsAttrs`, and `previewAttrs`.
- **Property Wiki Definitions**:
  - Added `counterType` property definition in `wikiOption.ts`.

### Changed
- **Storybook Documentation Structure**:
  - Migrated package documentation MDX files to their individual package `src/storybook/` directories with standardized multi-language titles.

### Removed
- **Legacy Wiki Subsystems**:
  - Removed deprecated `ComponentWiki` templates and legacy wiki generators.

## [0.110.1] - 2026-08-16

### Added
- **Storybook & Wiki Property Definitions**:
  - Added `showTime` boolean property definition in `wikiOption.ts`.
  - Added `hour`, `minute`, and `second` numeric property definitions in `wikiValue.ts`.

### Changed
- **ClockDial Property Registry**:
  - Refactored `wikiClockDial.ts` by replacing component-specific `clockDial.hour`, `clockDial.minute`, and `clockDial.second` with shared global definitions in `wikiValue.ts`.

## [0.110.0] - 2026-08-16

### Added
- **ClockDial MDX & Wiki Documentation**:
  - Registered component descriptions in `wikiDescriptionsClockDial.ts` and main registry `wikiDescriptions.ts`.
  - Created MDX documentation pages in `src/media/mdx/ClockDial/` (`clockDial`, `event`, `expose`, `hands`, `slots`, `type` in English and Russian).
  - Registered MDX configuration mappings in `wikiMdxClockDial.ts` and `wikiMdx.ts`.
  - Added property controls module `wikiClockDial.ts` and registered it in `wiki.ts`.
- **LLM Configuration**:
  - Added `llms.txt` configuration for package-level LLM context and documentation indexing.

### Changed
- **InputCode**:
  - Cleaned up and updated `wikiInputCode.ts` property definitions to align with component constructor updates.
- **Functions & Window Documentation**:
  - Updated MDX documentation for `getMouseClient`, `getMouseClientX`, and `getMouseClientY` across languages (EN, RU, VI) for the updated `MouseEvent | TouchEvent` signature.
  - Updated `Window` slot documentation in `slots.en.mdx` and `slots.ru.mdx`.

## [0.109.0] - 2026-08-14

### Added
- **D1Dropzone MDX & Wiki Documentation**:
  - Registered component descriptions in `wikiDescriptionsDropzone.ts` and main registry `wikiDescriptions.ts`.
  - Created MDX documentation pages in `src/media/mdx/Dropzone/` (`wikiMdxDropzone.ts`) and registered in `wikiMdx.ts`.
  - Added MDX event documentation for dropzone events (`events.dropzone.en.mdx` / `events.dropzone.ru.mdx`) and expose methods (`expose.open.en.mdx` / `expose.open.ru.mdx`).
- **Property Wiki Definitions**:
  - Added `accept` file filter property definition in `wikiForm.ts`.
  - Added `onUpdate:files` and `onUpdate:modelFiles` hook descriptions in `wikiHook.ts`.
  - Added `modelFiles` technical prop description in `wikiTechnical.ts`.
  - Added `textDropzone` text prop description in `wikiText.ts`.
  - Added `files` value prop description in `wikiValue.ts`.

## [0.108.0] - 2026-08-13

### Added
- **Slider & SliderField**:
  - Registered descriptions (`wikiDescriptionsSlider.ts`, `wikiDescriptionsSliderField.ts`) and MDX documentation (`slider.en.mdx` / `slider.ru.mdx`, `sliderField.en.mdx` / `sliderField.ru.mdx`).
  - Added specialized MDX pages for `Slider` (`event`, `expose`, `marks`, `multiple`, `slots`).
  - Added property modules `wikiSlider.ts` and `wikiSliderField.ts` with support for `vertical` orientation, `marks`, `magnet`, and `minimumDistance`.
- **MotionFlip**:
  - Registered descriptions (`wikiDescriptionsMotionFlip.ts`) and MDX documentation (`motionFlip.en.mdx` / `motionFlip.ru.mdx`, `mode.en.mdx` / `mode.ru.mdx`, `work.en.mdx` / `work.ru.mdx`, `expose.en.mdx` / `expose.ru.mdx`).
  - Added property module `wikiMotionFlip.ts`.
- **Headroom**:
  - Registered descriptions (`wikiDescriptionsHeadroom.ts`) and MDX documentation (`headroom.en.mdx` / `headroom.ru.mdx`, `expose.en.mdx` / `expose.ru.mdx`).
  - Added event documentation for `headroomScroll` (`events.headroomScroll.en.mdx` / `events.headroomScroll.ru.mdx`) and `headroomSticky` (`events.headroomSticky.en.mdx` / `events.headroomSticky.ru.mdx`).
  - Created property module `wikiHeadroom.ts` including support for `disappears` prop.
- **Navigation Components**:
  - Added descriptions and MDX documentation for `NavigationItem` (`wikiDescriptionsNavigationItem.ts`, `navigationItem.en.mdx` / `navigationItem.ru.mdx`).
  - Added descriptions and MDX documentation for `NavigationList` (`wikiDescriptionsNavigationList.ts`, `navigationList.en.mdx` / `navigationList.ru.mdx`).
  - Added descriptions and MDX documentation for `NavigationRail` (`wikiDescriptionsNavigationRail.ts`, `navigationRail.en.mdx` / `navigationRail.ru.mdx`).
  - Added descriptions and MDX documentation for `NavigationRailItem` (`wikiDescriptionsNavigationRailItem.ts`, `navigationRailItem.en.mdx` / `navigationRailItem.ru.mdx`).
  - Created property modules `wikiNavigationItem.ts`, `wikiNavigationList.ts`, `wikiNavigationRail.ts`, and `wikiNavigationRailItem.ts`.
- **TableFlex Components**:
  - Added descriptions (`wikiDescriptionsTableFlex.ts`, `wikiDescriptionsTableFlexItem.ts`, `wikiDescriptionsTableFlexHeaderItem.ts`, `wikiDescriptionsTableFlexRecord.ts`).
  - Created MDX documentation pages (`tableFlex`, `differences`, `tableFlexItem`, `tableFlexHeaderItem`, `tableFlexRecord`).
  - Added property modules `wikiTableFlex.ts`, `wikiTableFlexHeaderItem.ts`, and `wikiTableFlexRecord.ts`.
- **Table**:
  - Added `bleed` prop and horizontal margin bleed documentation in `wikiDescriptionsTable.ts`.
  - Added search and sort interactive demo stories, `@sort` events, and 3-state sorting cycle controls in `wikiTableHeaderItem.ts`, `wikiIconInclude.ts`, and `wikiSort.ts`.
- **ErrorCenter**:
  - Added `isConsole` option documentation in `wikiOption.ts`.

### Changed
- **Slider**: Updated event signatures (`input`, `inputLite`, `change`, `changeLite`) and updated MDX documentation examples to use `<Source />` components.
- **Table / TableHeaderItem**: Enhanced ARIA sorting states documentation (`ariaSort`, `aria-selected`, `aria-disabled`).

## [0.100.0] - 2026-07-28

### Added
- **SortInclude & sortList**:
  - Added multilingual MDX documentation (`sortList.en.mdx`, `sortList.ru.mdx`, `sortList.vi.mdx`).
  - Created property documentation modules `wikiSort.ts` and `wikiSearch.ts`.
  - Added search and sort categories to `StorybookCategory` in `WikiStorybookItem.ts`.
- **Table**:
  - Added documentation and story templates for caption support (title, placement, alignment) and custom slots (`caption`, `column`, `cell`, `header`, `record`).
  - Added documentation and MDX pages for `headerTop` and `stickyScrollBottom` sticky table features (`stickyScrollBottom.en.mdx` / `stickyScrollBottom.ru.mdx`, `headerTop.en.mdx` / `headerTop.ru.mdx`).
  - Added property documentation for `foot` and `columnsWidth` in `wikiTable.ts`.
- **SkeletonItem**:
  - Added `text.en.mdx` and `text.ru.mdx` documentation pages for label and length mechanics.
  - Added property documentation in `wikiSkeletonItem.ts`.
- **Functional Utilities**:
  - Added multilingual MDX documentation for `domContentLoaded` (`domContentLoaded.en.mdx`, `domContentLoaded.ru.mdx`, `domContentLoaded.vi.mdx`).
  - Added multilingual MDX documentation for `toNumberPositive` (`toNumberPositive.en.mdx`, `toNumberPositive.ru.mdx`, `toNumberPositive.vi.mdx`).
  - Added multilingual MDX documentation for `getRandomItem` (`getRandomItem.en.mdx`, `getRandomItem.ru.mdx`, `getRandomItem.vi.mdx`).

### Changed
- **SkeletonItem**: Renamed `props` property control to `itemAttrs` in `wikiDescriptionsSkeletonItem.ts` to align with library standards.

## [0.88.0] - 2026-07-06

### Added
- **SegmentControlItem**:
  - Registered descriptions and MDX documentation files for `SegmentControlItem`.
  - Added `wikiDescriptionsSegmentControlItem.ts` with possibilities, story templates, and metadata.
  - Created `segmentControlItem.en.mdx` / `segmentControlItem.ru.mdx` documentation files.
  - Registered MDX configuration mappings inside `wikiMdxSegmentControlItem.ts`.
  - Integrated under global wiki registry config lists `wikiDescriptions.ts` and `wikiMdx.ts`.
- **SegmentControl**:
  - Registered descriptions and MDX documentation files for `SegmentControl`.
  - Added `wikiDescriptionsSegmentControl.ts` with possibilities, story templates, and metadata.
  - Created `segmentControl.en.mdx` / `segmentControl.ru.mdx` documentation files.
  - Configured `SegmentControl` to reuse `v-model` and `expose.ids` documentation directly from `TabsNavigation` by specifying `componentName: 'TabsNavigation'` inside documentation blocks.
  - Registered MDX configuration mappings inside `wikiMdxSegmentControl.ts`.
  - Integrated under global wiki registry config lists `wikiDescriptions.ts` and `wikiMdx.ts`.
  - Created component-specific properties list configuration `wikiSegmentControl.ts` and registered it in `wiki.ts`.

## [0.83.0] - 2026-07-02

### Added
- **FormattedNumber**:
  - Registered descriptions and MDX documentation files for the new `FormattedNumber` component.
  - Added `wikiDescriptionsFormattedNumber.ts` with possibilities, story templates, and metadata.
  - Created `formattedNumber.en.mdx` / `formattedNumber.ru.mdx` files.
  - Registered MDX configuration mappings inside `wikiMdxFormattedNumber.ts`.
  - Integrated config layouts under global wiki registry config lists `wikiDescriptions.ts` and `wikiMdx.ts`.
  - Added global properties `format` in `wikiOption.ts` and `unit` in `wikiValue.ts`.
  - Created component-specific properties list configuration `wikiFormattedNumber.ts` defining `formattedNumber.value`, and registered it in `wiki.ts`.

## [0.82.0] - 2026-07-02

### Changed
- **BulletItem**: Updated `wikiDescriptionsBulletItem.ts` to add `style="list-style: none"` to the demo render wrapper of the Storybook component.

## [0.79.0] - 2026-06-29

### Added
- **Breadcrumbs / BreadcrumbItem / Bullet / BulletItem / MotionSticky**: Added descriptions and bilingual MDX documentation.

## [0.77.0] - 2026-06-28

### Added
- **Avatar**:
  - Registered descriptions and MDX documentation files for the `Avatar` component:
    - Added `wikiDescriptionsAvatar.ts` with component capabilities, story templates, and slot lists, including a merged `AvatarBasic` story and `AvatarReduction`, `AvatarSkeleton` stories.
    - Created `avatar.en.mdx` / `avatar.ru.mdx` files.
    - Added property `reduction` documentation in English/Russian (`reduction.en.mdx` / `reduction.ru.mdx`).
    - Registered MDX configuration mappings inside `wikiMdxAvatar.ts`.
    - Integrated configurations into the global array configs `wikiDescriptions.ts` and `wikiMdx.ts`.
- **Options / Styles**:
  - Added Storybook controls for the `reduction` property inside `wikiOption.ts`.
  - Added Storybook controls for the `primary` style property inside `wikiStyle.ts`.

## [0.76.0] - 2026-06-27

### Added
- **Alert / AlertLink**: Registered documentation resources, properties control maps, and descriptions for the new `Alert` and `AlertLink` components:
  - Created MDX documentation pages for `Alert` (`alert.en.mdx` / `alert.ru.mdx`) and `AlertLink` (`alertLink.en.mdx` / `alertLink.ru.mdx`).
  - Added event/action description MDX files (`event.close.en.mdx` / `event.close.ru.mdx` and `events.link.en.mdx` / `events.link.ru.mdx`).
  - Implemented bilingual story/wiki descriptions (`wikiDescriptionsAlert.ts` and `wikiDescriptionsAlertLink.ts`).
  - Created Storybook properties controls mappings (`wikiAlert.ts` and `wikiAlertLink.ts`).
  - Registered exports and routes under global wiki configs (`wikiDescriptions.ts`, `wikiMdx.ts`, `wiki.ts`, `wikiMdxEvent.ts`, `wikiAttributes.ts`, and `wikiInformation.ts`).
- **MenuLanguage**: Created control mapping configuration (`wikiMenuLanguage.ts`) for the language selection component.

### Changed
- **MenuCountry / MenuLanguage**: Renamed `countryList` property control to `list` (mapping to the updated component constructors) in properties definitions and story templates.

## [0.74.0] - 2026-06-25

### Added
- **InputSocial**: Integrated wiki documentation, properties lists, and Storybook configurations for the new `InputSocial` component:
  - Created MDX documentation pages (`inputSocial.en.mdx` / `inputSocial.ru.mdx` / `inputSocial.vi.mdx`).
  - Added descriptive metadata mapping in `wikiDescriptionsInputSocial.ts`.
  - Registered exports and routes under global wiki configs.

## [0.73.0] - 2026-06-24

### Added
- **MenuLanguage**: Added documentation and wiki data descriptors for the `MenuLanguage` component.
- **Query / URL**: Added comprehensive multilingual documentation (EN, RU, VI) for the `Query` class and `useQueryRef` composable.

## [0.72.0] - 2026-06-18

### Added
- **SelectableArea**: Added comprehensive documentation and rendering stories for the `SelectableArea` component:
  - Created slots and expose properties lists.
  - Documented renderless architecture and direct DOM manipulation rules in the "How to work" section.
  - Created interactive wiki preview component rendering layouts.
- **Styles**: Added documentation for styles package layout utilities, selectors, text direction, and dimensions setup.

## [0.71.0] - 2026-06-17

### Added
- **DraggableWrapper**: Added comprehensive Storybook stories, interactive drag-and-drop handles preview, and bilingual MDX documentation for the `DraggableWrapper` component.

## [0.68.0] - 2026-06-06

### Added
- **InputPhone**: Exposed countryBlock, countryDefault, and maskAttrs in properties definitions, added InputPhoneVModel and InputPhoneCountryBlock stories, and expanded MDX documentation.

## [0.67.3] - 2026-06-02

### Added
- **InputPhoneDialCode**: Added interactive Storybook configurations, properties schemas, and bilingual MDX documentation.

## [0.67.2] - 2026-05-27

### Added
- **ActionSheet**: Added comprehensive interactive stories and router navigation maps.
- **JSDoc**: Standardized properties, methods, and constructors with bilingual (EN/RU) JSDoc comments.

## [0.67.1] - 2026-05-25

### Changed
- **Select / MenuButton / MenuChip**: Cleaned up input search and properties schemas, delegating option filtering natively to the dropdown overlay.

## [0.67.0] - 2026-05-24

### Added
- **MenuButton**: Added interactive stories, MDX documentation, properties definitions, and token configurations.

## [0.65.2] - 2026-05-23

### Added
- **ListItem**: Documented new selection properties (`checkboxAttrs`, `radioAttrs`, `iconCheckbox`, `selectionStyle`, `controlPosition`).

## [0.65.0] - 2026-05-22

### Added
- **TextLabel / TextDescription**: Exposed `./D1TextDescription` and `./D1TextLabel` in package exports and registered properties.

## [0.59.3] - 2026-05-14

### Added
- **Demos**: Added interactive demos for `Badge`, `Actions`, `MotionTransform`, and `Tabs`.
