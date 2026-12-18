---
name: constructor-figma-export-to-vue-layout
description: Mandatory workflow and rules for implementing UI layouts from Figma exports (__style.json and __preview.svg) in any UI library built on @dxtmisha/constructor. Use when converting Figma layout files into Vue templates and styles using design system tokens, components, typography classes, icons, and extracted SVG/image assets, and verifying the result against the exported preview or a screenshot.
---

# Implementing Layouts from Figma Exports (`__style.json` + `__preview.svg`)

Rules for working with Figma layout exports (`<dir>/<id>__style.json` and `<dir>/<id>__preview.svg`). The goal is exact layout, token, and graphic fidelity without guessing or inventing UI structure.

> **Project Rules Precedence (Highest Priority):** While implementing layouts, you MUST follow all rules of the active project and target design library (`ai-prompt.md`, `ai-memory.md`, project `ai-resources`). Whenever any project rule overlaps or conflicts with instructions in this document, **the project's rules ALWAYS take precedence**.

> **BLOCKING REQUIREMENT — Inspect BOTH Files and Visually Preview First:**
> - You MUST read `__style.json` **and** visually inspect `__preview.svg` as a rendered image before writing any code (block order, proportions, spacing, icons, logos, photos).
> - **Coding blindly is forbidden**: never implement from `__style.json` alone without viewing the visual preview, and never implement from `__preview.svg` alone without reading tokens and component types from `__style.json`.
> - Visual inspection means viewing the actual rendered picture (open `file://.../__preview.svg` via Chrome DevTools `navigate_page` + `take_screenshot`, or convert to PNG and open with an image viewer) — not merely reading SVG source text. If visual inspection fails, **stop and report to the user**.
> - Before writing layout code, briefly summarize the observed screen structure, key blocks, and graphics.

---

## 1. Export File Structure

### `__style.json`

- `id`, `name`: Frame identifier and name. Width suffixes (e.g. `360+`) indicate the target base viewport width (often mobile-first; `__preview.svg` may be exported at e.g. `375px`).
- `json.document`: Figma node tree (`id`, `name`, `type`, `children`). `TEXT` nodes include `characters` (exact copy) and `style` (`fontSize`, `fontWeight`, `lineHeightPx`, `textDecoration`, `maxLines`, `textTruncation`).
- Flat style map `nodeId -> CSS styles`: `display`, `padding`, `gap`, `align-*`, `flex`, `border`, `border-radius`, `background`, `color`, `font-*`, `opacity`, etc., with token values formatted as `var(--<token>, <fallback>)`.
- Node `type` mapping:

| Node `type` | Meaning | Implementation Target |
| :--- | :--- | :--- |
| `TEXT` | Real text (`characters`) | Exact verbatim text; styled with library typography class (`<design>-font--*`) |
| `INSTANCE` | Design system component instance (`Button`, `Chip`, `Badge`, `Avatar`, `Input`…) | Matching `<Prefix>*` library component (Section 6) |
| `FRAME` / `GROUP` | Layout container | `div` with flex/grid only when it carries layout/visual styles; otherwise omit wrapper |
| `VECTOR` / `BOOLEAN_OPERATION` | Vector graphic (icon, logo, illustration) | Registered library icon (`<Prefix>Icon`) or extracted `.svg` asset |
| `RECTANGLE` (image names like `img`, `Screenshot …`, `user-photo`) | Raster image / photo | `<Prefix>Image` with real asset or neutral placeholder |

### `__preview.svg`

- Visual source of truth for the frame. **All text is converted to `<path>` outlines**, so distinguish text from vector logos strictly via node `type` in `__style.json`.
- SVG `<g id="...">` attributes match Figma node names (`<g id="Header">`, `<g id="Logo">`, etc.), making missing vector assets easy to locate and extract.

---

## 2. Workflow Order

