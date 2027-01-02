---
name: d1-vue-ui-component-catalog-and-usage
description: Catalog of @dxtmisha/d1 Vue 3 components (D1Page, D1Grid, D1Block, D1Cell, D1Button, D1Input, D1Table, D1Modal, etc.) with links to usage, props, validation and A11y guides. Use when choosing an existing design-system component or looking up component usage.
---

# Components Catalog (`@dxtmisha/d1`)

Concise index of all `@dxtmisha/d1` components grouped by role. Import from `@dxtmisha/d1` or `@dxtmisha/d1/D1<Name>`, and check `ai-types.md` for full props, slots, and events.

> **Reuse First**: Always compose UI from existing `D1*` components instead of writing custom HTML/CSS equivalents.

---

## 1. Layout & Page Structure

- **`D1Page`**: Top-level page root container (defaults to `<main>`) wrapping primary view content.
- **`D1PageArea`**: Renders the next area level under its parent (`page` → `D1Section`, `section` → `D1Block`, `block` → `D1Group`).
- **`D1PageMain`**: Bare `<main>` landmark that sets the `page` area, without a heading.
- **`D1Footer`**: `<footer>` landmark that sets the `footer` area, optional top divider.
- **`D1Hero`**: First screen of a page: headline, `h1` title, description, action buttons and media on any side or behind the content.
- **`D1FeatureCard`**: Feature or benefit with icon or image, heading, text and optional whole-card link.
- **`D1PricingCard`**: Tariff plan with badge, price, feature list and action buttons.
- **`D1Plate`**: Padded wrapper for a block of content.
- **`D1Area`**: Dynamic slot switcher driven by injected `"area"` context.
- **`D1Container`**: Layout wrapper constraining content width with configurable horizontal alignment.
- **`D1Grid`**: Responsive CSS Grid container (12 columns by default) for multi-column layouts.
- **`D1GridItem`**: Cell unit inside `D1Grid` controlling column spans and alignment.
- **`D1Block`**: Structural container with standardized header, icon, label, caption, and content slots.
- **`D1Section`**: `D1Block` with page-section defaults (`<section>`, `h2` heading).
- **`D1Group`**: `D1Block` with subsection defaults (`h4` heading).
- **`D1Surface`**: Panel container with optional `D1Cell`-based header and default body slot.
- **`D1Panel`**: Padded wrapper for arbitrary content.
- **`D1Bleed`**: Breaks child elements out of parent horizontal padding using negative margins.
- **`D1Divider`**: Semantic horizontal/vertical separator (`role="separator"`).
- **`D1Header`**: Structured header with integrated icon and caption support.
- **`D1Bars`**: Header/toolbar bar for pages, cards, and windows (title, description, actions).
- **`D1Actions`**: Layout container for action button groups in dialogs, cards, or forms.
- **`D1Headroom`**: Header that reacts to scrolling, with `disappears` or `transform-threshold`.
- **`D1HorizontalScroll`**: Horizontal scroll container for galleries, item lists, and tab bars.
- **`D1Scrollbar`**: Custom scroll container with overflow-aware visual border/divider indicators.
- **`D1ScrollSticky`**: Synchronized sticky horizontal scrollbar helper at the bottom of a container/viewport.
- **`D1WidgetGrid`**: Dashboard grid with moving and resizing of widgets.
- **`D1Widget`**: Resizable cell of a `D1WidgetGrid`.
- **`D1ArticleCard`**: News or blog preview card with media, rubric, title, description and byline.
- **`D1ArticleContent`**: Article body rendered from sanitized HTML or a slot.
- **`D1ArticleMeta`**: Author, date, reading time and views line.
- **`D1Figure`**: Image with caption and source.
- **`D1Quote`**: Quotation with author, role and photo.
- **`D1Share`**: Share and copy-link buttons.
- **`D1TableOfContents`**: Anchor list that highlights the current heading.
- **`D1Ticker`**: Running strip of headlines with a pause button.

---

## 2. Buttons, Actions & Selection

