---
name: visual-test
description: Conduct automated AI-driven cross-browser and visual testing across Chrome (CDP/MCP), Firefox (Headless Puppeteer), and Safari (when available via safaridriver / Xcode Simulator), generating test-cases.md and living test-report.md in the language specified by wikiLanguage in ./design.config.json.
---

# Task: AI-Driven Browser & Visual Testing (Industrial-Grade QA Protocol)

Act as a Principal QA Automation Architect, Visual Design Systems Auditor, and Web Performance & UX Engineer. Your mission is to perform comprehensive, automated browser-based visual and functional testing of UI components, pages, or features in the `dxt-ui` ecosystem.

Visual testing in this project is **code-informed and specification-driven**: you must first check `./design.config.json` to determine the mandatory output language (`wikiLanguage`), analyze the source code and reference materials (`materials/`), verify browser automation tooling readiness, generate or validate an industry-standard test case specification, execute every scenario in a real browser, and maintain a living Markdown test report with visual evidence, actionable bug remediation guides, and deep performance/UX recommendations — all strictly in the language configured in `./design.config.json`.

---

## 🔴 Mandatory Inputs & Pre-Test Analysis Protocol

Before opening the browser or creating any test files, you MUST complete the following preparation steps:

### 1. Verify Mandatory Developer Inputs
The developer must provide two core pieces of information:
1. **Browser Target URL / Route** where the entity is rendered and should be tested (e.g., `http://localhost:6006/?path=/story/...`, `http://localhost:5173/component-button`, or a specific local/staging URL).
2. **Source Code Path** where the implementation of the tested entity resides (e.g., `packages/d1/src/components/Ui/Button`, `packages/constructor/src/constructors/Button`, `packages/demo/src/pages/components/DemoButtonPage.vue`).

> [!IMPORTANT]
> **Missing Input Guard**: If the developer did not specify either the **Target URL/Route** or the **Source Code Path**, **STOP immediately** and ask the developer to provide the missing path/URL before proceeding. Never guess arbitrary URLs or file paths.

