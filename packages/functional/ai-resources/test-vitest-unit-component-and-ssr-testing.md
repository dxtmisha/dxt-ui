---
name: test-vitest-unit-component-and-ssr-testing
description: Vitest suites for functions, classes, composables, stores, components, and SSR, covering contracts, failure modes, and isolation. Use when asked to write, fix, review, or run unit, component, or SSR tests. For browser or visual tests use `@dxtmisha/functional:test-browser-visual-and-functional-testing.md`.
---

# Write and verify Vitest tests

Use Vitest to create or improve the requested tests. Deliver runnable tests in the repository and verify them with the project's installed tooling. Each case should explain a behavior, detect a plausible defect, and survive a refactor that preserves the public contract.

## 1. Understand the target and its environment

1. Read the task, applicable project and package rules, and any workflow that invoked this guide. Preserve its required testing levels, file names, scope, and completion criteria.
2. Identify the affected public entry points and consumers. Read the specification, examples, types, callers, implementation, existing tests, fixtures, and relevant regression reports. Resolve expected behavior from the contract. Flag consequential conflicts in the evidence.
3. Inspect the owning package's scripts, installed Vitest version, Vite and Vitest configs, test projects, setup files, aliases, test discovery patterns, and CI commands. Confirm that imports exercise the intended source revision, especially in workspaces with built packages.
4. Follow local conventions for test location, naming, language, and helpers. Where none exist, use a discoverable adjacent `<Name>.test.ts` or `<Name>.test.js` file and explicit imports from `vitest`. Use the configured JSX or component transform when needed.
5. Reuse installed renderers, test utilities, fixtures, and providers. Respect the authorized scope for dependency, configuration, and production changes. If a required capability is missing, complete independent checks and identify the exact gap.

### Select the execution environment

| Behavior | Environment and evidence |
| --- | --- |
| Algorithms, classes, services, headless state | Use the Node project for logic that runs independently of a browser. Control external boundaries. |
| Component rendering and DOM events | Use the configured renderer and DOM environment, such as jsdom or happy-dom, for supported DOM behavior. |
| Real layout, hit testing, native focus traversal, browser gestures, or CSS-dependent behavior | Use the project's Vitest Browser Mode setup or browser suite. Report which behaviors were verified in a real browser. |
| Server imports and rendering | Use a Node project without browser globals. Exercise the actual server entry point and renderer. |
| Hydration | Hydrate actual server output in the supported client environment. Verify interaction after hydration. |
| Type contracts | Use Vitest type checking or the project's compiler checks with a configuration that includes the test files. |

Select the environment before importing code that reads platform globals at module initialization. Use a supported file directive such as `// @vitest-environment node` when appropriate. A filename suffix alone only selects an environment if the configuration maps it.

## 2. Design tests from behaviors and risks

For each public operation, variant, and meaningful transition, establish the starting state, action, expected observable result, allowed effects, and effects that must never occur. Identify the specific mistake an assertion would catch. Use existing tests to locate gaps and preserve regression cases.

- Prioritize data loss, incorrect results, access boundaries, cross-request leakage, broken public APIs, and reported defects. Include normal usage, boundary behavior, failure, recovery, and cleanup wherever applicable.
- Partition inputs by behavior. For each limit, check the nearest meaningful value below it, the limit itself, and the nearest value above it. Exhaust small finite sets. For large combinations, cover interacting options, precedence rules, and high-risk combinations explicitly.
- Derive expected values independently using worked examples, documented outputs, reference vectors, or invariants. Avoid duplicating the production algorithm in the test or using the subject to compute its own expected value.
- Preserve realistic inputs. If omitting an optional property exposes a bug, retain that omission. Keep required parameters required. Test invalid external data at a boundary that accepts it.
- For a regression, reduce the reported scenario to the smallest reproducible case. Confirm that the test fails for the intended reason on the faulty behavior when feasible, then run it against the fix.

### Examples of discriminating cases

Use these examples when the stated contract applies. Adapt the values and expectations to the actual API.

| Contract | Exercise | Verify |
| --- | --- | --- |
| A batch of at most three entries is committed atomically | Submit two, three, and four entries to separate pre-populated stores | Valid batches persist exactly once. Rejection preserves prior entries and emits no success event. |
| Explicit values override defaults | Omit an option, then pass zero, false, an empty string, and explicit undefined where valid | Assert the documented outcome for each case, including property presence when significant. |
| Latest search wins | Start A, start B, resolve B, then settle A with success and failure in separate cases | B remains visible. A cannot overwrite the result, introduce a stale error, or disturb loading state. |
| Disposal stops notifications | Observe one delivered event, dispose, then emit again | The first delivery proves the subscription worked. The second produces no new delivery. |