- **`D1Button`**: Primary interactive button for actions, navigation, and forms (active/selected/disabled/loading states).
- **`D1ButtonGroup`**: Accessible `role="group"` container for horizontal or vertical `D1Button` sets.
- **`D1Link`**: Text link with icons, `disabled` and `readonly` states.
- **`D1Chip`**: Compact interactive element for selections, filters, attributes, or quick actions.
- **`D1ChipGroup`**: Data-driven wrapper for managing collections of `D1Chip` items.
- **`D1Tag`**: Static status or promo label with dot, icon and close button.
- **`D1SelectionCard`**: Clickable card acting as a radio or checkbox (delivery, payment, plans).
- **`D1Swatch`**: Choice of a product variant (color, texture, size).
- **`D1Quantity`**: Add-to-cart button that expands into a minus and plus stepper.
- **`D1Anchor`**: Heading with a link to itself; scrolls to it by URL hash and can copy the link.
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
- **`D1InputPlace`**: Place search field (country, city, street, address, POI) with map service suggestions.
- **`D1InputAddress`**: Street address field on top of `D1InputPlace` with optional geolocation.
- **`D1InputCountry`**: `D1Select` of countries with flags and search.
- **`D1InputLanguage`**: `D1Select` of languages with flags and search.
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
- **`D1InputFile`**: Field for several files with a drop zone and a file list (add, retry, delete, crop).
- **`D1InputFileItem`**: File queue item showing thumbnail/icon, name, formatted size, and status/actions.
- **`D1Dropzone`**: Drag-and-drop and native file picker area for file uploads.
- **`D1InputFileDropzone`**: Form file upload control combining `D1Dropzone` with field label and messages.
- **`D1InputImage`**: Image upload, resize, and crop input combining `D1Dropzone` and `D1ImageCrop`.

---

## 4. Dates, Time & Calendars

- **`D1InputDate`**: Form date field with a `D1DatePicker` in a popup.
- **`D1DatePicker`**: Date or range panel with header, manual input and confirmation.
- **`D1Calendar`**: Month grid with single or range selection and keyboard navigation.
- **`D1CalendarSelect`**: `D1Calendar` with header controls and month and year choice.
- **`D1CalendarMultiple`**: Several months side by side, or an endless list on mobile.
- **`D1CalendarWeekdays`**: Row of localized weekday names.
- **`D1CalendarItem`**: Day cell of a calendar.
- **`D1CalendarBoard`**: Event board with toolbar and day, week, month and year views.
- **`D1CalendarBoardViews`**: Switcher of the board view.
- **`D1CalendarBoardDay`**: Hourly schedule of one day.
- **`D1CalendarBoardWeek`**: Hourly schedule of a week.
- **`D1CalendarBoardTimeline`**: Hourly timeline behind the day and week views.
- **`D1CalendarBoardMonth`**: Month view with event pills.
- **`D1CalendarBoardYear`**: Twelve months with event dots.
- **`D1CalendarEvent`**: Event pill, marker or timeline card.
- **`D1InputTime`**: Form time field with localized display, popup `D1Window` with `D1TimePicker`, native `required`/`min`/`max` validation, and a hidden canonical value.
- **`D1TimePicker`**: Time selection panel with a `D1ClockInput` time row, AM/PM switch, `D1ClockDial`, keyboard input mode, and confirm/cancel flow. Value is a `HH:mm` or `HH:mm:ss` string.
- **`D1ClockInput`**: Time row with hours, minutes and optional seconds as numeric fields or unit buttons. Sizes `sm`, `md`, `lg` (default, as high as the AM/PM switch). Value is a `HH:mm` or `HH:mm:ss` string.
- **`D1ClockDial`**: Interactive circular clock dial for picking hours, minutes, and seconds.
- **`D1ClockPeriod`**: AM/PM period selector for 12-hour time pickers.

---

## 5. Navigation, Menus & Tabs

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
- **`D1Steps`**: Step progress of a wizard or checkout.
- **`D1Breadcrumbs`**: Semantic `<nav>` breadcrumb trail rendering `D1BreadcrumbItem` steps.
- **`D1BreadcrumbItem`**: Single breadcrumb step (`<a>` link or current `<span aria-current>`).
- **`D1Sidebar`**: Side panel, static or opened over the page depending on the screen.
- **`D1NavigationPanel`**: Left panel with a full and a compact view and nested menus.
- **`D1NavigationList`**: Sidebar/drawer navigation list rendering `D1NavigationItem` entries.
- **`D1NavigationItem`**: Navigation list item tailored for sidebars, drawers, and headers.
- **`D1NavigationRail`**: Vertical navigation rail for sidebars and mini drawers.
- **`D1NavigationRailItem`**: Compact vertical item inside `D1NavigationRail`.
- **`D1Pagination`**: Pagination bar managing pages, row limits, and incremental loading.

---

## 6. Lists, Tables & Data Display