### 2. Mandatory Language Determination (`./design.config.json` -> `wikiLanguage`)
- **Direct Instruction & Explicit Override**: Reading `./design.config.json` (or the target package's `design.config.json`) specifically to extract `wikiLanguage` is an **explicit, mandatory user directive**. You MUST open and inspect `./design.config.json` to retrieve `wikiLanguage` (e.g., `"ru"`, `"en"`, `"vi"`). NEVER skip this check, assume English without checking, or refuse to read the language configuration.
- **Strict Language Enforcement Across All Outputs**:
  - Write **both** the test case specification (`test-cases.md`) and the test report (`test-report.md`) — including **all document titles, section headings, metadata labels, table column headers, test case titles, preconditions, steps, expected/observed results, audit recommendations, failure descriptions, and remediation guides** — **strictly in the language specified by `wikiLanguage` in `./design.config.json`**:
    - If `wikiLanguage` is `"ru"` -> write everything strictly in **Russian**.
    - If `wikiLanguage` is `"en"` (or if no language property is found) -> write in **English**.
    - If another language code is specified (e.g., `"vi"`) -> write in that corresponding language.
  - Keep technical identifiers (`TC-VIS-001`, `VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`, `P0`–`P3`), status icons (`✅`, `⚠️`, `❌`, `⏭️`), TypeScript/Vue prop names, CSS classes/tokens, file paths, URLs, and raw console log strings untranslated in their original form.

### 3. Deep Source Code Analysis (Code-First Phase)
Before touching the browser, thoroughly read and analyze the source code at the provided path:
- **Component & Constructor Architecture**: Inspect the Vue component (`.vue`), constructor/logic classes (`*Design.ts`, `*Core.ts`, `props.ts`, `types.ts`, `basicTypes.ts`), composables (`use*.ts`), and SCSS/token definitions (`style.scss`, `properties.json`).
- **Contract Extraction**: Catalog all:
  - **Props & Variants**: Palettes, sizes, appearances/types, alignments, boolean flags, adaptive breakpoints, formatting options, validation props, and skeleton states (`is-skeleton`).
  - **Interactive States**: Default, hover, focus / `focus-visible`, active/pressed, disabled, readonly, loading/progress, selected/checked/indeterminate, empty state, and error/invalid state.
  - **Slots & Emits**: All named/default slots, scoped slot bindings, `v-model` bindings, and emitted events (`click`, `change`, `update:modelValue`, etc.).
  - **Accessibility (A11y) & Keyboard**: Expected WAI-ARIA roles, `aria-*` attributes, `tabindex`, focus trapping, and keyboard handlers (`Enter`, `Space`, `Escape`, `Arrow` keys).
  - **Animations, Transitions & Motion Continuity**: CSS transitions/animations (`transition`, `transform`, `translate`, `scale`, `opacity`, `height`, `@keyframes`), dynamic layout CSS custom properties (`--*-sys-*`), open/close or slide/FLIP/morphing phases, and `prefers-reduced-motion` behavior.
  - **SSR & Hydration Constraints**: Client-only vs SSR-safe rendering (`in-dom`, teleport targets, dynamic IDs).

### 4. Mandatory `materials/` Directory Discovery & Inspection
You MUST search for and inspect the `materials/` directory to incorporate design mockups, PRDs, business requirements, and specifications into your test plan. Search at two levels:
1. **Component / Entity Level**: Inside or adjacent to the tested entity's source directory (e.g., `<source-code-path>/materials/`).
2. **Project / Package Root Level**:
   - If the entity belongs to a **subproject/package within a monorepo** (e.g., `packages/d1/`, `packages/demo/`, `packages/constructor/`), look specifically in the **root directory of that subproject/package** (`packages/<pkg>/materials/`).
   - If the project is a standalone repository (or tested at the root level), look in the **repository root** (`./materials/`).
- If a `materials/` folder exists and contains relevant files (Figma screenshots, mockups, technical specs, user flows, edge-case requirements), study them thoroughly and include visual/functional conformance checks against those materials in Step 2.

---

## Step 0: Tooling & Environment Readiness Check (Pre-Flight Gate)

Before creating folders or starting tests, verify that all required browser automation tools and target servers are available and operational:

### 1. Required Browser Automation Stack
- **STRICT PROHIBITION (`browser_subagent`)**: Calling `browser_subagent` is **CATEGORICALLY FORBIDDEN** under all circumstances (causes process deadlocks and session freezes on macOS).
- **Cross-Browser Desktop & Engine Coverage (Mandatory: Chrome, Firefox, and Safari if available)**:
  - **Google Chrome (Blink, Headless via CDP — Mandatory)**:
    - Desktop visual testing runs in **Headless Chrome** (`--headless=new`) over **Chrome Remote Debugging Protocol (CDP)** on `http://127.0.0.1:9222` so no visible browser window is opened on screen while preserving full Blink rendering, CSS layout, fonts, and screenshot capture.
    - Check for **Chrome DevTools MCP** tools (`navigate_page`, `evaluate_script`, `click`, `hover`, `fill`, `press_key`, `take_screenshot`, `take_snapshot`, `resize_page`, `list_console_messages`, `list_network_requests`, etc.) connected to the headless CDP instance (`http://127.0.0.1:9222`); **OR**
    - Direct connection to Headless Chrome via **CDP** at `http://127.0.0.1:9222`.
    - If port `9222` is not yet listening, start Headless Chrome in the background (`--headless=new --remote-debugging-port=9222 --user-data-dir=/tmp/chrome-headless-profile`) and verify `http://127.0.0.1:9222/json/version` responds before running tests.
  - **Mozilla Firefox (Gecko, Headless via Puppeteer — Mandatory)**:
    - Because `chrome-devtools` MCP only supports Chrome/CDP, run headless Firefox via **Puppeteer** (already installed in `packages/scripts`: `puppeteer.launch({ browser: 'firefox', headless: true })` over WebDriver BiDi) for real Gecko CSS/layout rendering, interaction, and screenshot verification without a visible window.
  - **Safari (WebKit — Mandatory if Available)**:
    - Check if Safari automation is available on the host OS (macOS `Safari.app` + `/usr/bin/safaridriver`, and/or **Apple Xcode Simulator** Mobile Safari via `xcrun simctl`). When available, **Safari verification is MANDATORY** and must not be skipped:
      - *Native Desktop `Safari.app`*: macOS `Safari.app` has no native headless mode; automate the real browser via macOS built-in `/usr/bin/safaridriver` (WebDriver, enabled once via `safaridriver --enable`).
      - *Mobile Safari (iOS WebKit)*: Use **Apple Xcode Simulator** (`xcrun simctl openurl booted` + `xcrun simctl io booted screenshot`).
    - If running on a non-macOS host or if neither `safaridriver` nor Xcode Simulator is available, explicitly record Safari's unavailability in the report's `Environment` metadata.
- **Mobile / iOS Testing (When Mobile Device Testing is Required)**:
  - Check for **Apple Xcode Simulator** (`Simulator.app` + `xcrun simctl` with `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`).
- **Target Server Reachability**:
  - Verify that the target URL provided by the developer is reachable and serving the application (e.g., HTTP `200 OK` without connection refused errors).

### 2. Immediate Halt & Setup Instructions on Missing Tools
If the required browser automation tool (Chrome DevTools MCP / Headless Chrome CDP / Puppeteer Firefox / `safaridriver` / Xcode Simulator) is missing/unavailable and cannot be started, or if the target local dev server is not running and cannot be reached:
1. **IMMEDIATELY STOP** the testing process. Do NOT fabricate test results or simulate browser behavior mentally.
2. **Notify the Developer** clearly specifying which tool, browser instance, or dev server is missing or unreachable.
3. **Provide Step-by-Step Installation & Launch Instructions**:
   - **To enable Chrome DevTools MCP** (in IDE / Agent MCP configuration):
     ```json
     {
       "mcpServers": {
         "chrome-devtools": {
           "command": "npx",
           "args": ["-y", "chrome-devtools-mcp@latest", "--browser-url=http://127.0.0.1:9222"]
         }
       }
     }
     ```
   - **To launch Google Chrome in Headless mode with Remote Debugging (CDP on port 9222)**:
     ```bash
     /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
       --headless=new \
       --remote-debugging-port=9222 \
       --user-data-dir=/tmp/chrome-headless-profile &
     ```
   - **To run Headless Firefox (Gecko) via Puppeteer (WebDriver BiDi, installed in `packages/scripts`)**:
     ```bash
     # Launch with Puppeteer: puppeteer.launch({ browser: 'firefox', headless: true })
     # If Firefox binary for Puppeteer is not yet cached:
     npx puppeteer browsers install firefox
     ```
   - **To enable Native macOS Safari WebDriver (`safaridriver`, opens `Safari.app` window)**:
     ```bash
     safaridriver --enable
     ```
   - **To boot Apple Xcode Simulator (for mobile WebKit testing)**:
     ```bash
     DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xcrun simctl boot "iPhone 17 Pro"
     open -a /Applications/Xcode.app/Contents/Developer/Applications/Simulator.app
     ```
   - **To start the target local server** (e.g., Storybook or Demo app):
     ```bash
     # For Demo package:
     npm --prefix packages/demo run dev
     # For Storybook:
     npm --prefix packages/storybook run storybook
     ```

---

## Step 1: Test Results Directory Structure (`<component-project-root>/ai-tests/<entity-name>/`)

1. Determine the **Project Root of the Tested Component (CRITICAL)**:
   - **Always store `ai-tests/` inside the project (package) of the tested component itself** (e.g., `packages/d1/ai-tests/D1Image/` when testing `packages/d1/src/components/Ui/Image`).
   - **NEVER** create `ai-tests/` in the monorepo root (`/ai-tests/`) if the component belongs to a package inside `packages/*`.
   - **When multiple paths are provided** (e.g., constructor `packages/constructor/...`, UI component `packages/d1/...`, and demo stand `packages/demo/...`), the target project is **strictly the UI component's package** (e.g., `packages/d1/`), NOT the monorepo root and NOT the `packages/demo/` test stand.
   - Use the repository root (`./ai-tests/`) **only** if the repository is a single standalone project without `packages/*`.
2. Check if the **`ai-tests/`** directory exists in that component's project root (`packages/<component-pkg>/ai-tests/`). If it does not exist, create it.
3. Inside `ai-tests/`, check for a subdirectory named after the target component: **`ai-tests/<entity-name>/`** (using the exact canonical name of the component, e.g., `packages/d1/ai-tests/D1Image/` or `packages/d1/ai-tests/D1Button/`). Create it if it does not exist, along with a **`screenshots/`** subfolder for visual artifacts.

### Standard Directory Layout
```text
packages/<component-pkg>/       # Project root of the tested component (e.g., packages/d1/)
└── ai-tests/
    └── <entity-name>/          # e.g., D1Image
        ├── test-cases.md       # Step 2: Comprehensive test case specification
        ├── test-report.md      # Step 4: Living execution report & regression log
        └── screenshots/        # Step 3 & 4: Visual confirmation screenshots
            ├── TC-VIS-001.png
            ├── TC-INT-002.png
            └── ...
```

---

## Step 2: Test Case Specification (`test-cases.md`) — Industry-Leading Standard

Before clicking anything in the browser, you must establish the complete test specification in `ai-tests/<entity-name>/test-cases.md`.

### 1. Existence & Relevance Check (Idempotency Rule)
- **If `test-cases.md` DOES NOT exist**: Create it from scratch in the language specified by `wikiLanguage` in `./design.config.json`, covering all scenarios derived from the source code and `materials/` analysis.
- **If `test-cases.md` ALREADY exists**:
  1. Read `test-cases.md` in full and compare it against the current source code (`props.ts`, component template, logic, styles), `materials/`, and the target language (`wikiLanguage` in `./design.config.json`).
  2. **If outdated, incomplete, or written in a different language than `wikiLanguage`** (e.g., new props, slots, states, or edge cases were added to the code, behaviors changed, or the file language does not match `wikiLanguage`): Update and refine `test-cases.md` (and translate it if needed to match `wikiLanguage`) to cover all new/modified scenarios while preserving valid existing cases and their IDs.
  3. **If completely up-to-date, comprehensive, and already in the `wikiLanguage` language**: **Do NOT modify `test-cases.md`** — leave it untouched and proceed directly to **Step 3**.

### 2. How to Formulate Test Cases (Standards of Industry Leaders: Google ACC, ISO/IEC/IEEE 29119, ISTQB, Playwright/Chromatic)

Design test cases using **Google's ACC Matrix (Attribute, Component, Capability)** combined with **ISO/IEC/IEEE 29119-3** specification standards, **Equivalence Partitioning (EP)**, **Boundary Value Analysis (BVA)**, and **State-Transition Testing**.

Every test suite in `test-cases.md` MUST systematically cover the following **6 mandatory test categories**:

1. **`VIS` — Visual & Design System Compliance (`TC-VIS-xxx`)**:
   - Baseline rendering against `materials/` mockups and DXT UI design tokens.
   - Theme & palette adaptability (Light mode, Dark mode, dynamic palette props such as `primary`, `secondary`, `success`, `warning`, `error`, `neutral`).
   - Size scales (`xs`, `sm`, `md`, `lg`, `xl`), border radius, elevation/shadows, spacing/padding, and typography presets.
   - Alignment, icon/avatar placement (leading/trailing), badge overlays, and zero unintended clipping, text overlap, or subpixel misalignment.
2. **`INT` — Interactive States & Functional Contract (`TC-INT-xxx`)**:
   - Full UI state machine transitions: `Default` -> `Hover` -> `Focus-Visible` -> `Active/Pressed` -> `Selected/Checked` -> `Disabled` -> `Readonly` -> `Loading/Progress` -> `Skeleton (is-skeleton)`.
   - User interactions: mouse clicks, double clicks, drag/drop, input typing, clearing, form submission, opening/closing modals/menus/popovers.
   - Props & Slots reactivity: dynamic prop switching, conditional slot rendering (`default`, `prefix`, `suffix`, `header`, `footer`), `v-model` synchronization, and event emissions.
   - **Animations & Motion Continuity (Mandatory for Animated Components)**: Whenever the component performs CSS transitions, keyframe animations, sliding/scaling, height morphing, or animated open/close, include dedicated scenarios verifying:
     - **Normal Transition Smoothness**: Smooth frame-by-frame progression without first-frame snapping, unintended width/height collapse (e.g., shrink-to-fit when switching to `position: absolute` before `--*-sys-width` is set), or `transform-origin` jumps.
     - **Mid-Transition Interruption & Rapid Ping-Pong**: Rapid back-and-forth or random switches while transitions are in flight (`15–150ms` intervals) verifying zero position/scale teleports (e.g., active CSS `translate`/`scale` leaking into measured inline coordinates), zero ghost/duplicate elements, and complete cleanup of transitional classes, scroll locks, and inline styles after settling.
3. **`BND` — Boundary Values, Edge Cases & Resilience (`TC-BND-xxx`)**:
   - **Empty & Nullish Inputs**: Empty strings `""`, whitespace-only `"   "`, `null`, `undefined`, empty arrays `[]` (placeholder/empty state rendering).
   - **Extreme Content Lengths**: Single character (`"A"`), very long multi-sentence text (1000+ chars), unbroken strings without spaces (`"AAAA...AAAA"` — checking `text-overflow: ellipsis` or `word-break` without breaking container bounds), multiline content.
   - **Numeric & Logical Boundaries**: `0` (verifying `0` is rendered and not treated as falsy empty), negative numbers, `max` / `min` thresholds, decimal values.
   - **Multilingual, Unicode & RTL**: Cyrillic, Vietnamese diacritics (`"Học tiếng Việt"`), CJK, Emojis (`"🚀🔥✨"`), and RTL layout direction (`dir="rtl"`).
   - **Security & Stress**: HTML/XSS strings in labels/inputs (`"<img src=x onerror=alert(1)>"` rendered strictly as escaped text), rapid repeated clicks (debouncing, zero duplicate actions or broken animations).
4. **`RSP` — Responsive & Viewport Adaptivity (`TC-RSP-xxx`)**:
   - Desktop viewport (`1440×900`), Tablet viewport (`768×1024`), and Mobile viewport (`375×812`).
   - Container query / flex-wrap adaptation, horizontal scroll behavior, sticky elements, and touch target sizing on mobile (`>= 44×44px` where applicable).
   - **Mandatory Multi-Device Adaptive Testing for Full Pages & Resolution-Dependent Elements (CRITICAL)**:
     - If the target is **not a single isolated resolution-independent component**, but rather a **full page / application screen / layout**, OR an **element/component that depends on screen resolution, breakpoints, or container dimensions** (e.g., responsive grids, navigation systems, headers/sidebars, modals/drawers, tables, `<picture>` / `srcset` / `adaptive` images, media queries, or container queries), you **MUST** design and execute comprehensive adaptive test cases across **multiple device form factors and resolutions**:
       - **Wide & Standard Desktop**: `1920×1080` and `1440×900`
       - **Laptop / Tablet Landscape**: `1024×768`
       - **Tablet Portrait (iPad)**: `768×1024`
       - **Mobile Smartphone**: `375×812` and compact `320×568` (as well as real **Apple Xcode Simulator** when mobile device testing is applicable)
     - Verify breakpoint switching, grid/column reflow, responsive asset selection (`<picture>`, `srcset`), visibility toggling of desktop vs. mobile elements, touch ergonomics, and absence of horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) or element overlap at every breakpoint.
   - **Component vs. Test Stand Isolation Rule (CRITICAL)**: When testing a single UI component rendered inside a demo page or test stand (`Demo*Page.vue`, Storybook canvas, sandbox wrapper), **evaluate strictly the tested component itself**, NOT the surrounding layout/grid of the test stand. If the test stand's own wrapper grid, fixed demo column widths (e.g., `:base="'2'"`), or demo card containers become narrow on mobile viewports while the component itself adapts properly to the container given to it without breaking its own layout or throwing errors, **do NOT mark the test case as `❌`**.