1. Read the project's root rules (`ai-prompt.md`, `ai-memory.md`) and the active design library's `ai-resources` guides (colors, tokens, sizing, typography, responsive mixins, icons), `ai-types.md`, and `@dxtmisha/constructor` `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md`. Project-specific rules always override general guidelines here.
2. **Visually render and inspect `__preview.svg`** and describe what is shown — required before any implementation.
3. **Read `__style.json` in full**: walk `json.document` top-to-bottom and inspect the node style map.
4. Classify each node: library component (`INSTANCE`), text (`TEXT`), graphics (`VECTOR`/`RECTANGLE`), or container (`FRAME`).
5. Translate tokens, graphics, layout, and typography per Sections 3–6.
6. Verify the implemented UI screenshot against `__preview.svg` (Section 7).

---

## 3. Rule 1 — Use Exact Design System Tokens from the Layout

Transfer tokens using the target design system's CSS variable prefix (`--<design>-...`) or `ui.v('?...')` / color mixins per `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md`; never substitute unverified values.

| In Figma (`__style.json`) | In Project CSS / SCSS |
| :--- | :--- |
| `var(--st-content-color, #39444C)` | `var(--<design>-st-content-color)` or `ui.v('?...')` |
| `var(--st-space-inset-2xl, 16px)` | `var(--<design>-st-space-inset-2xl)` or `ui.v('?sys.spacing.md')` |
| `var(--ot-..., <fallback>)` | `var(--<design>-ot-...)` |

Token rules:

1. **Strip fallbacks**: Never copy the fallback value from `var(--token, fallback)` into code.
2. **Verify token existence**: Check every layout token against the active UI library's token definitions (`vars.scss`, `tokens/`, or `ai-resources`). If an exported Figma token does not exist in the library, pick the nearest matching semantic token — never output an undefined CSS variable.
3. **Replace raw pixel dimensions**: Convert raw `gap`, `padding`, or `border-radius` `px` values to the target library's matching spacing/radius tokens (preserving explicit direction tokens like `inline`/`stack` when specified).
4. **Skip export micro-offsets around dividers**: Odd non-token values (e.g. `3px`, `7px`, `11px`, `15px`, fractional `px`) inside `Spacer` / `line` blocks represent dividers or borders — implement them with a clean divider/border, or use the closest standard token if actually a real margin.
5. **Do not duplicate inherited root styles**: Base text color, surface background, and default font inherited from `<design>-main` do not need to be repeated on every node.
6. **Opacity**: Apply opacity from the library's opacity tokens or decoupled `$opacity` mixins (`colorOpacity`, `backgroundOpacity`, etc.), matching exact numeric/token levels (`hover`, `focus`, `disabled`, etc.).
7. **Component & icon sizes**: Map pixel dimensions (e.g. `24x24`, `32x32`, `16x16`) to the target library's semantic `size` prop (`xs`, `sm`, `md`, `lg`, etc.) documented in its sizing guide.
8. **Colors & palettes**: Always use system mixins (`backgroundColor`, `color`, `borderColor`, `palette*`) and tokens — never raw HEX, RGB, `rgba()`, or CSS color shorthands.

---

## 4. Rule 2 — Use Graphics, Icons & Copy Verbatim (Never Invent)

1. **Logos, brand marks, illustrations, payment/social badges are graphics, not text**: If a node is `VECTOR` / `BOOLEAN_OPERATION` / `Logo` (even a stylized wordmark), render it as SVG — never as styled font text.
2. **Registered icons**: Match the child `INSTANCE`/`VECTOR` name against the active library's icon registry (`ai-resources` / icon catalog) and render `<Prefix>Icon` (or `icon` prop). Never invent or swap missing icons with "close enough" alternatives.
3. **Missing vectors — extract from `__preview.svg`**: Find the group by node name (`<g id="Logo">...</g>`), export it to an `.svg` file in project assets (e.g. `src/assets/`), preserve original `viewBox` and aspect ratio, and render via `<Prefix>Image`, `<img>`, or inline SVG.
4. **Vector colors**: For monochrome SVG icons styled with a token fill/color, set `fill="currentColor"` and drive color through the library's color token/mixin; keep multi-color vector fills intact as defined in the SVG.
5. **Photos and images (`RECTANGLE`)**: Use real provided images via `<Prefix>Image`; if missing, render a neutral proportional placeholder without CSS gradient illustrations or emoji stand-ins.
6. **Verbatim text (`characters`)**: Copy text character-for-character (including currency symbols, numeric spacing, and casing) — never paraphrase, translate, or truncate copy. However, if the project has its own rules for text, localization, or formatting (such as translation keys or formatters), strictly follow those project rules.
7. **Omit Figma helper wrappers**: Do not create DOM elements for internal component wrappers (e.g. `icon-container`, `status-container`, `Spacer`, `line-container`, or layers prefixed with `_` / gear symbols).
8. **Accessibility**: Meaningful images/logos require `role="img"` + `aria-label` (or `alt`); decorative vectors require `aria-hidden="true"`.