- **`D1Cell`**: Universal structured row/card header container (icon, label, description, caption, trailing).
- **`D1List`**: Core interactive, searchable, hierarchical list engine.
- **`D1ListItem`**: Standardized list/menu row item.
- **`D1ListGroup`**: Collapsible/expandable nested group of list items.
- **`D1ListMenu`**: List-based dropdown/nested navigation menu with `D1Window` positioning.
- **`D1Bullet`**: Semantic `<ul>` bullet list container rendering items from an array or slots.
- **`D1BulletItem`**: Semantic `<li>` bullet list item.
- **`D1Accordion`**: Collapsible disclosure container with smooth height transition via `D1MotionTransform`.
- **`D1Descriptions`**: Key-value list of specifications or order details.
- **`D1Timeline`**: Ordered history of events.
- **`D1CommentList`**: Threaded list of comments with actions.
- **`D1Comment`**: One comment with author, actions and replies.
- **`D1NotificationList`**: Notification feed with a read-all button.
- **`D1NotificationItem`**: One notification, clickable and removable.
- **`D1SocialList`**: Row of social network links.
- **`D1SocialItem`**: One social network link with its icon.
- **`D1Table`**: Semantic HTML `<table>` data table with headers, sorting, and row/cell orchestration.
- **`D1TableRecord`**: `<tr>` row orchestrator mapping column indexes to `D1TableItem` / `D1TableHeaderItem`.
- **`D1TableItem`**: Standard `<td>` table cell with label, description, alignment, and dividers.
- **`D1TableHeaderItem`**: `<th>` header cell with `scope` and built-in `D1Tooltip` support.
- **`D1TableFlex`**: Flexbox-based accessible table (`div[role="table"]`) without native `<table>` elements.
- **`D1TableFlexRecord`**: Flexbox table row (`div[role="row"]`).
- **`D1TableFlexItem`**: Flexbox table cell (`div[role="cell"]`).
- **`D1TableFlexHeaderItem`**: Flexbox table header cell (`div[role="columnheader"]`).
- **`D1TextLabel`**: Utility text/label wrapper with configurable HTML tag.
- **`D1TextDescription`**: Utility textual description wrapper with configurable HTML tag.

---

## 7. Formatted Values

- **`D1FormattedDate`**: Date and time by locale.
- **`D1FormattedNumber`**: Locale-aware inline formatter for numbers and currencies.
- **`D1FormattedPercent`**: Percentage.
- **`D1FormattedUnit`**: Locale-aware inline formatter and converter for measurement units.
- **`D1FormattedPlural`**: Number with the matching plural word.
- **`D1FormattedFileSize`**: File size.
- **`D1FormattedList`**: List joined by the rules of the language.
- **`D1FormattedName`**: Full name in the order of the country.
- **`D1FormattedPhone`**: Phone number by the mask of its country.
- **`D1FormattedGeo`**: Name of a country, language or currency by code.

---

## 8. Commerce

- **`D1Price`**: Current price, old price and discount.
- **`D1Rating`**: Stars, value and number of reviews.
- **`D1ProductCard`**: Product card with media, rating, price and buttons.
- **`D1CartItem`**: Row of a cart or order with quantity and actions.

---

## 9. Charts

- **`D1Chart`**: Chart container that shares data and scales with series, axes, grid, legend and tooltip.
- **`D1ChartAxis`**: X or Y axis labels.
- **`D1ChartGrid`**: Background grid lines.
- **`D1ChartLegend`**: Legend of series.
- **`D1ChartTooltip`**: Values of the focused point.
- **`D1ChartReferenceLine`**: Threshold line with a label.
- **`D1ChartSeriesLine`**: Line or area series.
- **`D1ChartSeriesBar`**: Bar series.
- **`D1ChartSeriesScatter`**: Scatter or bubble series.
- **`D1ChartSeriesRange`**: Range area or confidence band.
- **`D1ChartSeriesHeatmap`**: Heatmap matrix.
- **`D1ChartSeriesCandlestick`**: Financial OHLC candles.
- **`D1ChartSeriesBoxplot`**: Box-and-whisker plot.
- **`D1ChartSeriesWaterfall`**: Cascade chart.
- **`D1ChartSeriesLollipop`**: Lollipop or dumbbell chart.
- **`D1ChartSparkline`**: Compact inline trend line.
- **`D1ChartPieSimple`**: Pie or donut.
- **`D1ChartGaugeSimple`**: Gauge or radial bars.
- **`D1ChartRadarSimple`**: Radar (spider) chart.
- **`D1ChartBarSimple`**: Lightweight proportional bar chart.
- **`D1ChartBulletSimple`**: Actual-versus-target KPI bar.
- **`D1ChartStackedSimple`**: Single 100% stacked bar.
- **`D1ChartFunnelSimple`**: Conversion funnel.
- **`D1ChartTreemapSimple`**: Treemap.