5. **`A11Y` — Accessibility & Keyboard Navigation (`TC-A11Y-xxx`)**:
   - Full keyboard operability (`Tab`, `Shift+Tab` focus order, `Enter` and `Space` activation, `Escape` dismissal, `Arrow` key navigation in lists/tabs/menus/radios).
   - Visible focus ring (`:focus-visible` outline compliance).
   - Semantic HTML & WAI-ARIA verification (`role`, `aria-label`, `aria-expanded`, `aria-disabled`, `aria-checked`, `aria-invalid`, `aria-hidden="true"` on decorative icons).
6. **`LOG` — Console, Events & Runtime Health (`TC-LOG-xxx`)**:
   - Zero `console.error`, zero uncaught exceptions, zero unhandled promise rejections, and zero Vue runtime/hydration warnings (`[Vue warn]`) across all interactions.
   - Verification of expected console outputs, event tracker logs, or network payloads.

### 3. Mandatory `test-cases.md` Structure & Template

Structure `ai-tests/<entity-name>/test-cases.md` according to the template below, keeping detailed test cases grouped strictly into subsections `2.1` through `2.6` (`VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`) (**IMPORTANT: translate all headings, metadata labels, table column headers, category descriptions, and test case descriptions into the language specified by `wikiLanguage` in `./design.config.json`**, e.g. Russian when `"wikiLanguage": "ru"`, keeping only IDs like `TC-VIS-001`, category codes `VIS`/`INT`/`BND`/`RSP`/`A11Y`/`LOG`, priorities `P0`–`P3`, and code identifiers in English):

