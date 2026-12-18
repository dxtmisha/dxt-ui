---
name: docs-generate-multilingual-mdx-docs-for-classes
description: Guidelines for generating industrial-grade multilingual MDX documentation for TypeScript classes with Storybook Meta tags. Use when asked to document, create, or update docs for a class.
---

# Task: MDX Documentation Generation for Classes

Act as a documentation specialist. Your goal is to generate professional, industrial-grade documentation for TypeScript classes in MDX format.

## Documentation Languages
Determine the set of documentation languages in the following order of priority:

1. **Existing project convention**: Study existing MDX docs in the project (e.g., neighboring `*.<lang>.mdx` files). Use the same set of languages, file suffixes, and `Meta` title prefixes.
2. **Developer request**: If the project has no established convention, use the languages the developer names in the current conversation.
3. **Default language**: If neither source gives a clear answer, use English only.

**Single-language rule**: If only ONE language is selected, do NOT add the language anywhere: no language suffix in the file name (`<ClassName>.mdx`), no language folder in the path, and no language segment in the `Meta` title. Use the language suffix, folder, and title segment only when there are two or more languages.

The examples below use `en`, `ru`, `vi` as placeholders for the selected languages. Adapt them to the selected set.

## General Requirements
- **Format**: MDX with Storybook `Meta` tags.
- **Files**: With several languages, generate one file per language next to the existing class docs, named `<ClassName>.<lang>.mdx`. With a single language, generate one file named `<ClassName>.mdx` without any language marker. Follow the project's existing directory layout (e.g., `src/storybook/classes/<ClassName>/`).
- **Style**: Technical, concise, and structured. Use bold text for key concepts.
- **Consistency**: All translations must be logically identical and strictly match the actual implementation. Technical signatures (method names, types, parameters) MUST remain in English. Localize only headings, prose, and code comments.

## Where to Place the Docs
- **Location**: inside the package that owns the class, in the documentation folder used by the project. By default: `<package-root>/src/storybook/classes/<ClassName>/`.
- **One folder per class**: the folder name equals the class name, and the files inside are named after it:
  ```
  <package-root>/src/storybook/classes/ApiError/
  ├── ApiError.en.mdx
  ├── ApiError.ru.mdx
  └── ApiError.vi.mdx        (with a single language: only ApiError.mdx)
  ```
- **Custom path (highest priority)**: if the developer specifies another path in the request, or the project rules (e.g., `AGENTS.md`, `ai-prompt.md`, rules files, contributing guides) define a documentation location, use that path instead of the default. Priority: developer's request → project rules → existing docs layout → default.
- **Follow the project**: first check where existing class docs live (look at sibling folders such as `src/storybook/classes/`). If the project uses a different documentation folder, use that one. Create the class folder if it does not exist yet.
- **Do not** put the docs next to the source file, in the repository root, or in a language-named folder.

## Structure and Styling Rules

### 1. Meta Tag & Header
Every file starts with a `Meta` import and an H1 title. Copy the `title` hierarchy from existing docs in the project (omit the `<lang>` segment if only one language is used).
```mdx
import {Meta} from '@storybook/addon-docs/blocks'

<Meta title='<scope>/<lang>/<package>/Classes/Api - Request Management (Static)'/>

# Api Class
```

### 2. Introduction & Features
A clear paragraph followed by a bulleted list of advantages.
```mdx
The `Api` class is a **Primary Class (Static)** and serves as the main entry point for managing HTTP requests...

## Key Features
- **Static Interface** — perform operations without manual instantiation.
- **SSR Isolation** — uses a dedicated storage for per-request isolation.
```

### 3. Methods
All methods must be listed under a mandatory `## Methods` header.

#### Method Grouping
Divide methods into logical groups using H3 subheaders (e.g., `### Configuration`).
- **Mandatory**: If the class is divided into groups, each group must have its own H3 header.
- **Exception**: If a class does not need grouping, omit the H3 subheading entirely.

#### Style Consistency
**CRITICAL RULE**: Do NOT mix styles within a single group. A group must use EITHER the "Short Style" OR the "Detailed Style" for all its methods.

#### A. Short Style
Use for simple, self-explanatory methods (e.g., getters, simple setters).
```mdx
## Methods
### Configuration
- `setUrl(url: string): void` — Changes the base API URL.
- `setTimeout(timeout: number): void` — Changes the global timeout.
```

#### B. Detailed Style
Mandatory for **primary methods** (core functionality) or complex methods where the name and signature are insufficient for full understanding. Include:
- **Sub-header** (H3 or H4) with the method name.
- **Description**.
- **Parameters** list.
- **Returns** description.
- **Usage example** in a code block.

````mdx
## Methods
### `request`
Core executor for network requests.

**Parameters:**
- `pathRequest: string | ApiFetch` — Path or configuration object.

**Returns:** `Promise<T>` — The parsed response data.

```javascript
const data = await Api.request('/api/user')
```
````

### 4. Types & Architecture
Use H2 for broad architectural topics. List types as lists of properties.

