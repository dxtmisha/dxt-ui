---
name: demo-create-component-test-page
description: Create or update standalone demonstration and test pages for UI components in any web project. Cover the complete supported public contract, provide interactive controls and observable results, and integrate the page into the project's demo navigation. Use when asked to create, update, or complete the demo or test page of a component.
---

# Create a comprehensive component demonstration page

Build a development-time demonstration page that allows every supported public capability of a UI component to be exercised independently. The page must serve both interactive development and repeatable browser-based testing.

Use the project's actual frontend framework, design system, demo infrastructure, and implementation rules.

## 1. Understand the component and the demonstration project

### Resolve mandatory inputs before implementation

- Determine the exact target component from the developer's request, supplied source path or name, and the current conversation. If the component is unspecified and cannot be identified unambiguously from the available context, stop and ask the developer which component to demonstrate. Wait for clarification before creating or editing demonstration files.
- Determine which demonstration project or application should host the component. If the developer specifies one, verify its location and follow its established rules. Otherwise, discover the existing demonstration project from the current repository's workspace configuration, package relationships, demo pages, component imports, and route registrations. In a monorepo, check the relevant workspace packages for a demonstration application that supports the target component.
- If a suitable demonstration project cannot be found, or multiple plausible projects remain and the intended one cannot be established, stop and ask the developer to identify the target demonstration project or directory. Begin implementation only after both the component and the demonstration project are resolved.

### Study the resolved component and demo project

- Identify the component's public import path and existing demonstration page if available.
- Read the applicable project and package rules. Study neighboring demo pages, their layout and registration conventions, existing helper components, state-management patterns, event logging, styling rules, and data fixtures.
- Determine how the demo application resolves the component and its dependencies. Use the intended source revision or package version, together with the project's normal providers, theme, styles, fonts, and initialization. Confirm that the demo exercises the actual component implementation.
- Inspect the actual component implementation and public contract, including props or attributes, types, defaults, finite variants, design tokens, slots or content inputs, events, callbacks, models, exposed methods, and dependent components.
- For components based on shared or inherited logic, inspect the relevant base classes, helpers, adapters, and integration layers. Derive coverage from the combined supported contract of the concrete component.
- Use the existing visual test specification or planned test cases when available. Ensure every applicable scenario can be reproduced through the demonstration page.

Select the demonstration's language according to an explicit developer request, the project's established demo language, the developer's language, and then English. Keep technical values and public API identifiers accurate.

## 2. Plan comprehensive scenario coverage

Build a coverage matrix mapping each public capability, supported finite variant, state, action, data format, and relevant boundary or failure condition to one or more demonstration scenarios.

Cover every applicable capability. Exercise meaningful interacting combinations of properties, particularly where they change behavior or rendering. For unbounded inputs or large combination spaces, use representative values, boundary cases, and risk-based combinations.

### Organize examples by purpose

- Start with a minimal, working example using the public import and default configuration, with only the setup required for normal component usage. This provides a reliable reference for new users and a smoke-test target.
- Create focused examples with a short, descriptive heading and a specific capability, initial configuration, and observable outcome. Group variants side by side when comparison makes their differences clearer.
- Include realistic composition examples when the contract supports them, such as a form control in a form, a button in a toolbar, or a dialog containing an editable form. Keep these examples small enough to reproduce and understand independently.
- Provide local interactive controls when developers need to explore multiple configurations. Preserve fixed, repeatable initial scenarios for browser automation and visual comparison, including dedicated fixtures for known defects and rare edge cases.
- Reuse existing named fixtures and existing automated-test scenario definitions when available. Preserve established scenario identifiers, direct routes or anchors, and default configurations that tests depend on. Keep test-only examples directly reachable through the project's existing demo infrastructure, including those without a meaningful visual difference.

### Visual variants and states