---

## 5. Rule 3 — Derive Layout Strictly from `__style.json`

1. **Layout comes strictly from `__style.json`**: Follow node order in `json.document` and the style map — never copy unrelated markup structures from stories or demos.
2. **Style translation**:

| Layout CSS in `__style.json` | Implementation |
| :--- | :--- |
| `display: flex; flex-direction: column` | Flex column (`@include ui.flexY` / `@include ui.flexStretchY`) |
| `display: flex` (row) | Flex row (`@include ui.flex` / `@include ui.flexX`) |
| `gap`, `padding` | Target library spacing tokens |
| `align-items`, `justify-content` | Match alignment (or `@include ui.flexCenter` / `@include ui.flexBetween`) |
| `align-self: stretch` | Full width in flex column (implicit by default; omit redundant CSS) |
| `flex: 1 0 0` | `@include ui.flexDynamic` (or `@include ui.flexDynamicText` for wrapping text) |
| Explicit `width` / `height` | Keep only when specified; control library components via `size` prop |
| `border`, `border-radius`, `background` | Use layout tokens & `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` mixins (separate border properties; no color shorthands) |
| `-webkit-line-clamp: N; overflow: hidden` | `@include ui.clamp(N)` (single line: `@include ui.truncate`) |
| `transform: scaleY(-1)` on vectors | Export artifact — omit unless visually required |

3. **Use library components instead of custom HTML/CSS**: Whenever a node is a UI library `INSTANCE`, render the library component with its props (`size`, `palette`, `selected`, `disabled`, `loading`, etc.). Never override internal styles of ready-made UI library components.
4. **No redundant wrappers**: If a `FRAME` / `GROUP` has no padding, gap, background, border, or layout impact, do not emit an extra `div`.
5. **Responsive frames (mobile-first)**: Treat mobile frames (e.g. `360+`) as base styles. Add tablet/desktop adaptations only from corresponding Figma frames using `@include ui.mediaMinWidth(...)` / `@include ui.containerMinWidth(...)` — never invent unprovided desktop layouts.
6. **Dividers**: Represent `Spacer` -> hairline/stroke dividers as border rules or divider components rather than fixed empty spacing blocks.
7. **Component states**: Map `hover`, `selected`, `disabled`, and `loading` variants to component props (or `<Skeleton>` for loading), not ad-hoc state CSS classes.

---

## 6. Finding Matching Library Components (`INSTANCE` & Visual Reuse) & Typography

**Always prioritize finding and reusing an existing library component that matches the block's visual appearance OR usage context** (even if the Figma node is a `FRAME` / `GROUP` rather than an `INSTANCE`) instead of writing custom HTML/CSS from scratch.

### How to Search for Matching Components

1. **Inspect pre-generated visual screenshots (`ai-screenshot/`)**: Open and view the `screenshot-*.webp` component reference sheets listed under `Component Visual References (Screenshots)` in `ai-prompt.md` (located in `<package>/ai-screenshot/` or `node_modules/<package>/ai-screenshot/`). Compare the Figma block's look, spacing, borders, elevation, and layout role directly against the visual gallery.
2. **Read component descriptions & type contracts**: Check `screenshot.json` (when present), `Package Description & Module Overview` in `ai-prompt.md`, `ai-types.md`, and component `ai-resources` / docs to confirm both visual similarity and intended purpose (e.g., picking `Block`, `Surface`, `Cell`, `ListItem`, `Bars`, `Actions`, or `Alert`).
3. **Check rendered HTML/styles by targeted search**: When verifying exact BEM classes, slots, or token configurations for a candidate component, run a text search (by component name or class) in `ai-packages-types/<package-name>/screenshot-code.html` and `screenshot-styles.css` (do **not** read these large files in full; `ai-packages-types/` is in `.gitignore`).