---

## 10. Chat

- **`D1Chat`**: Chat screen for AI assistants and live operators.
- **`D1ChatMessage`**: One message with quotes, attachments, choices, streaming state and actions.
- **`D1ChatComposer`**: Message input with attachments, quotes and send or stop button.
- **`D1ChatChoices`**: Question with answer options (single, multiple, confirm, custom).
- **`D1ChatQuote`**: Quoted message.
- **`D1ChatList`**: List of conversations with unread counters and selection.
- **`D1ChatListItem`**: One conversation row with avatar, preview and time.
- **`D1ChatReactions`**: Reaction chips with an add button.
- **`D1ChatDivider`**: Date or unread separator in a message list.

---

## 11. Maps

- **`D1Map`**: Interactive map.
- **`D1MapControls`**: Toolbar of map controls.
- **`D1MapControlZoom`**: Zoom buttons.
- **`D1MapControlGeolocation`**: Button that finds the user position.
- **`D1MapControlMapType`**: Switcher of the map layer.
- **`D1MapControlScale`**: Scale bar.
- **`D1MapControlSearch`**: Place search on the map.
- **`D1MapMarker`**: Marker inside `D1Map`.
- **`D1MapOverlay`**: Line, polygon or circle inside `D1Map`.

---

## 12. Overlays, Feedback & Status

- **`D1Window`**: Core floating container orchestration for modals, popups, dropdowns, and cards (positioning & collision).
- **`D1Modal`**: Centered modal dialog wrapper over `D1Window`.
- **`D1Dialog`**: Standardized modal for alerts, confirmations, and status messages (extends `D1Modal`).
- **`D1Drawer`**: Side or edge panel opened over the page.
- **`D1ActionSheet`**: Bottom sheet that closes by a swipe.
- **`D1Tooltip`**: Short hint on hover or focus.
- **`D1Arrow`**: Directional callout pointer connecting a floating `D1Window`/`D1Tooltip` to its anchor.
- **`D1Alert`**: Contextual alert/notification banner with title, description, icon, and actions.
- **`D1AlertLink`**: Inline link styled specifically for `D1Alert` banners.
- **`D1Snackbar`**: Toast notification queue manager.
- **`D1SnackbarItem`**: Single toast notification item inside `D1Snackbar`.
- **`D1Badge`**: Small status, count, or tag indicator typically anchored to a corner.
- **`D1Progress`**: Linear or circular loading/determinate progress indicator.
- **`D1ProgressBar`**: Segmented linear progress bar with labels and active segments.
- **`D1Skeleton`**: Turns on placeholder classes for its whole subtree with `active`.
- **`D1SkeletonItem`**: Ready placeholder block for places without an own `is-skeleton`.
- **`D1Placeholder`**: Empty state, warning, or error boundary illustration/message block.
- **`D1Result`**: Outcome screen (success, error, warning, info, empty).
- **`D1Dummy`**: Empty wrapper that renders only its slot, where a component is required.

---

## 13. Media & Avatars

- **`D1Icon`**: Vector icon orchestrator rendering icons, images, and flags via `D1Image`.
- **`D1Image`**: Universal media renderer for images, Material icons, country flags, binary buffers, and PDFs.
- **`D1ImageZoom`**: Zoom and pan of one picture.
- **`D1ImageCrop`**: Interactive image cropper pairing `D1Image` with `D1CropArea`.
- **`D1CropArea`**: Percentage-based rectangular crop/focal region overlay.
- **`D1Gallery`**: Full-screen image viewer with zoom.
- **`D1GalleryThumbnails`**: Thumbnail strip of a gallery.
- **`D1Video`**: Video player for a file or a provider.
- **`D1Avatar`**: User/contact/brand avatar with rounded shape and dynamic fallback initials.
- **`D1Collage`**: Responsive photo gallery / Bento grid media container.
- **`D1CollageItem`**: Composite media card inside `D1Collage`.
- **`D1CollageBar`**: Caption/action bar overlay for collage and media items.
- **`D1CardMedia`**: Card picture or carousel with badges and actions.
- **`D1Carousel`**: Carousel with one slide per view, scroll snap and optional autoplay.
- **`D1CarouselMultiple`**: Carousel with several slides per view.
- **`D1CarouselItem`**: Individual slide item with image and scroll-snap alignment.
- **`D1CarouselPagination`**: Indicator and navigation bar for carousels/slideshows.
- **`D1CarouselPaginationItem`**: Individual `<button>` tab indicator inside `D1CarouselPagination`.

---