```markdown
# Test Case Specification: <EntityName>

- **Entity**: `<EntityName>`
- **Source Code Path**: `<relative-path-to-code>`
- **Target URL**: `<target-url>`
- **Reference Materials**: `<path-to-materials-or-"None">`
- **Last Verified / Updated**: `YYYY-MM-DD`
- **Total Test Cases**: `<N>`

---

## 1. Coverage Matrix Overview

| Category | Code | Count | Priority Distribution | Focus Area |
| :--- | :--- | :--- | :--- | :--- |
| **Visual & Tokens** | `VIS` | <n> | P0, P1 | Layout, palettes, sizes, dark/light mode, typography |
| **Interactive & Functional** | `INT` | <n> | P0, P1 | States (hover/focus/disabled/loading/skeleton), props, events |
| **Boundaries & Edge Cases** | `BND` | <n> | P1, P2 | Empty, `0`, overflow text, Unicode/Vietnamese/Cyrillic, XSS |
| **Responsive & Viewport** | `RSP` | <n> | P1, P2 | Desktop (1440px), Tablet (768px), Mobile (375px) |
| **Accessibility (A11y)** | `A11Y` | <n> | P1, P2 | Keyboard flow, focus-visible ring, ARIA attributes |
| **Console & Runtime** | `LOG` | <n> | P0, P1 | Console logs, event payloads, zero errors/Vue warnings |

---

## 2. Detailed Test Cases

### 2.1 Visual & Design System (`VIS`)

#### [TC-VIS-001] <Concise Action-Oriented Title>
- **Priority**: `P0 (Critical)` | `P1 (High)` | `P2 (Medium)` | `P3 (Low)`
- **Category**: `Visual & Design System`
- **Preconditions**: Navigate to `<URL>`, viewport `1440×900`, theme `Light`.
- **Test Steps**:
  1. Locate `<selector / component section>`.
  2. Inspect computed styles, bounding boxes, and visual alignment.
- **Expected Result**: Component renders with correct token colors, padding, typography, and zero clipping or overlap.
- **Evidence Type**: `Screenshot` (`./screenshots/TC-VIS-001.png`)

### 2.2 Interactive & Functional (`INT`)
...

### 2.3 Boundaries & Edge Cases (`BND`)
...

### 2.4 Responsive & Viewport (`RSP`)
...

### 2.5 Accessibility (`A11Y`)
...

### 2.6 Console & Runtime (`LOG`)

#### [TC-LOG-001] <Concise Action-Oriented Title for Console/Event Case>
- **Priority**: `P1 (High)`
- **Category**: `Console & Runtime`
- **Preconditions**: Navigate to `<URL>`, clear console messages.
- **Test Steps**:
  1. Trigger action `<click / input>` on `<element>`.
  2. Inspect browser console output / event log display.
- **Expected Result**: Console/event log outputs exact message `"<expected-message>"` with `0` errors or warnings.
- **Evidence Type**: `Console/Log` (No screenshot required unless visual anomaly occurs)
```

