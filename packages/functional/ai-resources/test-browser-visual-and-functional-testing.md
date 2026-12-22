---
name: test-browser-visual-and-functional-testing
description: Specification-driven browser testing of UI (visual, functional, responsive, accessibility, cross-browser, screenshot, and animation checks) with test reports. Use when asked to test a UI in the browser. For unit or SSR tests use `@dxtmisha/functional:test-vitest-unit-component-and-ssr-testing.md`.
---

# Visual and functional browser testing

Verify components, screens, pages, and user flows in real browsers. Derive the expected behavior from requirements, visual references, public contracts, and supported environments. Collect reproducible evidence for actual behavior and maintain a test specification and regression report.

Apply this workflow to web projects built with JavaScript, TypeScript, or any frontend framework. Use the project's existing test infrastructure and conventions.

## 1. Establish the target, contract, and environment

### Resolve the target

- Identify the requested URL or route, component or feature, relevant source paths, and the owning project. Use supplied information, local application configuration, routes, stories, existing test fixtures, and documented development commands to resolve the target. Request information only when it cannot be established reliably.
- Read applicable project rules, requirements, accepted designs, public APIs and types, component logic, styles, design tokens, existing tests, and relevant defect reports. Inspect reference materials at the feature, package, and repository levels when available.
- Inventory supported variants, inputs, user actions, state transitions, events, data formats, responsiveness, accessibility requirements, motion, error states, and rendering constraints. Resolve expectations from authoritative specifications rather than treating existing behavior as automatically correct.
- Identify whether the target is a standalone component, a component hosted in a demonstration or story, a complete page, or a multi-step flow. Include the surrounding application only when it is part of the behavior being tested.
- When testing a deployed environment with limited source access, use the available requirements and observable public behavior. Document any unavailable evidence and avoid unsupported conclusions about implementation details.

### Select the report language

Use the language explicitly requested by the developer, followed by the established language of the project's test reports and documentation, the developer's current conversation language, and finally English.

Apply the selected language consistently to headings, labels, scenarios, observations, and findings. Preserve case IDs, technical identifiers, source paths, URLs, measured values, and original runtime messages.

### Verify tooling and readiness