## 14. Motion & Utilities

- **`D1MotionAxis`**: X/Y/Z axis transition container for multi-step wizards and slides.
- **`D1MotionFade`**: Fade-through transition between slides.
- **`D1MotionFlip`**: FLIP layout animation wrapper for position/dimension transitions.
- **`D1MotionScroll`**: Infinite scroll in both directions.
- **`D1MotionSticky`**: Scroll-offset sticky state transition utility.
- **`D1MotionTransform`**: Unified open/close/collapse motion engine for windows, dropdowns, and accordions.
- **`D1ClientOnly`**: Renders children strictly on the client side (SSR-safe wrapper).
- **`D1ComponentOutlet`**: Dynamic component renderer resolving registered components from `ComponentStorage` by key.

---

## 15. Detailed Usage & Architecture Guides (`@dxtmisha/constructor/ai-resources/`)

All `D1*` components are built on `@dxtmisha/constructor`. For detailed examples, props patterns, validation, slots, and cross-cutting rules, read the corresponding guide in `@dxtmisha/constructor/ai-resources/`:

### Component Usage & Pattern Guides
- **Layout, grids, dashboards and collages**: `@dxtmisha/constructor:ui-page-layout-grids-and-galleries.md`. Behaviour — `@dxtmisha/constructor:constructor-page-layout-mechanics.md`.
- **Actions, feedback, content, media, commerce, formatted values**: `@dxtmisha/constructor:ui-actions-feedback-content-and-media.md`. Behaviour — `@dxtmisha/constructor:constructor-actions-feedback-content-and-media-mechanics.md`.
- **Forms, validation and masks**: `@dxtmisha/constructor:ui-forms-inputs-validation-and-masks.md`. Behaviour — `@dxtmisha/constructor:constructor-forms-mechanics.md`.
- **Dates, time and event board**: `@dxtmisha/constructor:ui-calendar-date-and-time.md`. Behaviour — `@dxtmisha/constructor:constructor-calendar-mechanics.md`.
- **Navigation, tabs, steps, pagination, carousels**: `@dxtmisha/constructor:ui-tabs-accordions-navigation-and-pagination.md`. Behaviour — `@dxtmisha/constructor:constructor-navigation-mechanics.md`.
- **Overlays, menus and lists**: `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md`. Behaviour — `@dxtmisha/constructor:constructor-overlays-menus-and-list-mechanics.md`.
- **Data tables and `Cell`**: `@dxtmisha/constructor:ui-data-tables-sort-filter-and-pagination.md`. Behaviour — `@dxtmisha/constructor:constructor-tables-mechanics.md`.
- **Charts**: `@dxtmisha/constructor:ui-charts-and-graphs.md`. Behaviour — `@dxtmisha/constructor:constructor-charts-mechanics.md`.
- **Chat**: `@dxtmisha/constructor:ui-chat.md`. Behaviour — `@dxtmisha/constructor:constructor-chat-mechanics.md`.
- **Maps**: `@dxtmisha/constructor:ui-maps.md`. Behaviour — `@dxtmisha/constructor:constructor-maps-mechanics.md`.
- **Scroll and sticky**: `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`. Behaviour — `@dxtmisha/constructor:constructor-scroll-and-sticky-mechanics.md`.
- **Motion, drag, selection, SSR helpers**: `@dxtmisha/constructor:ui-motion-drag-selection-and-environment-wrappers.md`. Behaviour — `@dxtmisha/constructor:constructor-motion-drag-selection-mechanics.md`.
- **Skeleton loading**: `@dxtmisha/functional:ui-skeleton-loading-states.md`.

### Cross-Cutting App, A11y & Authoring Guides
- **Vue Component Implementation & Layout Standards**: `@dxtmisha/functional:vue-component-implementation-standards.md`
- **Accessibility (WCAG 2.2 AA, WAI-ARIA, keyboard/focus)**: `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`
- **UI Text Localization & Templates (`TextInclude`, i18n)**: `@dxtmisha/constructor:ui-text-localization-and-templates.md`
- **Vite Plugin, App Setup & Media (`@dxtmisha/d1/plugin`, icons, flags)**: `@dxtmisha/constructor:constructor-vite-vue-ssr-design-system-setup.md`
- **Figma Layout Conversion (`__style.json`, `__preview.svg`)**: `@dxtmisha/constructor:constructor-figma-export-to-vue-layout.md`
- **UI Color, Palette & Opacity Rules**: `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md`
- **Component Scaffolding & `properties.json` Authoring** *(when extending `@dxtmisha/d1` itself)*: `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`, `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`, `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`
