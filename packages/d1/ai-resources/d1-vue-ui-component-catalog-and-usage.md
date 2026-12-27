---
name: d1-vue-ui-component-catalog-and-usage
description: Catalog of all 127 @dxtmisha/d1 Vue 3 components (D1Page, D1Grid, D1Block, D1Cell, D1Button, D1Input, D1Table, D1Modal, etc.) with links to usage, props, validation and A11y guides. Use when choosing an existing design-system component or looking up component usage.
---

# Components Catalog (`@dxtmisha/d1`)

Concise index of all `@dxtmisha/d1` components grouped by role. Import from `@dxtmisha/d1` or `@dxtmisha/d1/D1<Name>`, and check `ai-types.md` for full props, slots, and events.

> **Reuse First**: Always compose UI from existing `D1*` components instead of writing custom HTML/CSS equivalents.

---

## 1. Layout & Page Structure

- **`D1Page`**: Top-level page root container (defaults to `<main>`) wrapping primary view content.
- **`D1PageArea`**: Foundational structural unit defining main content zones inside `D1Page`.
- **`D1Container`**: Layout wrapper constraining content width with configurable horizontal alignment.
- **`D1Grid`**: Responsive CSS Grid container (12 columns by default) for multi-column layouts.
- **`D1GridItem`**: Cell unit inside `D1Grid` controlling column spans and alignment.
- **`D1Block`**: Structural container with standardized header, icon, label, caption, and content slots.
- **`D1Section`**: Semantic alias of `D1Block` for dividing a page into thematic sections.
- **`D1Group`**: Semantic wrapper for subsections or grouped content with standardized header hierarchy.
- **`D1Surface`**: Panel container with optional `D1Cell`-based header and default body slot.
- **`D1Bleed`**: Breaks child elements out of parent horizontal padding using negative margins.
- **`D1Divider`**: Semantic horizontal/vertical separator (`role="separator"`).
- **`D1Header`**: Structured header with integrated icon and caption support.
- **`D1Bars`**: Header/toolbar bar for pages, cards, and windows (title, description, actions).
- **`D1Actions`**: Layout container for action button groups in dialogs, cards, or forms.
- **`D1Headroom`**: Sticky header wrapper that tracks scroll direction and sticky state.
- **`D1HorizontalScroll`**: Horizontal scroll container for galleries, item lists, and tab bars.
- **`D1Scrollbar`**: Custom scroll container with overflow-aware visual border/divider indicators.
- **`D1ScrollSticky`**: Synchronized sticky horizontal scrollbar helper at the bottom of a container/viewport.

---

## 2. Buttons, Actions & Interactive Primitives

- **`D1Button`**: Primary interactive button for actions, navigation, and forms (active/selected/disabled/loading states).
- **`D1ButtonGroup`**: Accessible `role="group"` container for horizontal or vertical `D1Button` sets.
- **`D1Chip`**: Compact interactive element for selections, filters, attributes, or quick actions.
- **`D1ChipGroup`**: Data-driven wrapper for managing collections of `D1Chip` items.
- **`D1Anchor`**: Navigation `<a>` wrapper for internal page anchors, scroll targets, and copyable permalinks.
- **`D1Snippet`**: Text or code with a copy button (`code` view, `copy` event).
- **`D1Ripple`**: Material-style pointer feedback wave overlay.
- **`D1DraggableWrapper`**: Drag-and-drop sorting and reordering wrapper for lists or grids.
- **`D1SelectableArea`**: Multi-item selection wrapper supporting lasso drag, shift-click, and ctrl/cmd-click.

---

## 3. Forms & Inputs