## 3. Apply the relevant entity rules

Combine the sections that apply to the target. For a feature with multiple layers, verify local logic at its owning layer and the connections between layers through a public integration scenario.

### Functions, utilities, parsers, and algorithms

- Exercise supported argument forms, defaults, decision branches, and combinations that change results. Check repeatability for pure functions. Distinguish value equality, reference identity, intentional mutation, and shared nested references.
- Cover missing keys, explicit `undefined`, `null`, `0`, `false`, empty strings, and whitespace wherever their semantics differ. For collections, include empty, single, duplicate, reordered, and nested values. Check stable ordering and ties when promised.
- For numbers, verify sign, rounding, precision, overflow, and supported non-finite values. Choose tolerances from the domain. For time, control the clock and zone separately and cover calendar and daylight-saving boundaries where relevant.
- For text, exercise Unicode graphemes, combining marks, normalization, case folding, delimiters, and escaping. For regular expressions, include literal metacharacters, overlapping matches, repeated calls, and stateful flags.
- For encoders and parsers, combine known representations with round trips. Exercise malformed, truncated, and legacy inputs. For merges and path operations, check precedence, inherited keys, and prototype integrity.
- Where the project supports generated tests, use properties such as idempotence, conservation, or ordering. Record a reproducible seed and minimized counterexample on failure.

### Classes, constructors, controllers, and stores

- Construct through the real public API. Verify defaults across related getters, explicit overrides, static factories, independent instances, and supported shared state.
- Drive actions through meaningful sequences. Check preconditions, returned values, resulting public state, emitted events, invalid transitions, repeated calls, reset, disposal, and recovery. Include partial initialization and failed updates where relevant.
- Verify that runtime changes preserve independent configuration and validation rules. Check derived values, cache invalidation, subscriptions, persistence, and error routing through the project's public mechanism.
- For each resource owner, prove that active resources work, then verify release and absence of late effects. Test repeated cleanup if the API promises idempotence. Exercise private logic through public behavior.

### Hooks, composables, and reactive dependencies

- Verify initial state, dependency changes, derived values, actions, rerenders, error recovery, and unmount. Change one dependency at a time to expose stale closures, missing subscriptions, and incorrect memoization.
- **Vue** — Call headless composables directly. Use `effectScope()` for scope-owned effects and stop it during cleanup. Mount a small host component for lifecycle hooks, injection, or component context. Exercise supported raw, ref, computed, and getter inputs. Await `nextTick()` for Vue's queued updates and control pending promises separately.
- **React** — Exercise hooks through a consuming component or the installed `renderHook` helper. Supply real providers where relevant, rerender with changed inputs, and unmount. Use the renderer's `act` support for updates outside its interaction helpers. Verify setup and cleanup under Strict Mode when enabled.
- For other frameworks, use their supported reactive owner and lifecycle. Test isolation between consumers, sharing within the intended scope, and cleanup when the final consumer leaves.

### Components, forms, and interaction flows

- Render through the framework's public API. Exercise defaults, props and updates, children or slots, callbacks or emitted events, two-way binding, and exposed public actions where supported. Include a parent-driven update to verify the full data flow.
- Locate controls by accessible role and name, associated label, or visible content where possible. Use the installed user interaction helpers. Assert visible outcomes, event payloads, focus, accessible state, and the absence of unintended actions.
- Cover loading, empty, populated, invalid, disabled, read-only, submitting, failed, and recovered states as applicable. Verify repeated submission, cancellation, validation feedback, and focus restoration.
- Exercise keyboard activation, navigation, pointer interactions, and **chained state transitions** derived from the component's contract — for editable/composite controls cover insertion, selection replacement, backward and forward deletion (boundaries, prefixes/delimiters, partial/full selection), clear followed by re-entry or secondary controls, partial/incomplete edits preserving untouched state, locale/special keys, IME composition, right-to-left navigation, drag cancellation, loss of focus, and Escape handling in nested overlays.
- Check labels, descriptions, role-specific states, and references to existing IDs. Assess keyboard behavior independently of ARIA attributes. Use configured accessibility checks as additional evidence.
- Keep collaborators real when their interaction is the behavior under test. Stub only unrelated boundaries. When a test mounts a real child component inside a thin host/stub shell (instead of the full public component), preserve the child's actual prop defaults and declared `emits`/event contract so test wiring cannot silently alter defaults or hide warnings. Restrict snapshots to small, stable outputs and inspect every changed snapshot.