> Only build custom markup/SCSS when no existing component in the visual references or `ai-types.md` covers the element's appearance and behavior.

### Common Figma-to-Library Mapping & Typography

| Figma `INSTANCE` Name Pattern | Target Library Component |
| :--- | :--- |
| `Button`, `_button / sm|md|...` | `<Prefix>Button` (`primary`, `outline`, `size`, etc.) |
| `Chip`, `Chip Group` | `<Prefix>Chip`, `<Prefix>ChipGroup` |
| `Badge`, `_badge / xs|sm|...` | `<Prefix>Badge` (`size`) |
| `Avatar` (+ status dot/badge) | `<Prefix>Avatar` (`badge-dot` / `badge`) |
| `Breadcrumbs`, `Breadcrumb Item` | `<Prefix>Breadcrumbs`, `<Prefix>BreadcrumbItem` |
| `Input`, `input / sm|md|...` | `<Prefix>Input` (`size`) |
| Horizontal card/category strips | `<Prefix>HorizontalScroll` / `<Prefix>Carousel` |
| Multi-column card grids (`Col Group` / `Col`) | `<Prefix>Grid` / `<Prefix>GridItem` (`base`, `sm`, `md`…) |

- Variant/size suffixes (`/ xs`, `/ sm`, `/ md`, `/ lg`) map directly to the component's `size` prop.
- **Typography classes**: Never copy raw `font-size`, `line-height`, `font-weight`, or `letter-spacing` CSS values when the target library provides semantic font classes (e.g. `<design>-font--label--*`, `<design>-font--body--*`, `<design>-font--heading--*`, `<design>-font--display--*`, `<design>-font--strikethrough--*`). Look up exact pairings in the library's typography guide; if a Figma size/line-height pair is absent, pick the nearest standard preset and note the deviation. Handle text truncation (`maxLines`, `textTruncation: ENDING`) via `@include ui.clamp(N)` / `@include ui.truncate`.

---

## 7. Visual Verification & Checklist

Verify the finished page screenshot (taken at the frame's target viewport width, e.g. `375px` via Chrome DevTools) side-by-side against `__preview.svg`:

1. **Both files inspected**: `__preview.svg` visually viewed + layout described, and `__style.json` read completely before coding.
2. **Valid design tokens only**: Exported tokens mapped with target `<design>` prefix without `var(..., fallback)` fallbacks and verified against existing library tokens.
3. **No raw pixel guesswork**: Spacing/radii mapped to library tokens; divider micro-offsets not copied literally.
4. **Accurate graphics & icons**: Logos/graphics rendered as SVG (never text); icons match the library registry or are extracted cleanly from `__preview.svg`.
5. **Real copy & media**: Photos via `<Prefix>Image` or neutral placeholders; `characters` copied verbatim while strictly following any project-specific text or localization rules.
6. **Fidelity to `__style.json` layout**: Flex/grid rules, alignment, and hierarchy come directly from `__style.json` without unneeded wrappers.
7. **Existing components prioritized**: Visually or functionally matching library components (verified via `ai-screenshot/screenshot-*.webp`, descriptions, and `ai-types.md`) are reused for both `INSTANCE` nodes and matching `FRAME` blocks without altering component styles.
8. **System typography & responsive rules**: Typography uses `<design>-font--*` classes; responsive overrides apply only from actual breakpoint frames via `ui.media*` / `ui.container*`.
9. **Screenshot verified**: Rendered browser screenshot matches `__preview.svg` in block order, spacing, colors, icons, and graphics.