- Demonstrate every supported public property and each allowed union or enumeration value.
- Include default values, explicit overrides, both values of boolean modifiers, and meaningful combinations of supported variants.
- Exercise applicable appearances, semantic colors, sizes, densities, shapes, typography, orientations, alignment, placement, layout modes, themes, and inherited or custom design tokens.
- Demonstrate every supported visual and behavioral state, including default, hover, focus, active, selected, checked, indeterminate, disabled, read-only, loading, progress, skeleton, invalid, open, closed, empty, and populated states where available.
- Provide actual interactions and controls that allow states to be entered and exited through the component's supported interface.

### Data formats, content, and component composition

- Demonstrate every accepted input format for public properties, models, and content, using realistic examples of primitive values, collections, nested objects, media, callbacks, promises, and formatters where supported.
- Use representative, consistent data and stable instance identities. Include duplicate labels with distinct values, replacement or reordered records, and custom renderers when the component supports identity and content customization.
- Provide examples for all supported content inputs, default and named slots, scoped content bindings, or equivalent framework APIs.
- Render the values passed through scoped bindings when they are part of the public contract.
- Include related child components, companion components, delegated properties, grouped instances, and compound-component interactions.
- Demonstrate initial values, externally supplied updates, user-driven updates, and collection additions, removals, editing, and reordering where applicable.

### Interactive and programmatic behavior

- Exercise every supported user action, public method, event, callback, and meaningful state transition.
- Include mouse, keyboard, touch, pointer, focus, input, drag, scroll, selection, navigation, dismissal, and cancellation scenarios as relevant to the component.
- Provide interactive examples of guarded states, such as disabled, read-only, or loading, so that permitted and blocked actions can be tested.
- For controlled components and bound values, provide local controls for meaningful external updates, toggling, clearing, resetting, and switching values. Display the current value separately from the control itself.
- Include separate examples of controlled and uncontrolled behavior when both are supported. Demonstrate an omitted value, an initial/default value, explicit empty values, and parent-driven updates according to their contract. When a component exposes independently controlled states (such as selected value and entered text), provide independent controls and observations for each state.
- Connect every declared public event and callback to the project's observation or logging mechanism. Expose the event name, relevant payload, count, and sequence when needed for verification.
- Provide local controls for each exposed public method or action, such as opening, closing, focusing, clearing, resetting, validation, or scrolling. Display its externally observable result or return value where applicable.
- For form controls, include a self-contained form covering supported validation, valid and invalid submission, error display, correction, and reset behavior. Exercise native form integration and the component's public validation API when supported. Display the actual submitted values or serialized form data, including the resulting effect of disabled controls and reset operations.
- For input components, allow real typing, selection, paste, undo, IME composition, and autofill where supported. Provide the appropriate input types, labels, input modes, and validation constraints so browser behavior can be verified.

### Asynchronous operations, backend data, and failure states

- Demonstrate supported asynchronous actions, loading and success transitions, rejection, recovery, cancellation, retry, and concurrent operations.
- For components that make backend requests, discover the project's existing response emulators, mock servers, fixtures, request interception, and test data providers. Follow the documented rules for each applicable mechanism.
- Make every applicable backend mechanism and supported response state independently selectable or reproducible. Include empty responses, meaningful boundary data, delayed results, failures, and out-of-order responses when supported.
- Use synthetic test data and existing test authentication facilities where needed. Keep demo data and mutable backend state isolated from unrelated examples.
- Provide controls and observable results for recovery from errors, repeated actions, and cancellation without depending on unpredictable live backend responses.
- For race conditions and asynchronous transitions, provide a repeatable way to hold, resolve, reject, or release individual operations in a chosen order using the existing test infrastructure. Distinguish response data and visible state from the controls that schedule the responses.

### Boundaries, responsiveness, and internationalization