- **`D1Form`**: Form container managing field synchronization, validation state, and submission.
- **`D1Field`**: Foundational input wrapper providing label, border, icons, helper/error message, and counter layout.
- **`D1FieldLabel`**: Semantic form label subcomponent with required marker, counter, and loading indicator.
- **`D1FieldMessage`**: Helper text, warning, validation error, and counter display below a field.
- **`D1FieldCounter`**: Character count and `maxlength` indicator with customizable templates.
- **`D1Input`**: Universal text input (`text`, `password`, `email`, `tel`, `url`, `search`, `number`, etc.) wrapping `D1Field` and `D1Mask`.
- **`D1InputSearch`**: Search input field with built-in debouncing (`delay`) and clear action.
- **`D1InputPhone`**: Phone number input combining `D1Field`, `D1InputPhoneDialCode`, and `D1Mask`.
- **`D1InputPhoneDialCode`**: Compact trigger button opening `D1MenuCountry` to pick a country dial code.
- **`D1InputSocial`**: Social network profile input with automatic mask and prefix configuration.
- **`D1InputCode`**: OTP / verification code input coordinating multiple `D1InputCodeItem` cells.
- **`D1InputCodeItem`**: Single verification code cell with accessible indexing and validation support.
- **`D1Textarea`**: Multi-line text input wrapping `D1Field` and `D1TextareaAutosize` with validation.
- **`D1TextareaAutosize`**: Auto-growing multi-line `<textarea>` engine based on content height.
- **`D1Mask`**: Low-level masked input engine for text, numeric, and date/time formatting.
- **`D1Select`**: Dropdown select combining trigger field, `D1Menu`, and `D1SelectValue` display.
- **`D1SelectValue`**: Selected-value renderer inside `D1Select` (switches between text and `D1Chip` items).
- **`D1Checkbox`**: Binary or indeterminate checkbox control.
- **`D1Radio`**: Single-choice radio control for mutually exclusive option sets.
- **`D1Switch`**: Physical toggle switch (`role="switch"`) for binary on/off choices.
- **`D1Slider`**: Numeric single-value or dual-handle range slider.
- **`D1SliderField`**: `D1Slider` wrapped in `D1Field` (label, helper text, validation).
- **`D1Dropzone`**: Drag-and-drop and native file picker area for file uploads.
- **`D1InputFileDropzone`**: Form file upload control combining `D1Dropzone` with field label and messages.
- **`D1InputFileItem`**: File queue item showing thumbnail/icon, name, formatted size, and status/actions.
- **`D1InputImage`**: Image upload, resize, and crop input combining `D1Dropzone` and `D1ImageCrop`.
- **`D1ClockDial`**: Interactive circular clock dial for picking hours, minutes, and seconds.
- **`D1ClockPeriod`**: AM/PM period selector for 12-hour time pickers.
- **`D1ClockInput`**: Time row with hours, minutes and optional seconds as numeric fields or unit buttons. Sizes `sm`, `md`, `lg` (default, as high as the AM/PM switch). Value is a `HH:mm` or `HH:mm:ss` string.
- **`D1TimePicker`**: Time selection panel with a `D1ClockInput` time row, AM/PM switch, `D1ClockDial`, keyboard input mode, and confirm/cancel flow. Value is a `HH:mm` or `HH:mm:ss` string.
- **`D1InputTime`**: Form time field with localized display, popup `D1Window` with `D1TimePicker`, native `required`/`min`/`max` validation, and a hidden canonical value.

---

## 4. Navigation, Menus & Tabs

- **`D1Menu`**: Dropdown/popup menu combining trigger, `D1Window`, optional `D1Bars`, and searchable `D1List`.
- **`D1MenuButton`**: `D1Button` trigger paired with a `D1Menu` dropdown.
- **`D1MenuChip`**: `D1Chip` trigger paired with a `D1Menu` dropdown.
- **`D1MenuCountry`**: Specialized `D1Menu` for selecting countries with flags.
- **`D1MenuLanguage`**: Specialized `D1Menu` for selecting interface languages.
- **`D1Tabs`**: Compound tabbed interface combining `D1TabsNavigation` and animated `D1MotionAxis` panels.
- **`D1TabsNavigation`**: Horizontal tab bar with automated scrolling and focus management.
- **`D1TabItem`**: Interactive tab/navigation item with label, icons, and optional badge.
- **`D1SegmentControl`**: Segmented control container for switching between views/modes.
- **`D1SegmentControlItem`**: Individual item inside `D1SegmentControl`.
- **`D1Breadcrumbs`**: Semantic `<nav>` breadcrumb trail rendering `D1BreadcrumbItem` steps.
- **`D1BreadcrumbItem`**: Single breadcrumb step (`<a>` link or current `<span aria-current>`).
- **`D1NavigationList`**: Sidebar/drawer navigation list rendering `D1NavigationItem` entries.
- **`D1NavigationItem`**: Navigation list item tailored for sidebars, drawers, and headers.
- **`D1NavigationRail`**: Vertical navigation rail for sidebars and mini drawers.
- **`D1NavigationRailItem`**: Compact vertical item inside `D1NavigationRail`.
- **`D1Pagination`**: Pagination bar managing pages, row limits, and incremental loading.

---

## 5. Lists, Tables & Data Display