### Component systems with multiple layers

When a workflow requires class, integration, and SSR coverage, deliver and run all three suites. Follow the workflow's filenames. Typical organization for a TypeScript project is shown below.

| Suite | Responsibility |
| --- | --- |
| `<ClassName>.test.ts` for each class | Exercise each helper, controller, design layer, and orchestrator independently. Use `<Component>.unit.test.ts` for a class sharing the component name when needed. |
| `<Component>.test.ts` | Exercise the assembled component with its real layers. Verify how inputs and user actions reach state, rendering, and emitted results. Whenever a component delegates interaction to a child component/controller with controlled or two-way state, wire the parent feedback loop (emitted updates feeding back into props) and execute real chained user interactions — standalone child tests cannot detect re-entrant resets, stale flags, or echoed empty/undefined updates across layers. |
| `<Component>.ssr.test.ts` | Render the complete component through the server renderer in Node and verify the server contract. |

### Services, asynchronous work, and external boundaries

- Exercise request construction, response mapping, validation, cancellation, timeout, error translation, retry limits, and recovery. Use controlled dependencies or the existing request interception harness. Keep unit tests independent of real networks, accounts, and secrets.
- For retries, assert attempt counts, timing boundaries, terminal errors, and duplicate-effect prevention. For caches, test keys, hits, misses, expiry, invalidation, concurrent consumers, and recovery after rejection.
- Drive competing operations with independently controlled promises. Test both completion orders, late rejection, cancellation, and disposal while pending. Verify intermediate and final states against the documented concurrency policy.
- At trust boundaries, use synthetic data to verify authorization, separation between users, safe output encoding, and redaction. Assert rejected operations leave protected state intact. Use the appropriate integration suite for guarantees owned by the actual database, transport, or runtime.

### SSR, hydration, and platform resources

- Verify imports and rendering with unavailable browser APIs. Assert expected markup, stable IDs and references, and absence of unintended background work.
- Render distinct requests with different state. Interleave requests when the runtime supports it and verify isolation of stores, caches, injected dependencies, and rendered data.
- For hydration, check matching initial output, preserved state, diagnostics, and a real subsequent interaction that fires once. Verify disposal of server and client resources separately.

## 4. Write effective Vitest assertions

- Organize `describe` blocks by public behavior. Name each `it` or `test` with the condition and outcome. Separate setup, action, and verification. Keep related assertions together and unrelated failure reasons in separate cases.
- Use `it.each` for equivalent cases with named rows and independently specified expected values. Keep decisive inputs visible. Use factories for fresh fixtures and reusable setup with a clear purpose.
- Choose `toBe` for primitives or identity, `toEqual` for structural comparisons, and `toStrictEqual` when missing keys, sparse arrays, or object types matter. Use partial matches only for intentionally unconstrained fields.
- For synchronous exceptions, wrap the operation in a function passed to `expect`. For promises, await or return `expect(promise).resolves` or `expect(promise).rejects` with a specific matcher. Verify the documented error type, code, and relevant state after failure.
- For callbacks, ensure execution is observed. Await completion and assert the result or spy calls. Use `expect.assertions` or `expect.hasAssertions` where conditional assertions could silently be skipped. Include a positive control for absence checks when setup could otherwise be ineffective.
- Check exact call counts, arguments, and order when they represent a contractual effect, such as a single charge or a notification after persistence. Avoid assertions on private fields, internal helper sequences, and incidental markup.

### TypeScript contracts

Use `expectTypeOf` or `assertType` to verify meaningful public inference, overload selection, literals, generic constraints, unions, and readonly inputs. Cover rejected usage through the project's type-test conventions. Keep deliberately invalid calls in compiler-only fixtures. Avoid casts that hide the behavior being checked.

Confirm the compiler includes the assertions. A passing runtime suite alone provides no evidence that type assertions were checked. Use the configured `*.test-d.ts` pattern or equivalent, and verify the selected type-check command actually processes it.

## 5. Control dependencies and isolate every case

### Mocks and module state