- Demonstrate all applicable equivalent empty or absent values, zero, false, negatives, decimals, minimum and maximum values, and meaningful values immediately around thresholds.
- Include single-character, long, unbroken, multiline, and multilingual content. Exercise Unicode, combining characters, emoji, and right-to-left layout when supported.
- Provide representative collection sizes, duplicates, empty and populated collections, and maximum or overflow behavior where relevant.
- Include constrained containers, flexible layouts, minimum supported widths, and content likely to wrap or overflow.
- Expose relevant responsive variants and allow the component to be tested independently at different viewport or container sizes.

### Accessibility and lifecycle

- Use accessible labels, semantics, and supported public accessibility properties for every applicable example.
- Ensure that the demonstration controls and event/value displays are accessible themselves. Use unique identifiers and valid label/description relationships, role-appropriate keyboard actions, and a sensible focus order. Make intentional negative cases clearly identifiable so they can be evaluated without confusing them with recommended usage.
- Include dedicated scenarios for keyboard operation, visible focus, role-specific navigation, focus restoration or trapping, status announcements, and accessibility state changes.
- Use the relevant WAI-ARIA widget pattern for interactive examples. Include dynamic states such as opened overlays, expanded controls, and validation errors that can be inspected with assistive technologies and the project's accessibility checker.
- Support the accepted requirements for reduced motion, high contrast, zoom, and other accessibility-related display settings when relevant.
- If the component uses lifecycle-dependent features, include independently controlled mount and unmount, delayed rendering, nested or concurrent instances, and supported portals or overlay targets.
- For SSR-capable components, provide an SSR or hydration demonstration through the project's established infrastructure where applicable.

### Animations and transitions

- Provide controls for each supported animated transition and its normal completion.
- Enable repeatable reversal, rapid repeated switching, cancellation, and mid-transition interruption.
- Include changing content sizes and positions, repeated mounting and unmounting, or multiple animated items when they belong to the actual contract.
- Keep the animation observable so browser automation can sample intermediate frames, verify layout geometry, and confirm settled state and resource cleanup.

### Examples of useful demonstration groups

Adapt the following examples to the actual supported contract of the component. They illustrate how to make related capabilities directly accessible for testing.

| Component type | Independent examples or local controls | Observable output |
| --- | --- | --- |
| Button or action control | Default action, link behavior, native form submission, disabled and loading states | Activation count, event parameters, navigation or submitted data |
| Text input or select | Default and controlled modes, external value change, labels and error states, form reset, optional content | Displayed value, model value, validation result, and form data |
| Autocomplete or search | Editable text and selected value controlled separately, duplicate labels, empty results, delayed and out-of-order responses | Current input, selected identity, result list, loading and error state |
| Dialog or overlay | Open and close, nested layer, long content, asynchronous success and failure, focus restoration | Open state, active layer, focus, form or action result |
| Slider or range control | Single or multiple handles, direction and orientation, step and min/max limits, form integration | Current value, changes, committed value, and serialized form data |

## 3. Implement a clean and testable demonstration page

- Create or update the demonstration file using the project's actual demo-page location, naming conventions, and framework.
- Reuse the project's existing UI controls, layout components, grouping components, value displays, event tracking, and fixture utilities. When suitable helpers exist, incorporate them directly.
- Organize examples into clearly named, self-contained groups based on relevant contract areas. Give each scenario a reproducible initial configuration and stable identifiers when needed for browser testing.
- Prefer public labels, roles, and stable scenario selectors that describe user-visible behavior. Add testing identifiers through the project's existing conventions when necessary. Preserve direct access to specific scenarios supported by the demo navigation.
- Scope state, controls, event logs, and data configuration to the relevant demonstration. Keep independent examples isolated. Use shared state only when demonstrating a supported group or integration behavior.
- Provide a reproducible reset or fresh mount for scenarios with mutable state. Initialize deterministic data, timestamps, and request fixtures where they affect reproducibility. Reset observers and test-controlled resources when the scenario is restarted or removed.
- Use accessible controls and concise labels for interacting with examples. Keep current values, action results, and event evidence easy to inspect and reset.
- Obtain displayed results from actual component events, exposed values, and observable application state. Distinguish expected behavior from observed output to avoid demonstration logic that simulates a successful result without exercising the component.
- Exercise the concrete component through its supported public interface and normal rendering path. Keep the demonstration representative of real usage.
- Follow the owning project's component structure, naming, spacing, theming, and styles. Keep wrappers, markup, and custom styles to those needed for the scenario. Preserve the component's own visual behavior.
- Keep test controls and diagnostic outputs outside the component's measured rendering area when practical. Use explicit container constraints for layout scenarios, and keep test-only styles scoped so they cannot hide component clipping, overflow, positioning, focus, or interaction defects.
- If the component implementation has a defect or a public capability is unavailable, record the gap and preserve the demonstration that exposes it. Change production behavior only when the developer requests remediation.