- **`D1Cell`**: Universal structured row/card header container (icon, label, description, caption, trailing).
- **`D1List`**: Core interactive, searchable, hierarchical list engine.
- **`D1ListItem`**: Standardized list/menu row item.
- **`D1ListGroup`**: Collapsible/expandable nested group of list items.
- **`D1ListMenu`**: List-based dropdown/nested navigation menu with `D1Window` positioning.
- **`D1Bullet`**: Semantic `<ul>` bullet list container rendering items from an array or slots.
- **`D1BulletItem`**: Semantic `<li>` bullet list item.
- **`D1Accordion`**: Collapsible disclosure container with smooth height transition via `D1MotionTransform`.
- **`D1Table`**: Semantic HTML `<table>` data table with headers, sorting, and row/cell orchestration.
- **`D1TableRecord`**: `<tr>` row orchestrator mapping column indexes to `D1TableItem` / `D1TableHeaderItem`.
- **`D1TableItem`**: Standard `<td>` table cell with label, description, alignment, and dividers.
- **`D1TableHeaderItem`**: `<th>` header cell with `scope` and built-in `D1Tooltip` support.
- **`D1TableFlex`**: Flexbox-based accessible table (`div[role="table"]`) without native `<table>` elements.
- **`D1TableFlexRecord`**: Flexbox table row (`div[role="row"]`).
- **`D1TableFlexItem`**: Flexbox table cell (`div[role="cell"]`).
- **`D1TableFlexHeaderItem`**: Flexbox table header cell (`div[role="columnheader"]`).
- **`D1FormattedNumber`**: Locale-aware inline formatter for numbers and currencies.
- **`D1FormattedUnit`**: Locale-aware inline formatter and converter for measurement units.
- **`D1TextLabel`**: Utility text/label wrapper with configurable HTML tag.
- **`D1TextDescription`**: Utility textual description wrapper with configurable HTML tag.

---

## 6. Overlays, Feedback & Status

- **`D1Window`**: Core floating container orchestration for modals, popups, dropdowns, and cards (positioning & collision).
- **`D1Modal`**: Centered modal dialog wrapper over `D1Window`.
- **`D1Dialog`**: Standardized modal for alerts, confirmations, and status messages (extends `D1Modal`).
- **`D1ActionSheet`**: Mobile-optimized bottom sheet that adapts to modal/window on desktop.
- **`D1Tooltip`**: Contextual hover/click/programmatic informational overlay.
- **`D1Arrow`**: Directional callout pointer connecting a floating `D1Window`/`D1Tooltip` to its anchor.
- **`D1Alert`**: Contextual alert/notification banner with title, description, icon, and actions.
- **`D1AlertLink`**: Inline link styled specifically for `D1Alert` banners.
- **`D1Snackbar`**: Toast notification queue manager.
- **`D1SnackbarItem`**: Single toast notification item inside `D1Snackbar`.
- **`D1Badge`**: Small status, count, or tag indicator typically anchored to a corner.
- **`D1Progress`**: Linear or circular loading/determinate progress indicator.
- **`D1ProgressBar`**: Segmented linear progress bar with labels and active segments.
- **`D1Skeleton`**: Root skeleton loader wrapper disabling duplication during async loading.
- **`D1SkeletonItem`**: Individual skeleton placeholder shape/line inside `D1Skeleton`.
- **`D1Placeholder`**: Empty state, warning, or error boundary illustration/message block.
- **`D1Dummy`**: Lightweight structural placeholder block for prototyping and layout previews.

---

## 7. Media, Avatars & Motion / Utilities

- **`D1Icon`**: Vector icon orchestrator rendering icons, images, and flags via `D1Image`.
- **`D1Image`**: Universal media renderer for images, Material icons, country flags, binary buffers, and PDFs.
- **`D1ImageCrop`**: Interactive image cropper pairing `D1Image` with `D1CropArea`.
- **`D1CropArea`**: Percentage-based rectangular crop/focal region overlay.
- **`D1Avatar`**: User/contact/brand avatar with rounded shape and dynamic fallback initials.
- **`D1Collage`**: Responsive photo gallery / Bento grid media container.
- **`D1CollageItem`**: Composite media card inside `D1Collage`.
- **`D1CollageBar`**: Caption/action bar overlay for collage and media items.
- **`D1CarouselItem`**: Individual slide item with image and scroll-snap alignment.
- **`D1CarouselPagination`**: Indicator and navigation bar for carousels/slideshows.
- **`D1CarouselPaginationItem`**: Individual `<button>` tab indicator inside `D1CarouselPagination`.
- **`D1MotionAxis`**: X/Y/Z axis transition container for multi-step wizards and slides.
- **`D1MotionFlip`**: FLIP layout animation wrapper for position/dimension transitions.
- **`D1MotionSticky`**: Scroll-offset sticky state transition utility.
- **`D1MotionTransform`**: Unified open/close/collapse motion engine for windows, dropdowns, and accordions.
- **`D1Area`**: Dynamic slot switcher driven by injected `"area"` context.
- **`D1ClientOnly`**: Renders children strictly on the client side (SSR-safe wrapper).
- **`D1ComponentOutlet`**: Dynamic component renderer resolving registered components from `ComponentStorage` by key.