#### When to add `## Types`
Add this section only if the class exposes its own types, interfaces, or enums that the reader needs in order to use it (e.g., constructor options, method parameters, return shapes). Skip it for types that are trivial or self-evident from the method signatures. List every property as `` - `name: type` — description ``.

#### When to add an architecture section
Add an H2 architecture section (e.g., `## Proxy Architecture`, `## Lifecycle`, `## SSR Isolation`) ONLY when the method list and descriptions are not enough to explain **how the class works internally**. Typical triggers:
- Non-obvious mechanics: proxying, caching, lazy initialization, queues, event flow, state machines.
- Hidden state or scope: static/global storage, per-request (SSR) isolation, singletons, shared instances.
- Lifecycle or ordering rules: required call order, initialization/cleanup, side effects on other parts of the system.
- Behavior that affects correct usage: concurrency, error propagation, fallback rules, defaults that change behavior.

Do NOT add it for simple classes whose behavior is fully clear from the introduction and methods. Do not repeat method descriptions; explain the mechanism (what happens, in what order, and why) in a short paragraph or list. One H2 per distinct mechanism.
```mdx
## Types
### ApiConfig
- `urlRoot: string` — the base URL for the API.

## Proxy Architecture
The `Api` class operates as a **Static Proxy**...
```

## Optional Sections Seen in Real Docs
Existing class docs add the following sections when the class needs them. Place them between the introduction and `## Methods`, or after `## Types`, as shown.

### Initialization (for instantiable classes)
Place before `## Methods`. Describe the constructor with a **Parameters** list (include defaults) and a code example showing several ways to create the object.
````mdx
## Initialization

To initialize the object, call the constructor `ResumableTimer(callback, delay, blockStart)`.

**Parameters:**
- `callback: FunctionVoid` — the function to be called after the delay.
- `delay: number = 320` — delay in milliseconds.
- `blockStart: boolean = false` — if true, the timer will not start immediately.

```typescript
import { ResumableTimer } from '@scope/package'

// 1. Basic initialization (starts immediately)
const timer = new ResumableTimer(() => console.log('Timer finished!'), 5000)

// 2. Initialization without starting
const delayedTimer = new ResumableTimer(() => console.log('Task started!'), 3000, true)
delayedTimer.resume() // Start it manually
```
````

### Behavior notes after methods
After a Short Style list, add a short paragraph (no header) with edge cases, defaults, and ownership rules that the one-line descriptions cannot hold.
```mdx
When `delay <= 0`, the callback runs synchronously on start. After completion, `resume()` does nothing; `reset()` starts a full new interval.

The class does not access the DOM. The owner calls `clear()` when its work ends, for example when a component unmounts.
```

### Usage Guide (step-by-step workflow)
Use when the class is meant to be used in a fixed sequence (register → subscribe → trigger). One H3 per step, each with a code block.
````mdx
## Usage Guide

### Step 1: Registration
```typescript
ErrorCenter.add({ group: 'auth', code: 'LOGIN_FAILED', message: 'Invalid password.' })
```

### Step 2: Subscription
```typescript
ErrorCenter.addHandler('auth', (cause) => alert(cause.message))
```

### Step 3: Execution
```typescript
ErrorCenter.on({ group: 'auth', code: 'LOGIN_FAILED' })
```
````

### Predefined values / presets
If the class ships built-in entries (default error causes, presets, constants), list them grouped by category with H4 headers and bold keys.
```mdx
## Standard Error Causes

#### API Group (`api`)
- **forbidden** — Forbidden (403).
- **notFound** — Resource not found (404).
```

### Examples
Use `## Examples` with one H3 per real-world scenario (integration, custom configuration, edge case). Import from the package's public entry point and add comments for each step.
````mdx
## Examples

### Integration with a Notification System
```typescript
import { ErrorCenter } from '@scope/package'

// Set up once at app startup
ErrorCenter.addHandler('api', (cause) => Toast.show(cause.label, cause.message))

// Use in any service
try {
  await fetch('/api')
} catch (e) {
  ErrorCenter.on({ group: 'api', code: 'server', details: e })
}
```
````

### Complete skeleton of a typical class document
1. `Meta` + `# <ClassName> Class`
2. Intro paragraph (+ one paragraph about SSR / scope behavior if relevant)
3. `## Key Features` (optional)
4. `## Initialization` (optional)
5. `## Methods` → `### Group` → Short or Detailed style (never mixed in a group) → behavior notes paragraph
6. `## Types` (optional)
7. Architecture sections / `## Usage Guide` / presets (optional)
8. `## Examples`

## Language Specifics
- Use professional, established technical terminology in each language.
- Keep one consistent translation per term across all documents of the project.
- Example (Russian): "Инкапсуляция", "Изоляция", "Точка входа".
- Example (Vietnamese): "Lớp chính", "Cách ly SSR", "Điểm truy cập".

## Execution Strategy
1. **Analyze** the class: identify which methods are primary and which groups should use the Detailed Style.
2. **Verify existing docs**: check neighboring documentation to confirm exact `Meta` title naming, file layout, and formatting.
3. **Draft** the structure: ensure no mixed styles within a group.
4. **Translate**: create all language files, ensuring technical consistency.