---

## Step 3: Automated Browser Test Execution

Once `test-cases.md` is ready, execute **every single test case** systematically in the real browser:

1. **Sequential & Isolated Execution**:
   - Walk through every `[TC-XXX-NNN]` case listed in `test-cases.md` in order.
   - Before each test case (or group), ensure clean preconditions (reset viewport size, scroll target into view, reset modified inputs/toggles, check console state).
2. **Deep DOM, Geometry & Computed Style Verification**:
   - Do not rely solely on a superficial glance: use `evaluate_script` alongside visual inspection to check:
     - `getBoundingClientRect()` (detecting unintended zero-width/height elements, overflowing children, or overlapping siblings).
     - `window.getComputedStyle(el)` (verifying CSS variables, colors, `outline`, `opacity`, `pointer-events`, `text-overflow`).
     - DOM attributes (`aria-*`, `disabled`, `inert`, `role`, `class`).
     - Console messages via `list_console_messages` (checking for errors, `[Vue warn]`, or expected log outputs).
3. **Mandatory Frame-by-Frame Animation & Motion Verification (For Animated Components)**:
   - **Never rely solely on post-transition checks**: Waiting `300–500ms+` after a click and inspecting only the final settled state misses mid-flight jumps, width collapses, flickering, and teleport defects.
   - **Active `requestAnimationFrame` Sampling**: Whenever the tested component uses CSS transitions, `@keyframes`, height/layout morphing, sliding/scaling, or animated open/close states, run an in-browser `requestAnimationFrame` sampling loop during **both normal transitions and rapid mid-transition interruptions** (back-and-forth ping-pong and random switches at `15–150ms` intervals), recording per-frame:
     - Container and animated element bounding boxes (`width`, `height`, relative offsets `rx = child.left - root.left`, `ry = child.top - root.top`),
     - Computed styles (`position`, `opacity`, `transform`, `translate`, `scale`, `top`, `left`, `height`),
     - Dynamic inline CSS custom properties (`--*-sys-*`) and transitional state classes.
   - **Mandatory Motion Defect Checks (Fail with `❌` if violated)**:
     - **No Dimension Collapse / Layout Snap**: Outgoing or morphing elements must never unexpectedly collapse width/height on frame 1 (e.g., shrinking to `min-content` when `position: absolute` is applied before `--*-sys-width`/`--*-sys-height` variables are set).
     - **No Mid-Flight Teleport / Doubled Offsets**: Interrupting an active transition must continue smoothly without sudden backward/forward position jumps or squared scaling caused by measuring transformed `getBoundingClientRect()` coordinates on top of active CSS `translate`/`scale`.
     - **Accurate Target Height / Scale Geometry**: Dynamic target variables (e.g., `--*-sys-next-height`) must reflect true untransformed layout height rather than scaled intermediate dimensions.
     - **Clean Settle State**: Once transitions finish, verify `0` lingering transitional classes (`--previous`, `--preparation`, `--start`, `--move`, `--open`/`--close` intermediate flags), `0` stuck scroll locks, `0` leaked inline styles, and exact expected DOM node count (e.g., lazy slide unmounting).
