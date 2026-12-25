---
name: constructor-component-visual-smoke-testing
description: Quick browser smoke test of a constructor or d1 component - renders, main actions work, console is clean, nothing is visibly broken. Use when asked for a quick, simple, or surface test, or to check that a component still works. For full QA use `@dxtmisha/constructor:constructor-component-visual-testing.md`.
---

# Task: Quick Visual Smoke Test of a Component

Answer one question: **does the component still work, or did something break?** This is a surface check of a few minutes, not quality assurance.

## 1. Scope

| Do | Do not |
| --- | --- |
| One browser, the existing demo page | Cross-browser or device matrix |
| Rendering, main actions, console | Accessibility audit, frame-by-frame motion sampling |
| One narrow viewport | Boundary, stress, or exploratory testing |
| A short answer in the chat | `test-cases.md`, `test-report.md`, or other files |

- **Never** change source code, demo pages, or tests during the check. Report a problem and ask before fixing it.
- If the developer asks for a full test, a report, or regression coverage, switch to `@dxtmisha/constructor:constructor-component-visual-testing.md`.

## 2. Preparation

1. Find the demo page of the component. In this repository routes are registered in `packages/demo/src/router.ts`, as a rule as `/component-<kebab-name>`.
2. If there is no demo page, use an existing story of the component. If there is neither, say so and stop.
3. **Show the current code.** The demo uses the built packages, not their sources. If sources changed after the last build, run `npm run build` in `packages/constructor`, then in `packages/d1` if d1 sources or the constructor API changed (otherwise you test old code).
4. Start the demo with `npm run dev` in `packages/demo` and open the address it prints. Prefer the built-in browser of the agent.
5. Read the public contract of the component (`props.ts`, `types.ts`) only as far as needed to choose the main actions. If there are uncommitted or recent changes, include the changed behavior in check 3.

## 3. Checks

Run them in order. Stop at the first clear breakage and report it.

| # | Check | Passes when |
| --- | --- | --- |
| 1 | **Opens** | The page loads, the component is visible and not empty |
| 2 | **Looks right** | Styles are applied, nothing overlaps, is clipped, or falls out of its container |
| 3 | **Works** | 1–3 main actions of the component give the expected result, and the state can be returned back |
| 4 | **Narrow screen** | At 375 px width the component is visible and the page has no horizontal scroll |
| 5 | **Console** | No errors or framework warnings after the actions above |

- Use real clicks and typing for check 3. Read the result from the page (text, state readout, attributes), not only from a screenshot.
- Take one screenshot of the component at the normal width. Add another only to show a breakage.
- Check the dark theme only if the change touched styles or colors.

```js
// Check 4: true means the page scrolls horizontally
document.documentElement.scrollWidth > document.documentElement.clientWidth
```

## 4. Before Reporting a Breakage

Rule out the environment first:

- The first load of the dev server can show a page without styles for a while. Wait until loading ends and reload once.
- A hidden browser panel slows rendering down, so animations look stuck. Show the panel and repeat the action.
- A missing change in behavior often means an outdated build (step 3 of Preparation).

## 5. Answer

Reply in the chat, in the developer's language, without creating files:

1. **Verdict** in the first line: works, or broken.
2. The five checks, one line each, marked ✅ / ❌ / ⏭️ (skipped, with the reason).
3. For a breakage: the steps to reproduce, the expected and the actual result, and the console message.
4. One line about what was not checked: other browsers, accessibility, boundary cases.

Never call the component fully tested after this check.