## 4. Integrate the demonstration into project navigation

- Register the demonstration route or page using the project's existing routing or page discovery mechanism.
- Add its entry to the existing demonstration index, navigation, or homepage when the project uses one.
- Follow established route naming, import ordering, list ordering, and link conventions.
- Verify that the demonstration can be opened directly and through the project's normal discovery path. Preserve existing routes and unrelated entries.
- Keep existing case links usable when editing a demonstration. Where the infrastructure supports separate example previews, make targeted and test-only cases accessible independently without cluttering the main example overview.

## 5. Verify demonstration completeness

Review the finished page against the component contract and the coverage matrix.

- Confirm coverage of all public properties, finite variants, visual and behavioral states, data formats, content bindings, and dependent-component integrations.
- Confirm that every supported action, event, callback, exposed method, and relevant model update has a reproducible control or user interaction and observable result.
- Verify that backend response modes, error and recovery scenarios, boundary values, accessible interactions, responsive layouts, lifecycle cases, and animated transitions are exercisable where applicable.
- Check that independent scenarios start with predictable state, display relevant results, and remain isolated during repeated use.
- Verify the default example in a fresh session and that each configured scenario can be reopened or reset. Inspect the resulting DOM for invalid markup, duplicate IDs, broken label relationships, and accidental nested interactive elements or forms. Use the project's HTML and accessibility validation tools where available.
- Exercise representative controls and ensure that data displays and event traces reflect actual interactions. Check for unexpected browser errors and requests, incorrect imports, and stale component versions.
- Verify route registration, navigation, and respect for the project's demo structure and implementation rules.
- Run applicable configured lint, formatting, and type checks for changed files. Resolve implementation defects in the demonstration and rerun failed checks.
- When the project's tests consume named demonstration fixtures, run the affected tests and verify that changes preserve their intended expectations. Add appropriate regression fixtures for newly supported or corrected behavior within the task's scope.
- Open the actual demonstration through the project's available browser tooling when authorized and verify that it renders, initializes, and exposes the intended scenarios.
- When browser-based visual testing is requested, pass the verified demonstration URL, component source paths, and coverage matrix to the project's visual testing workflow.

Report the demonstration path and URL, coverage achieved, added or updated scenarios, verification results, and any remaining inaccessible or unsupported cases.

## Reference practices

- [Material UI contribution and demo guidelines](https://github.com/mui/material-ui/blob/master/CONTRIBUTING.md)
- [Material UI component example structure and controlled states](https://mui.com/material-ui/react-autocomplete/)
- [GOV.UK Frontend review application and test fixtures](https://github.com/alphagov/govuk-frontend/blob/main/docs/contributing/testing.md)
- [GOV.UK Frontend reusable HTML fixtures](https://frontend.design-system.service.gov.uk/testing-your-html/)
- [Material Web input examples and form validation](https://material-web.dev/components/text-field/)
- [Radix UI examples of dialog interactions](https://www.radix-ui.com/primitives/docs/components/dialog) and [slider configurations](https://www.radix-ui.com/primitives/docs/components/slider)
- [W3C accessible modal dialog example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/)
- [USWDS accessibility testing practices](https://designsystem.digital.gov/documentation/accessibility/)