- Prefer real deterministic logic. Use `vi.fn()` for an injected collaborator and `vi.spyOn()` for an existing observable boundary where supported. Keep the subject under test real. Model success, failure, and relevant side effects faithfully.
- Use `vi.mock()` for necessary module boundaries. Account for hoisting and factory caching. Use `vi.hoisted()` when a hoisted factory needs shared test values. For per-case module replacement, use `vi.doMock()` before a subsequent dynamic import and undo the registration afterward.
- A spy on an export cannot intercept a direct lexical call inside the same module. Verify the public result or control an actual external dependency. In Browser Mode, respect native ESM restrictions and use supported module mocking.
- Choose cleanup deliberately. `mockClear()` clears history, `mockReset()` also resets behavior, and `mockRestore()` restores the original descriptor for a spy. `vi.restoreAllMocks()` restores spies. Manage standalone mocks, module registrations, and cached state separately.
- Use `vi.resetModules()` only for module initialization behavior that requires a fresh import. It leaves mock registrations intact and cannot reevaluate static imports already bound in the test file.

### Time, scheduling, and cleanup

- Use `vi.useFakeTimers()` for timer-driven behavior and `vi.setSystemTime()` for a controlled clock. Advance time explicitly to execute scheduled work. Use `await vi.advanceTimersByTimeAsync(...)` when timer callbacks involve promises. Check just before and at the deadline.
- For debounce and throttle, test rapid replacements, the final payload, cancellation, and disposal. Advance recurring timers by bounded intervals. Avoid arbitrary sleeps, unbounded timer drains, and retries that hide intermittent failures.
- Await interactions, rendering updates, asynchronous assertions, and relevant background work. When observing eventual state, use a bounded wait with an assertion-only callback. Perform the triggering action once outside the wait.
- Register cleanup as resources are acquired using fixtures, `onTestFinished`, `afterEach`, or `try/finally`. Unmount hosts, stop scopes, abort pending work, close handles, and release owned listeners, timers, observers, and object URLs. Verify product cleanup before harness cleanup can conceal a leak.
- Restore real timers and modified globals, environment variables, mocks, storage, and temporary files. Pair `vi.stubGlobal()` and `vi.stubEnv()` with their corresponding unstub helpers or configured automatic cleanup. Preserve unrelated state.
- Ensure each case passes alone, in the suite, and under supported parallel settings. Use test-local fixtures and context-bound assertions for concurrent cases. Keep tests that mutate shared clocks, modules, globals, or DOM isolated from concurrent cases.

## 6. Verify the suite and report evidence

1. **Run the intended cases.** Use the owning project's local Vitest command in single-run mode. Confirm the expected files and test names were collected and executed. Check for filters, unexpected skips, unhandled errors, runtime warnings, open handles, and accidental `.only`, `.skip`, or `.todo` markers.
2. **Prove the assertions matter.** For critical cases, identify a concrete defect each assertion would expose. When available, use targeted mutation testing to find surviving changes such as reversed comparisons, omitted cleanup, or incorrect defaults. Investigate survivors against the contract.
3. **Check the affected scope.** Run relevant consumer tests and any required integration, SSR, browser, or type suites. Run applicable lint and non-emitting type checks. Verify isolation by running suspicious cases alone and together, with a reproducible shuffled order where supported.
4. **Inspect coverage.** Use the configured provider and thresholds. Confirm targeted source files are in the report, including unexecuted files where required. Inspect missed branches and functions for meaningful scenarios. Close gaps with behavior assertions. Preserve existing thresholds and exclusions.
5. **Resolve failures.** Correct faulty tests and rerun affected checks. Preserve valid reproducers of production defects. Fix the source when authorized, otherwise report the defect and impact. Keep diagnostics visible. Never weaken assertions, bypass discovery, or regenerate snapshots merely to obtain a passing run.
6. **Report results.** Summarize changed files, covered behaviors, commands, actual pass/fail/skip counts, relevant coverage, and remaining risks. Distinguish verified results from blocked or unexecuted checks and give the reason for each gap.

### Vitest command patterns

Run from the appropriate project root using the installed local executable or equivalent package script. Replace placeholders with verified project names and paths. Select only the flags supported by the local configuration and installed tooling.

```sh
vitest run <test-file>
vitest run --project <project-name> <test-file>
vitest run <affected-test-directory>
vitest run --typecheck
vitest run --coverage
```

A suite is ready when the intended behaviors have meaningful assertions, all required checks have run successfully, and the test changes introduce no unexpected warnings, skipped cases, unhandled failures, or leaked state.