- Identify the installed browser automation system, such as Playwright, Puppeteer, WebDriver, Vitest Browser Mode, browser development tools, or the project's existing test runner. Reuse tools that can operate the target environment and collect the required evidence.
- For baseline interactive and visual checks, **prefer the built-in browser tool or integrated browser preview provided by the active AI agent/environment** when available (before setting up external headless runners or opening separate standalone browser windows), so the developer can observe the test directly. Use external browser automation (for example, Playwright, Puppeteer, or WebDriver) for cross-browser matrix coverage, automated regression suites, or capabilities the built-in browser does not support.
- When the built-in browser sandbox cannot perform a required interaction (such as native OS/IME `compositionstart`/`compositionend` events, precise caret/selection control, custom DOM evaluation, clipboard/network emulation, or redacted input readouts), **never leave the case unverified or fall back solely to unit tests** before checking already-installed automation tools (such as Puppeteer, Playwright, WebDriver, or cached Chromium/Firefox/WebKit binaries). Run a real browser check using the available tool — for example, Chromium CDP (`Input.imeSetComposition` / `Input.insertText` for native IME composition) — via a temporary script outside the repository (or the project's existing test setup), and record both the tool and measured results in the report.
- **iOS Simulator check**: Whenever an iOS Simulator (for example, macOS Xcode `xcrun simctl` / Mobile Safari, Appium, or an available simulator runner) is installed and accessible in the environment, execute key mobile, touch, virtual-keyboard, autofill, viewport, and Safari-rendering scenarios in the iOS Simulator and record the simulator device, iOS version, and results in the report. If no iOS Simulator tool is available, continue testing normally and add a brief reminder note in the report and final response that iOS Simulator verification was not run.
- Verify that the application is reachable and renders the requested feature. Start the applicable development or preview server using the project's existing command when needed and authorized. Record the application revision, environment, and meaningful configuration or fixture settings.
- Establish the supported browser and device matrix from project requirements. Use the following coverage by default when the project does not specify one.

| Browser or environment | Coverage |
| --- | --- |
| Chromium or Chrome (Blink) | Execute the complete applicable test specification. |
| Firefox (Gecko) | Execute key visual, behavioral, responsive, accessibility, and runtime scenarios, plus scenarios sensitive to engine differences. |
| WebKit | Execute key cross-engine scenarios using an available WebKit browser or automation runner. |
| Native Safari and mobile browsers | Verify native Safari and actual or simulated mobile environments when available and relevant to the supported device matrix. |

- Distinguish a browser engine from a branded browser, and viewport or touch emulation from real mobile hardware. Record exactly which browser, engine, version, operating system, viewport, device scale factor, and emulation settings were tested.
- Prefer isolated automation contexts and headless browser sessions when supported. Use native browser automation or a visible browser when needed for the requested behavior. Keep existing user browser sessions and unrelated state separate.
- If an environment cannot be reached or a required tool is missing, perform independent available tests and report the unavailable environment and its impact. Use authorized setup or recovery steps before declaring a case blocked. Never claim results for an unexecuted test.

### Discover backend data emulation and mocking

- If the target makes backend requests, identify the request paths and mandatory responses, then inspect all established project mechanisms for providing or emulating backend data. Check the relevant API documentation, test setup, development configuration, fixtures, mock servers, request interceptors, response emulators, and demo data providers.
- Read and follow the project's rules for each available mechanism. When an applicable mechanism exists, use it through its supported configuration and public interfaces. Verify all available mechanisms and data modes applicable to the tested target, including their activation, response delivery, and reset behavior.
- Exercise each applicable mechanism independently using realistic success, empty, boundary, delayed, failure, cancellation, and recovery responses where supported. Verify that the target sends the expected requests and handles the supplied responses correctly. Keep independent data modes isolated so that one mechanism cannot mask another's behavior.
- Derive mock responses from the actual API contract. Cover applicable HTTP outcomes (for example, successful responses without a body, validation errors, authorization failures, missing resources, conflicts, rate limits, and server errors), malformed or partial payloads, timeouts, and disconnected requests. For GraphQL or streaming APIs, include their documented error and completion semantics.
- Confirm that the intended interceptor or emulator actually handled each request. Account for caching and service workers. Verify unexpected requests, fallback behavior, and that emulated scenarios cannot accidentally trigger unintended real backend writes.
- When an authorized real backend is available and part of the test scope, verify its integration as well. Use the project's existing test environment and data policies. If a required response mode cannot be exercised, record the gap and its reason.
- Record which backend, mock, fixture, or emulation mechanism each case uses and include its relevant request and response evidence in the report.

### Authenticate in a visible browser when required

- When the target requires authentication and an authorized authenticated session is unavailable, switch to a visible, interactive browser (headed mode). Open the actual login page and hand control to the developer so they can enter credentials and complete any required single sign-on or multifactor authentication directly in the browser.
- Keep the browser and its session available while the developer authenticates. Resume automated testing once authentication succeeds and verify that the requested protected target is accessible.
- Use the authenticated browser session for subsequent protected scenarios. If another required browser or environment needs independent authentication, use the same interactive procedure there.
- For features with multiple roles or permission levels, use authorized test accounts or the project's role fixtures in separate browser contexts. Test guest access, role-dependent actions, session expiration, sign-out, reauthentication and account switching where applicable. Verify the correct access state after reload or browser history navigation and that private content from a previous account is not visible. Use an independent test session for scenarios that terminate or change authentication.
- Keep credentials, passwords, verification codes, and session secrets out of test fixtures, reports, screenshots, and logs. Record authentication coverage and any access limitations without exposing credential data.

## 2. Create or update the test specification

Use the path passed by the calling workflow when there is one. Resolve the artifact location in this order: (1) the location the developer requested; (2) the location stated explicitly in the project's rules; (3) the project's `ai-tests/` directory when it exists, with all artifacts of this skill under `ai-tests/<target-name>/`; otherwise (4) the temporary or scratch storage designated by the running AI agent, outside the repository (the operating system's temp directory if the agent designates none). Never add artifacts to the repository workspace in any other way.

```text
ai-tests/<target-name>/
├── test-cases.md
├── test-report.md
└── screenshots/
```

Review existing `test-cases.md` before execution. Retain valid coverage and stable case IDs. Add or update cases affected by changes in behavior, requirements, supported environments, or reference designs. Preserve existing valid cases when the requested scope is narrower.

### Design meaningful scenarios

Use equivalence classes, boundary-value analysis, state-transition tests, and combinations of interacting features. Prioritize critical user journeys, accessibility barriers, data loss, incorrect state, visual regressions, and previously reported defects.

- Build a coverage matrix that maps each supported requirement, public operation, variant, relevant state transition, and known regression to one or more test case IDs. Identify uncovered conditions explicitly.
- Use decision tables when outcomes depend on multiple conditions such as permissions, validation, feature flags, or network state. Verify permitted transitions and relevant rejected transitions, including preservation of the previous state after an invalid action.
- Exercise every meaningful combination in small finite domains. For large browser, device, theme, locale, input, and data-mode matrices, use constraint-aware pairwise or higher-order combinatorial coverage. Explicitly test high-risk interactions and required browser and backend modes. Record the selected combinations and the resulting coverage.
- Separate a test's execution priority from the severity of any defect it discovers. Derive priority from user impact, likelihood, and the project's critical workflows.

For every case, specify:

- A stable ID, descriptive title, category, priority, and requirement or risk being covered.
- Preconditions, test data and applicable backend data mode, browser and viewport requirements, and exact steps.
- The expected user-visible result, contract-relevant state, and absence of unintended effects.
- The initial state, expected postconditions, and any necessary cleanup or restoration. Define measurable pass/fail criteria and expected changes at important intermediate steps.
- Evidence requirements, such as a screenshot, geometry measurement, event payload, accessibility observation, browser trace, or runtime log.

Use the following six categories for the specification and report. Include each applicable category and explain cases or categories that do not apply to the target.

### VIS — Visual rendering and design conformance

- Compare the rendered result with approved designs, existing reviewed baselines, documented styles, and design tokens where applicable.
- Check layout, typography, spacing, alignment, sizes, colors, borders, shadows, icons, images, content hierarchy, and visual variants.
- Verify rendering in supported themes, color schemes, directions, and content states. Inspect overflow, clipping, overlap, missing assets, unintended layout shifts, and visible loading or error states.
- Exercise font and image fallback states, asset loading, and theme or locale changes during an active session. Verify that rendered content remains readable, measurements stay within the intended layout, and the final assets or styles appear correctly.
- Define visual expectations independently before collecting current screenshots. If no approved design or baseline exists, verify explicit layout and style requirements and identify new screenshots as observations or candidate baselines.

### INT — Functional behavior and interaction states

- Exercise actual user workflows, including click, keyboard, real user input, pointer, touch, scroll, drag, navigation, and form submission where supported.
- Verify applicable initial, hovered, focused, pressed, selected, checked, open, disabled, read-only, loading, empty, invalid, error, and recovery states.
- When the target includes editable fields, selectors, search/filter inputs, or forms, derive explicit `TC-INT` and `TC-BND` scenarios for real user data entry and **chained state transitions** from the component's contract (entering, editing, replacing selections, clearing and immediately re-entering, resetting and continuing via secondary controls, deleting/modifying one segment while keeping others intact, pasting, special/locale inputs, boundary/invalid values, and submission) alongside programmatic controls, verifying live DOM output, caret/focus/formatting, model synchronization, callbacks/events, and validation feedback at each step.
- Test content or slot changes and confirm that parent-driven updates and user-driven updates remain consistent.
- Verify cancellation, repeated actions, double submission, competing actions, and asynchronous success or failure. Check that visible feedback, data, event payloads, and focus remain correct.
- Exercise interrupted pointer interactions such as pointer cancellation, loss of pointer capture, or window focus loss where supported. Verify that partial gestures do not leave active states or unintended actions behind.
- Add dedicated cases for every applicable animation or transition, including normal execution, interruption, reversal, and cleanup.

### BND — Boundaries, resilience, and security-sensitive input

- Exercise meaningful empty and missing values, zero, false, numeric limits, minimally and maximally sized collections, and oversized content.
- Verify long unbroken text, multiline text, supported translations, Unicode graphemes, combining characters, emoji, and right-to-left content.
- Test slow responses, failed requests, missing media, and retry or recovery behavior where relevant.
- Use controlled network conditions to test going offline before and during an operation, reconnection, cache behavior, and recovery. For data-driven UI, deliberately change completion order of overlapping requests and verify that late or stale results cannot overwrite newer state. For live streaming or WebSocket features, exercise explicit connection interruption and reconnection through the supported test mechanism.
- For writes, exercise success, rejection, repeated submission, and partial failure where applicable. Verify exact committed state, optimistic updates and their documented rollback, retry limits, and prevention of duplicate effects. Use isolated test data and the existing cleanup workflow for changes to shared backend state.
- For inputs or rendered content that cross trust boundaries, use harmless synthetic test data to verify validation and escaping in an authorized test environment.
- Confirm the system remains consistent after rapid interactions, invalid input, and interrupted operations.

### RSP — Responsive layout and device behavior

- Use the project's real breakpoints, container sizes, device targets, and relevant boundary widths. Test immediately below, at, and above breakpoints that change behavior.
- For full pages and responsive components, cover wide desktop, standard desktop, tablet, and mobile widths. Example fallback viewports are 1920 × 1080, 1440 × 900, 1024 × 768, 768 × 1024, 375 × 812, and 320 × 568 CSS pixels when applicable.
- Verify grid and column reflow, navigation changes, responsive media selection, wrapping, dimension limits, sticky or fixed elements, scrolling, and usable controls.
- Inspect the target's actual scroll and container boundaries. Allow intentional scroll regions and documented overflow behavior.
- When testing an isolated component in a demonstration page or story, evaluate the component in its supported container sizes. Record wrapper or fixture defects separately from confirmed component defects.
- Check orientation, zoom, text enlargement, touch input, safe areas, and virtual keyboard behavior when relevant. Identify claims that require native mobile verification.
- Include fine and coarse pointer behavior, hover availability, a representative high-density display, and browser zoom where supported. For scrolling and overlay layouts, verify that position and hit targets remain correct at viewport edges, inside nested scroll containers, and when browser or device viewport dimensions change.

### A11Y — Accessibility and inclusive interaction

- Follow the project's accessibility requirements and applicable WCAG criteria. Use the WAI-ARIA guidance relevant to the role and interaction pattern.
- Verify accessible names, labels, descriptions, semantic elements, roles, and meaningful ARIA states according to the actual behavior.
- Exercise Tab and Shift+Tab navigation, visible focus, Enter and Space activation, Escape dismissal, arrow-key interactions, and focus trapping and restoration where applicable.
- Check contrast, non-color indicators, zoom and reflow, target sizes, error announcements, and reduced-motion behavior against applicable requirements.
- Run the installed accessibility analysis tool when available. Verify important keyboard and interactive behavior explicitly. Record manual or assistive-technology checks when they are performed.
- Use the applicable WAI-ARIA Authoring Practices widget pattern for keyboard behavior and focus management. Check screen-reader announcements, reading order, and accessible state changes after interactions, not only at initial rendering. Scan key dynamic states such as open dialogs, errors, and expanded controls.
- When the project has no specified accessibility target, use applicable WCAG 2.2 Level AA criteria as a technical review reference. Check text spacing and resizing, reflow, focus visibility under sticky or fixed elements, drag alternatives, minimum target size, status messages, accessible authentication, and content that appears on hover or focus. Verify forced-colors or high-contrast rendering when supported.
- Use measurable accessibility oracles where applicable. Examples from WCAG 2.2 AA include contrast of at least 4.5:1 for normal text and 3:1 for large text (1.4.3), text resizing through 200% (1.4.4), reflow at 320 CSS pixels for vertically scrolling content (1.4.10), and 24 × 24 CSS pixel pointer targets or an applicable alternative (2.5.8). Apply the criterion's actual conditions and exceptions. Record the measurements and the specific criterion being evaluated.
- Combine automated accessibility scans with the relevant manual keyboard and assistive-technology scenarios. Report individual criteria, observed failures, and unverified checks. A successful automated scan alone does not establish WCAG conformance.

### LOG — Runtime, events, network, and rendering health

- Observe console messages, uncaught exceptions, unhandled promise rejections, framework warnings, failed asset loads, and relevant network requests from initial navigation through interaction and teardown.
- Verify contract-relevant event payloads, request parameters, request counts, and final state after success, cancellation, or error.
- For SSR-capable features, verify initial rendering, hydration, stable IDs and references, and subsequent interactions where supported.
- For pages with client-side navigation, test direct URL entry, reload, Back and Forward navigation, and restoration from the browser's back/forward cache where supported. Verify documented scroll and focus restoration, current data and authentication state, and the absence of duplicated initialization effects.
- For persisted or offline-capable state, test fresh and returning sessions, cache invalidation, storage availability, and updates between tabs when supported. Verify correct state and cleanup after navigation, account changes, or reconnecting.
- Check for duplicate subscriptions, unexpected navigation, leaked timers or listeners, and background activity when relevant.
- Distinguish expected error responses in deliberately failing scenarios from unexpected runtime defects.

### Target-specific test case catalogue

Use the relevant rows as a checklist when deriving concrete test cases. Adapt each expected result to the target's declared contract. Include these cases in the existing six categories rather than creating disconnected suites.

| Target or capability | Test scenarios | Contract to verify |
| --- | --- | --- |
| Buttons, switches, checkboxes, radio groups | Mouse and keyboard activation, controlled updates, disabled state, repeated actions, and mixed or selected states where supported | Exactly the intended action occurs. Visual state, effective value, and accessibility state agree. |
| Text, numeric, date, and masked inputs | Typing, selection replacement, cut/paste (formatted, partial, invalid), backward and forward deletion (start, end, before prefixes/signs/delimiters, partial/full selection), clear followed by re-entry or secondary controls (steppers, pickers, arrows), partial deletion preserving remaining segments, special/sign/locale-specific input keys, dynamic format/locale changes, undo, IME composition, autofill, boundary values and leading zeros, and `readonly`/`disabled` blocking | Supported edits preserve caret position, formatting, and untouched segments without materializing unintended characters or losing data. Displayed value, bound model readout, emitted events, commit/`change` semantics, and validation stay synchronized at every step. |
| Forms and multi-step workflows | Required and conditional fields, blur and submit validation, Enter submission, correction after an error, previous/next, interrupted submission, and reload or cancellation | Invalid input cannot commit unintended data. Valid input commits once, errors are understandable, and permitted draft values are preserved. |
| Selects, autocomplete, listboxes, and menus | Empty and preselected values, keyboard selection, disabled options, changing option lists, searching, deselection, and out-of-order search responses | Displayed value, active option, selection, model, and events remain synchronized according to the chosen interaction pattern. |
| Dialogs, popovers, tooltips, and overlays | Opening near viewport edges, nested overlays, repositioning on scroll or resize, outside interaction, Escape, hover/focus dismissal, and repeated opening | Content remains reachable and properly positioned. Only the intended layer closes and focus, background interaction, and scroll locks recover correctly. |
| Tabs, accordions, trees, and carousels | Switch between items, keyboard navigation, unavailable items, dynamic content, wrapping or end limits, and interruption of transitions | The active item and visible content agree. Focus, expanded or selected states, and motion remain consistent. |
| Sliders, drag-and-drop, and resizable controls | Minimum, maximum, and step values, keyboard alternatives, multiple pointers where supported, pointer cancellation, and loss of capture | Values stay within the contract, pointer and keyboard behavior agree, and cancelled interactions leave valid state. |
| Tables, lists, pagination, and virtualized content | Sorting, filtering, pagination, changing page size or total count, removing items, row selection, and fast scrolling through large results | Records retain their correct identity, order, selection, and accessible state. Results and counts remain consistent, without unintended omissions or duplicates. |
| Routing and navigation | Direct links, query/hash changes, reload, browser history, missing routes, and leaving a page with unsaved changes | The correct route, content, title, and documented restoration behavior are observed. Navigation respects confirmation and access rules. |
| Search, fetching, and data mutations | Loading, success, empty data, failure, overlapping requests, cancellation, retry, duplicate submission, and rollback | The latest valid result is displayed, the intended changes occur exactly as required, and state recovers after failure. |
| Live updates and multiple tabs | Concurrent sessions, duplicate or reordered events, interruption, reconnect, and stale cache | Updates reach the intended consumers without duplicate effects or cross-session state corruption. |
| Authentication and permission-dependent screens | Guest and permitted roles, expired session, restricted actions, sign-out, account change, and browser history after sign-out | Access follows the declared permissions, protected information is isolated, and reauthentication or recovery follows the expected user flow. |
| File uploads, downloads, and media | Supported and invalid file types, size limits, failed or cancelled transfers, retry, missing assets, and slow loading | The correct content, status, progress, and final outcome are observable. Invalid or interrupted operations recover as documented. |
| Internationalization and time-dependent UI | Language change, RTL, long translations, locale-specific formats, pluralization, time-zone and calendar boundaries, and expiration | The correct localized content and time values remain consistent with the data and fit the supported layout. |

For complex components, include an end-to-end scenario verifying how their public interaction connects to surrounding state, validation, persistence, or routing when that integration is part of the target.

### Test case format

Group cases by VIS, INT, BND, RSP, A11Y, and LOG, using stable identifiers such as `TC-VIS-001` and `TC-INT-001`.

```markdown
### [TC-INT-001] Closing a dialog restores focus

- Priority: P1
- Requirement: Keyboard dismissal and focus restoration
- Environment: Supported desktop browsers, keyboard input
- Preconditions: Dialog closed, trigger focused
- Steps:
  1. Open the dialog using the keyboard.
  2. Press Escape.
- Expected result: The dialog closes and focus returns to the trigger.
- Evidence: Focus state, accessible state, and failure screenshot if applicable.
```

Adapt examples to the actual contract. Use the project's priority scale or a P0–P3 scale for critical through low-priority cases.

Example of a reproducible asynchronous regression case for a search feature whose contract favors the latest query:

`TC-INT-002` — Start search A, hold its response, start search B, and release B first using the configured emulator. Confirm that B's results are visible and its loading state has completed. Release A afterward. Verify that B's results remain visible and that A does not change B's loading state or introduce an error. Repeat with A failing instead of succeeding. Record the request order, response order, final UI state, and case-specific evidence.

### Prepare component demonstration coverage

- When the target URL is a demonstration page, story, or dedicated test fixture for a component, compare the demonstration's coverage against the complete supported component contract and the test specification before executing the tests.
- Update the demonstration or create the necessary demo scenarios whenever coverage is incomplete. Reuse the project's existing components, layouts, fixture utilities, backend emulators, data mocks, and demonstration conventions.
- Make every applicable test case executable through the demonstration. Include all supported variants, input formats, content configurations, state transitions, public actions, event and model updates, boundary inputs, asynchronous and backend response modes, responsive configurations, keyboard interaction, and animation interruption or cleanup scenarios.
- Expose the necessary public controls, configuration options, test fixtures, and observable event or state output so every scenario can be reproduced independently. Whenever a component exposes two-way or controlled state, wire it up and render a live readout on the demonstration (unless explicitly isolating an uncontrolled fixture) so display-to-model desynchronization is directly observable. Verify the updated demonstration using the project's applicable checks before proceeding with browser execution.
- Give each meaningful demo state a stable story, route, or reproducible initial configuration when the existing demo framework supports it. Include scripted interactions and assertions through the existing component-testing tools when suitable. Ensure every supported case can be reached without depending on the outcome of an unrelated case.
- For a finished application page, screen, or user flow, test the existing implementation as delivered. Keep its source and behavior intact during test preparation and execution. Record missing coverage or identified defects in the report. Apply changes to application code only when the developer separately requests remediation.

## 3. Execute browser tests and collect evidence

Run every applicable planned case in its assigned environments. Preserve test isolation and verify the preconditions before each case.

- Use fresh browser contexts or reset relevant state, cookies, storage, viewport, theme, and test data between independent cases. Preserve the authorized authenticated session for protected cases and reset scenario-specific state independently.
- Perform interactions through meaningful accessible locators, public controls, or stable test selectors. Use the application's normal interaction paths.
- **Mandatory real interaction and input sequences**: Whenever the tested target accepts user input or edits (`<input>`, `<textarea>`, `<select>`, `[contenteditable]`, composite/masked/formatted fields, pickers, comboboxes, search/filter controls, or forms), execute real browser interactions and chained transitions derived from the target's contract — focusing, entering and replacing data, pasting, backward and forward deletion at relevant boundaries, clearing followed by re-entry or secondary controls, partial/incomplete edits, locale/special keys, submitting, and invalid/boundary values from `INT`, `BND`, and the target-specific catalogue. Never substitute real user input with demo preset buttons, static initial-value fixtures, or programmatic setters alone (except when separately verifying a programmatic API). Verify visible output, caret/focus/formatting, live model readouts, emitted events, and validation feedback after every step.
- Await meaningful state transitions, rendering, and required asynchronous operations using bounded, observable conditions. Avoid arbitrary delays when a deterministic readiness condition exists.
- Use actual screenshots and browser inspection. Measure geometry with DOM bounding boxes, computed styles, scroll dimensions, accessible state, and relevant public outputs.
- Verify both the expected action and its consequences. For absence checks, establish a positive control proving that the tested event or effect can occur in the relevant setup.
- Capture evidence immediately on failure and before recovery, then continue remaining independent cases.
- For repeated failures or unstable observations, reproduce the scenario with fresh state and record the reproduction count and environment. Keep the original failure evidence.
- Start with a smoke check of rendering, the critical dependency connections, and essential interactions before running the detailed matrix. A failed prerequisite blocks its dependent scenarios. Record the blocked cases and continue independent groups.
- Use deterministic test data and controlled time, locale, randomness, and response order where they affect results. Use separate authorized accounts or disjoint data fixtures for concurrent tests that mutate shared backend state, or execute those cases sequentially. Restore the relevant state afterward.
- Treat a failure that passes only on retry as intermittent. Preserve its first failure, retry outcomes, and trace. Report it as flaky until the underlying cause is identified and the required cases complete reliably under their intended conditions.
- After systematic execution, use a focused exploratory session for high-risk or recently changed behavior when appropriate. Record the test objective, environment, and actual actions. Convert confirmed discoveries into reproducible regression cases with stable IDs and explicit expected results.

### Visual comparisons

- Use the project's approved visual baselines or reviewed design references. Match browser version, platform, viewport, device scale factor, fonts, media settings, theme, and fixture state as closely as possible.
- Wait for the necessary assets, fonts, and intended visual state before capturing a stable screenshot.
- Use the existing screenshot comparison tool and documented tolerances. Review pixel differences alongside semantic and geometry checks to distinguish actual defects from platform rasterization differences.
- Stabilize only unrelated nondeterministic content. Keep the behavior under test visible and preserve its animation when timing or motion is being verified.
- When masking legitimately dynamic screenshot regions, document the reason and extent of each mask. Keep tested controls and possible regressions visible. Capture the surrounding viewport as well as a focused region when alignment, clipping, overlays, or hit testing depend on surrounding content.
- Retain the actual screenshot and difference artifact when a comparison fails. Keep approved reference images separate from observations. Review intended visual changes before replacing baselines.

### Frame-by-frame motion verification

For every target that animates, moves, scales, changes height, transitions layout, or enters and leaves the DOM, inspect the movement throughout execution in addition to the final state.

1. Observe the initial geometry and start browser-side `requestAnimationFrame` sampling before the triggering action.
2. Record timestamps, relevant bounding boxes, offsets relative to stable ancestors, computed transforms, opacity, dimensions, and applicable dynamic styles or CSS custom properties. Record transitional state and the actual action timestamps.
3. Exercise normal transitions in both directions. While a transition is active, trigger reversal, rapid reselection, or cancellation at deterministic intervals that cover meaningful early, middle, and late phases. For short interactive transitions, intervals in the 15–150 ms range can expose continuity defects. Derive timing from the actual duration.
4. Compare the sampled trajectory with expected motion. Verify that dimensions remain valid, translations and scaling are applied correctly, target geometry is measured in the intended coordinate space, and interruption does not cause unintended jumps, collapse, flicker, or ghost elements.
5. Check final geometry, state, DOM ownership, focus, scroll locks, temporary styles, timers, and listeners. Verify that repeated interruptions settle correctly without leaked transitional state.

Allow intentional spring overshoot, snapping, and movement defined by the contract. Use meaningful tolerances and record actual frame intervals. Check the reduced-motion configuration separately. Save frame measurements and, where useful, browser traces or sequences of screenshots to support any motion finding.

### Responsive and cross-browser execution

- Resize the viewport and component container for each assigned responsive case. Observe the result at the actual breakpoint and surrounding widths.
- Capture evidence for the tested viewports and browser engines. Exercise the required interactions and runtime checks after layout changes.
- Execute the planned browser matrix and explicitly record any engine or native device that cannot be tested. Keep different browser and platform baselines identifiable.
- For emulated touch or mobile layouts, report the actual emulation environment. Use native or simulated device testing for behavior that depends on platform-specific browser features.

### Evidence retention

Save screenshots, traces, and logs under the established artifact directory. Include the case ID, browser, viewport, relevant state, and run identifier when necessary to prevent accidental replacement of previous evidence.

Examples:

```text
screenshots/TC-VIS-001-chromium-1440x900.png
screenshots/TC-VIS-001-firefox-1440x900.png
screenshots/TC-RSP-004-webkit-375x812.png
screenshots/TC-INT-007-chromium-fail.png
```

Collect visual evidence when it demonstrates the result. For event-only or runtime-only checks, capture the exact observed output or measurement. Avoid storing credentials or private production data in artifacts.

## 4. Maintain the test report

Create or update `test-report.md` using the selected report language and the project's established format. Preserve stable case IDs and existing relevant evidence. Use the following structure when no other format is required.

### 1. Executive summary

Include:

- Tested target, source path, URL, requirements, and application revision.
- Run date and time with time zone, browser versions, operating system, viewport and device matrix, theme, locale, relevant fixture configuration, backend data modes, and authentication coverage.
- Test coverage as the number of completed applicable case/environment combinations out of the planned combinations. Report pass, fail, warning or partial, and skipped counts accurately.
- Requirement and supported-behavior coverage, including uncovered conditions, intermittent outcomes, and blocked prerequisite chains. Record the selected environment combinations so the extent of coverage is reproducible.
- Confirmed findings and limitations that affect the overall conclusion.

### 2. Baseline matrix

Use six grouped subsections, in order: VIS, INT, BND, RSP, A11Y, LOG. Use the established five-column format when updating an existing report that follows it.

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Component rendering at the supported width | ✅ | Record the actual measurements and verified browser. | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |

Use one status icon for each result:

- ✅ Passed — The expected behavior was verified in the required environment.
- ❌ Failed — Observed behavior violates the specified requirement.
- ⚠️ Warning or partial — Report the concrete limitation or observation.
- ⏭️ Skipped or blocked — Record the reason.

For cases assigned to multiple environments, include the environment in the scenario or actual result and provide evidence for each environment. Separate rows when results differ. A case can be marked fully passed only when all assigned required configurations have passed. Use a dash in the screenshot column when text or measurement provides the necessary evidence.

### 3. Engineering and UX audit

Summarize concrete findings supported by the tests. Evaluate observed usability, layout stability, accessibility, motion continuity, rendering efficiency, network behavior, and runtime health.

- Attribute issues to the component, application, fixture, or environment using evidence.
- Measure relevant performance characteristics with installed tools when the scope calls for them. Record device, network conditions, workload, measurement method, and observed values.
- For performance-sensitive targets, compare repeated comparable runs with the project's budget or accepted baseline. Exercise cold and warm loads, responsiveness under representative network or CPU constraints, interaction latency, and layout stability when relevant. For long-lived or frequently recreated components, check resource growth across repeated use and teardown. Record sample counts and the measured distribution when available.
- Distinguish controlled laboratory measurements from real-user data. Report Core Web Vitals only when the corresponding metrics were actually measured.
- Provide specific engineering recommendations when supported by observations. Distinguish confirmed defects from improvement opportunities.

### 4. Active failure and regression log

For each failing case, include:

- Case ID, priority or defect severity, run date, environment, and exact reproduction steps.
- Expected and actual behavior, impact, and screenshot, trace, or log evidence.
- Confirmed source location and root cause when established. Label unverified causes as hypotheses.
- Actionable remediation with relevant file paths and acceptance criteria.
- The specific browser cases that must be rerun to verify the fix.

Keep active failures current. When a previously failing case passes after a fix, update its matrix status and current evidence, and mark the active failure resolved. Retain dated failure and retest history in the project's existing regression log or report history. A skipped case or successful execution in a different required browser is insufficient to close an existing failure.

## 5. Complete the verification workflow

- Review all planned cases against their actual results and required environments. Investigate missing evidence and discrepancies in the summary counts, and confirm that whenever the tested target has editable inputs or forms, real browser data-entry scenarios were executed and recorded rather than skipped or replaced by preset controls.
- Re-run failed cases after authorized fixes and execute relevant regression checks. Preserve a reproducible failure when its source defect remains unresolved.
- Keep the test specification and report aligned with actual behavior, evidence, and tested revision. Verify that local artifact links resolve.
- Report verified defects, successful checks, partial coverage, unavailable tools or environments, and remaining work explicitly. Claim full completion only when the required browser matrix and applicable scenarios have been executed and verified.
- If `test-report.md` does not exist yet, create it in the artifact location from section 2. End the final response with a clickable link to `test-report.md` (`[test-report.md](file:///...)`, or a path relative to the working directory when the file is inside it), so the developer can open it directly.

Reference guidance:

- [Playwright testing practices](https://playwright.dev/docs/best-practices)
- [Browser and engine support](https://playwright.dev/docs/browsers)
- [Visual comparisons](https://playwright.dev/docs/test-snapshots)
- [Playwright authentication, test data isolation and roles](https://playwright.dev/docs/auth)
- [Playwright network testing](https://playwright.dev/docs/network)
- [Playwright retries and intermittent outcomes](https://playwright.dev/docs/test-retries)
- [Storybook UI testing](https://storybook.js.org/docs/writing-tests)
- [ISTQB Foundation Level test design](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/)
- [NIST combinatorial testing](https://csrc.nist.gov/Projects/automated-combinatorial-testing-for-software)
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA widget patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [OWASP session termination testing](https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/06-Session_Management_Testing/06-Testing_for_Logout_Functionality/)
- [Google form testing](https://web.dev/learn/forms/testing)
- [Google back/forward cache guidance](https://web.dev/articles/bfcache)
- [Web Vitals measurement guidance](https://web.dev/articles/vitals)