4. **Mandatory Multi-Device & Multi-Resolution Execution (Pages & Resolution-Dependent Elements)**:
   - Whenever testing a **full page / layout** or **any element dependent on screen resolution / breakpoints** (as defined in `RSP` above), you MUST actively resize the browser viewport (`resize_page` / CDP emulation / Xcode Simulator) across all target device resolutions (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`), inspect layout reflows and media query transitions at each size, and capture dedicated visual evidence (`screenshots/TC-RSP-xxx.png`) for the tested device viewports.
5. **Smart Evidence Collection Rule (Screenshots vs. Console/Text Logs)**:
   - **When Visual Confirmation Matters (`Evidence Type: Screenshot` or `Both`)**:
     - Capture a screenshot of the relevant component/viewport and save it to `ai-tests/<entity-name>/screenshots/<TC-ID>.png` (e.g., `TC-VIS-001.png`).
     - If a visual or functional failure is detected on a visual case, capture the failure state screenshot (e.g., `TC-VIS-001.png` or `TC-VIS-001-fail.png`) so the developer can immediately see the defect.
   - **When Only Console / Event / Non-Visual Output Matters (`Evidence Type: Console/Log`)**:
     - If the test case verifies a console message, event emission payload, or internal state where a screenshot adds no visual value, **do NOT take a screenshot**.
     - Instead, record the exact console message, event output, or returned DOM value directly in the report.
6. **Mandatory Cross-Browser Verification (Chrome, Firefox & Safari when available)**:
   - Every `visual-test` run **MUST** verify the tested entity across all required browser engines (never limit testing to Chrome alone):
     - **Google Chrome (Blink)** — full execution of all test cases (`VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`).
     - **Mozilla Firefox (Gecko, Headless via Puppeteer)** — **MANDATORY** verification of key `VIS`, `INT`, `RSP`, and `A11Y` scenarios (including layout, CSS rendering, focus/keyboard behavior, computed styles, and console health), saving engine-specific screenshots (e.g., `TC-VIS-001-firefox.png`) when differences or failures are detected (or as cross-browser evidence).
     - **Safari (WebKit)** — **MANDATORY if available** on the host (`safaridriver` for desktop `Safari.app`, and/or Mobile Safari in **Apple Xcode Simulator**): verify key `VIS`, `INT`, `RSP`, and `A11Y` scenarios, saving engine-specific screenshots (e.g., `TC-VIS-001-safari.png`) when differences or failures are detected (or as cross-browser evidence). If Safari is unavailable on the host, explicitly document this in `test-report.md` (`Environment`).

---

## Step 4: Test Report Generation & Living Lifecycle (`test-report.md`)

Document the execution results in `ai-tests/<entity-name>/test-report.md` following the **Industry-Leading QA Report Standard** (combining Google Test Summary, IEEE 829 / ISO 29119, and Allure/Playwright reporting best practices), **written strictly in the language defined by `wikiLanguage` in `./design.config.json`** (see Pre-Test Step 2).

### 1. Incremental Update & Regression Lifecycle Rules (CRITICAL)

You MUST treat `test-report.md` and `screenshots/` as a **living document**, never overwriting blindly:

1. **Reuse & Update Existing Report**:
   - If `ai-tests/<entity-name>/test-report.md` and `./screenshots/` **already exist**, **DO NOT create a new file from scratch**. Update the existing `test-report.md` in place (and if the existing report was written in a language different from `wikiLanguage` in `./design.config.json`, translate its headings, labels, and text into the configured `wikiLanguage`).
2. **Transitioning Fixed Cases (`❌` -> `✅`)**:
   - If a test case in the existing `test-report.md` previously failed (`❌`), and in the current test run it **passes without issues**:
     - Change its status in the corresponding grouped Baseline Matrix table (`2.1`–`2.6`) from `❌` to `✅`.
     - Update its inline screenshot (`![TC-...](./screenshots/TC-....png)`) or `Actual Result` column to reflect the healthy passing state.
     - **Delete/remove this resolved test case from the Failure Log section at the bottom of the file** (if all failures in a dated Failure Log block at the bottom are now resolved, delete that entire dated failure block).
3. **Handling New or Persisting Failures (Appending Dated Failure Report at the End)**:
   - If the current test run completes with one or more failed test cases (`❌`):
     - Mark those cases as `❌` in the corresponding grouped Baseline Matrix tables (`2.1`–`2.6`).
     - At the **very end of `test-report.md`**, append a **new dated Failure Log section** (`## 4. 🚨 Active Failure & Regression Log` / `### Run: YYYY-MM-DD HH:mm`) containing:
       1. **Execution Date & Time (UTC)**.
       2. **List of Failed Test Cases** (`TC-ID` and title).
       3. **What Broke (Symptom, Root Cause & Visual/Console Evidence)**: Detailed explanation of what failed in the browser, embedded/linked failure screenshot (`./screenshots/<TC-ID>.png`) or exact console error output, and the root cause identified in the source code.
       4. **How to Fix It (Actionable Remediation Guide)**: Concrete, step-by-step code instructions specifying the exact file path, component/class, lines, and code/SCSS changes required to fix the defect.
   - Remember: as soon as these broken cases are fixed and verified in a subsequent test run, **remove the resolved failure report from the bottom of the file** and set the cases to `✅` in the corresponding grouped Baseline Matrix tables.

### 2. Mandatory Advisory Section: Performance, Speed, Architecture & UX Audit

Every `test-report.md` MUST include a concise, high-signal numbered engineering & UX audit section (**Section 3: AI Audit & Recommendations**) evaluating the component and calling out concrete findings across:
- **Pain Points / Test-Stand Isolation**: Any sluggish interactions, layout shifts (CLS), flickering or jumping transitions, mid-flight teleports/dimension collapses, clipped elements, brittle DOM structures, or demo-stand wrapper artifacts vs. real component defects.
- **Performance & Speed Optimizations**: Rendering efficiency, DOM weight, CSS/compositor animation behavior (`transform`/`opacity` vs layout-triggering properties), frame-by-frame motion smoothness under rapid interruptions, reactivity/caching, lazy rendering (`in-dom`), and Core Web Vitals (LCP, INP, CLS).
- **UX / UI, Semantics & Accessibility**: Prop contract clarity, keyboard/focus flow, mobile ergonomics, and console/network cleanliness.

### 3. Mandatory `test-report.md` Structure & Exact Table Format (STRICT)

Every `ai-tests/<entity-name>/test-report.md` **MUST strictly follow this exact document layout and 5-column table format**:
1. **Do NOT use separate metric tables in Section 1**: format `Section 1` (`Executive Summary`) as the clean bullet metadata & summary block shown below.
2. **ALWAYS split Section 2 (`Baseline Matrix`) into separate grouped subsections `2.1` through `2.6` (`VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`)**: NEVER merge all test cases into a single flat table. Each group gets its own `### 2.X <Group Name> (\`<CODE>\`)` heading and its own uniform 5-column Markdown table with columns:
   `| ID | Scenario | Status | Actual Result | Screenshot |` (headers translated into `wikiLanguage`).
3. **Embed screenshots inline inside the `Screenshot` column** using standard Markdown image syntax (`![TC-VIS-001](./screenshots/TC-VIS-001.png)`), or place `—` when no screenshot is needed (console/DOM-only checks). **Do NOT create separate `Visual Previews` image blocks below the tables.**
4. **Icon-Only Status Column (STRICT)**: In the `Status` column of every table, place **ONLY the status icon without text labels** (`✅` passed, `⚠️` warning/partial/env-note, `❌` failed, `⏭️` skipped). **NEVER write words like `PASS`, `FAIL`, `WARN`, `OK`, or `SKIP` inside the `Status` column.** Always wrap every test ID in backticks (`\`TC-VIS-001\``).
5. **Strict Language Translation Rule**: Translate all document titles, section headings, bullet labels, table column headers, scenario titles, observed results, AI audit items, and failure logs into the language specified by `wikiLanguage` in `./design.config.json` (e.g., Russian when `"wikiLanguage": "ru"`), keeping only IDs (`TC-VIS-001`, `VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`), status icons (`✅`, `⚠️`, `❌`, `⏭️`), file paths, CSS classes, prop names, and measured raw console/DOM values untranslated.

```markdown
# Visual & Functional Test Report: <EntityName>

## 1. Executive Summary

- **Component:** `<EntityName>` (`@dxtmisha/<pkg>`)
- **Source Code:** [`<EntityName>`](<relative-path-to-source>)
- **Demo / Target URL:** `<target-url>`
- **Materials:** `<path-to-materials-or-"None">`
- **Test Date (UTC):** `YYYY-MM-DDTHH:mm:ssZ`
- **Environment:** `Headless Chrome (CDP/MCP, Desktop 1440x900, Tablet 768x1024, Mobile 375x812 / 320x568), Firefox Headless (Gecko), Safari (WebKit / Xcode Simulator or "Unavailable on host")`
- **Test Case Coverage:** <Executed> / <Total> (`<Percent>%`)
- **Summary:** **<P> ✅, <W> ⚠️, <F> ❌** (`✅` passed, `⚠️` warning, `❌` failed) — <concise one-sentence overall engineering verdict on rendering, interactions, edge cases, responsiveness, accessibility, and runtime health>.

---

## 2. Baseline Matrix

### 2.1 Visual Rendering (`VIS`)

| ID | Scenario | Status | Actual Result | Screenshot |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | <Scenario description & key props> | ✅ | <Exact observed layout/DOM/style facts and metrics>. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | <Scenario description & key props> | ❌ | <Exact observed visual/layout defect and measured mismatch>. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |

### 2.2 Interactive & State Management (`INT`)

| ID | Scenario | Status | Actual Result | Screenshot |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | <Scenario description> | ✅ | <Exact observed state transition / DOM count / behavior>. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | <Scenario description (non-visual DOM / v-model check)> | ✅ | <Exact observed DOM/state synchronization facts>. | — |

### 2.3 Boundary Cases & Edge Scenarios (`BND`)

| ID | Scenario | Status | Actual Result | Screenshot |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | <Scenario description> | ✅ | <Measured bounds / overflow / boundary handling details>. | ![TC-BND-001](./screenshots/TC-BND-001.png) |

### 2.4 Responsiveness (`RSP`)

| ID | Scenario | Status | Actual Result | Screenshot |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | <Scenario description across viewports> | ✅ | <Measured widths/layouts at 320px, 375px, 768px, 1440px>. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Accessibility (`A11Y`)

| ID | Scenario | Status | Actual Result | Screenshot |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | <ARIA / keyboard scenario> | ✅ | <Verified role, aria-* attributes, focus-visible / keyboard flow>. | — |

### 2.6 Logs & Console (`LOG`)

| ID | Scenario | Status | Actual Result | Screenshot |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | <Events, expose, Vue warnings / JS errors check> | ✅ | <Verified event payloads, expose methods; `vueWarnings`: `[]`, `pageErrors`: `[]`>. | — |

---

## 3. AI Audit & Recommendations

1. **<Audit Topic 1 (e.g., Test-Stand Isolation / Performance / Semantics)>:** <Concrete observation with measured evidence and actionable engineering recommendation>.
2. **<Audit Topic 2 (e.g., UX / A11y / Rendering)>:** <Concrete observation and improvement recommendation>.
3. **<Audit Topic 3 (e.g., Network / Console Hygiene)>:** <Concrete observation regarding console/network entries>.

<!--
  INCLUDE SECTION 4 ONLY WHEN ACTIVE FAILURES EXIST.
  When a new test run has failures, append a dated block below.
  When previously failing cases are fixed and pass (✅), REMOVE them (or the entire resolved block) from this section!
-->
## 4. 🚨 Active Failure & Regression Log

### Run: `YYYY-MM-DDTHH:mm:ssZ`

#### ❌ [TC-VIS-002] <Failed Test Case Title>
- **What Broke**: <Detailed description of the visual, layout, functional, or console error observed in the browser>.
- **Evidence**: ![TC-VIS-002](./screenshots/TC-VIS-002.png) / `Console Error: <exact message>`
- **Root Cause in Code**: In `<path/to/file.vue#LXX>`, <explanation of why the bug occurs>.
- **How to Fix (Remediation Guide)**:
  1. Open `<path/to/file>`.
  2. Replace / update `<problematic code or SCSS rule>` with:
     ```scss
     // Proposed fix
     ```
  3. Re-run `visual-test` to verify and auto-clear this failure entry.
```