---

## 8. Detailed Usage & Architecture Guides (`@dxtmisha/constructor/ai-resources/`)

All `D1*` components are built on `@dxtmisha/constructor`. For detailed examples, props patterns, validation, slots, and cross-cutting rules, read the corresponding guide in `@dxtmisha/constructor/ai-resources/`:

### Component Usage & Pattern Guides
- **Layout, Grids & Collages** (`Page`, `Section`, `Block`, `Group`, `PageArea`, `Area`, `Container`, `Grid`, `GridItem`, `Surface`, `Bleed`, `Divider`, `Collage*`): `@dxtmisha/constructor:ui-page-layout-grids-and-galleries.md`
- **Actions, Feedback & Media** (`Button*`, `Chip*`, `Actions`, `Ripple`, `Alert*`, `Badge`, `Avatar`, `Cell`, `Header`, `Anchor`, `Progress*`, `Bullet*`, `Placeholder`, `TextLabel`, `TextDescription`, `Icon`, `Image*`, `CropArea`, `Clock*`): `@dxtmisha/constructor:ui-actions-feedback-content-and-media.md`
- **Forms, Validation & Masks** (`Form`, `Field*`, `Input*`, `Textarea*`, `Select*`, `Checkbox`, `Switch`, `Radio`, `Slider*`, `Dropzone`, `Mask`, `validationCode`, `match`, `v-model`): `@dxtmisha/constructor:ui-forms-inputs-validation-and-masks.md`
- **Navigation, Tabs, Accordions & Pagination** (`Tabs*`, `TabItem`, `SegmentControl*`, `Accordion`, `Breadcrumbs*`, `Navigation*`, `Pagination`, `Carousel*`): `@dxtmisha/constructor:ui-tabs-accordions-navigation-and-pagination.md`
- **Overlays, Menus & Lists** (`Window`, `Modal`, `Dialog`, `ActionSheet`, `Tooltip`, `Snackbar*`, `MotionTransform`, `List*`, `Menu*`): `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md`
- **Data Tables** (`Table*`, `TableFlex*` — sorting, filtering, pagination, sticky headers/columns, lazy rows): `@dxtmisha/constructor:ui-data-tables-sort-filter-and-pagination.md`
- **Scroll & Sticky Controllers** (`Scrollbar`, `HorizontalScroll`, `ScrollSticky`, `Headroom`): `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`
- **Motion, Drag, Selection & SSR Helpers** (`MotionAxis`, `MotionFlip`, `MotionSticky`, `DraggableWrapper`, `SelectableArea`, `ComponentOutlet`, `ClientOnly`, `Dummy`): `@dxtmisha/constructor:ui-motion-drag-selection-and-environment-wrappers.md`
- **Skeleton Loading States** (`Skeleton`, `SkeletonItem`, `is-skeleton`, zero-duplication pattern): `@dxtmisha/functional:ui-skeleton-loading-states.md`

### Cross-Cutting App, A11y & Authoring Guides
- **Vue Component Implementation & Layout Standards**: `@dxtmisha/functional:vue-component-implementation-standards.md`
- **Accessibility (WCAG 2.2 AA, WAI-ARIA, keyboard/focus)**: `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`
- **UI Text Localization & Templates (`TextInclude`, i18n)**: `@dxtmisha/constructor:ui-text-localization-and-templates.md`
- **Vite Plugin, App Setup & Media (`@dxtmisha/d1/plugin`, icons, flags)**: `@dxtmisha/constructor:constructor-vite-vue-ssr-design-system-setup.md`
- **Figma Layout Conversion (`__style.json`, `__preview.svg`)**: `@dxtmisha/constructor:constructor-figma-export-to-vue-layout.md`
- **UI Color, Palette & Opacity Rules**: `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md`
- **Component Scaffolding & `properties.json` Authoring** *(when extending `@dxtmisha/d1` itself)*: `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`, `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`, `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`
