---
name: docs-generate-multilingual-mdx-docs-for-composables
description: Guidelines for generating industrial-grade multilingual MDX documentation for Vue/TypeScript composables (use* functions) with Storybook Meta tags. Use when asked to document, create, or update docs for a composable.
---

# Task: MDX Documentation Generation for Composables

Act as a documentation specialist. Your goal is to generate comprehensive, industrial-grade documentation for Vue/TypeScript composable functions (e.g., `use*`) in MDX format for Storybook.

## Documentation Languages
Determine the set of documentation languages in the following order of priority:

1. **Existing project convention**: Study existing MDX docs in the project (e.g., neighboring `*.<lang>.mdx` files). Use the same set of languages, file suffixes, and `Meta` title prefixes.
2. **Developer request**: If the project has no established convention, use the languages the developer names in the current conversation.
3. **Default language**: If neither source gives a clear answer, use English only.

**Single-language rule**: If only ONE language is selected, do NOT add the language anywhere: no language suffix in the file name (`<composableName>.mdx`), no language folder in the path, and no language segment in the `Meta` title. Use the language suffix, folder, and title segment only when there are two or more languages.

The examples below use `en`, `ru`, `vi` as placeholders for the selected languages. Adapt them to the selected set.

## General Requirements
- **Format**: MDX with Storybook `Meta` tags.
- **Files**: With several languages, generate one semantically identical file per language, named `<composableName>.<lang>.mdx`. With a single language, generate one file named `<composableName>.mdx` without any language marker. Follow the project's existing directory layout (e.g., `src/storybook/composables/<composableName>/`, relative to the current package root).
- **Style**: Technical, concise, and structured. Highlight key architectural concepts in **bold**.
- **Consistency**: All translations must be logically identical and strictly match the actual TypeScript implementation. Keep identifiers, signatures, parameter names, and type names in English; localize headings, prose, and inline code comments.
- **Clean Examples**: Avoid explicit generic arguments and unnecessary type annotations in usage examples whenever TypeScript infers them.

## Where to Place the Docs
- **Location**: inside the package that owns the composable, in the documentation folder used by the project. By default: `<package-root>/src/storybook/composables/<composableName>/`.
- **One folder per composable**: the folder name equals the composable name, and the files inside are named after it:
  ```
  <package-root>/src/storybook/composables/useStorageRef/
  ├── useStorageRef.en.mdx
  ├── useStorageRef.ru.mdx
  └── useStorageRef.vi.mdx   (with a single language: only useStorageRef.mdx)
  ```
- **Custom path (highest priority)**: if the developer specifies another path in the request, or the project rules (e.g., `AGENTS.md`, `ai-prompt.md`, rules files, contributing guides) define a documentation location, use that path instead of the default. Priority: developer's request → project rules → existing docs layout → default.
- **Follow the project**: first check where existing composable docs live (look at sibling folders such as `src/storybook/composables/`). If the project uses a different documentation folder, use that one. Create the composable folder if it does not exist yet.
- **Do not** put the docs next to the source file, in the repository root, or in a language-named folder.

## Meta Tag & File Header
Every file starts with the `Meta` import, the `Meta` tag, and an H1 title with the composable name in backticks. Copy the `title` hierarchy (prefix, language segment, package segment, `Composables` category) from existing docs in the project (omit the language segment if only one language is used).

```mdx
import { Meta } from '@storybook/addon-docs/blocks'

<Meta title='<scope>/<lang>/<package>/Composables/<composableName> - <Short Description>'/>

# `<composableName>`
```

The short description in the title is written in the language of the file.

## Document Structure

1. **Header & Title**: `Meta` block followed by `# \`<composableName>\``.

2. **Description & Deprecation Notice**:
   - A clear paragraph explaining the purpose, reactivity model, responsibilities, and key benefits.
   - *(Optional)* If the composable is marked `@deprecated`, add a warning callout at the top of the description, translated into each language:
     `> **⚠️ Deprecated** — This composable is deprecated and not recommended for new code.`
   - *(Optional)* For complex composables (lazy initialization, global scope, cross-tab synchronization), add a short `## Key Features` bulleted list.

3. **Parameters** *(Optional — if the composable accepts arguments)*:
   - Bold label `**Parameters:**` (localized).
   - Items formatted as `` - `name: type` — detailed description. `` (include `?` and default values where applicable).
   - If a parameter is a configuration object, document its properties in a nested list:
     ```markdown
     - `setup: UseSetupObject` — Configuration object:
       - `propName?: propType` — property description.
     ```

4. **Generic Constraints** *(Optional — if the composable declares generics)*:
   - Add an H3 subheading `### Generic Constraints` (localized).
   - Document each type parameter, e.g. `` - `T extends Record<string, unknown>` — description. ``

5. **Returns**:
   - Bold label `**Returns (\`ReturnType\`):**` (localized), or without the type when summarizing a single `Ref`.
   - Describe the returned reactive reference (`Ref` / `ComputedRef`) or structured object. For objects with reactive fields and methods, list every property:
     ```markdown
     - `propName: ComputedRef<T>` — description.
     - `reset(): Promise<void>` — description.
     ```

6. **Usage Example**:
   - H2 section `## Example` (localized).
   - A `typescript` code block importing from the package's public entry point and showing realistic usage (inside a component `setup()` or a service composable), omitting inferable generic arguments.

7. **Additional Architectural & SSR Sections** *(Optional — when applicable)*:
   - H2 sections for critical runtime mechanics, for example:
     - `## SSR & Initialization` (server-side state storage, DOM-runtime guards, `onServerPrefetch`);
     - `## Lazy Initialization` or `## Architecture` (global/local/provided scope helpers, `BroadcastChannel`, scope-dispose / watcher cleanup).

## Patterns Seen in Real Docs
Existing composable docs follow these patterns. Match the level of detail to the composable's complexity.

### Simple composable
Intro (mention singleton / sync / SSR behavior in one sentence) → **Parameters** → **Returns** → `## Usage Example`.
````mdx
# `useStorageRef`

Composable for managing reactive data in `localStorage` with automatic synchronization across tabs/windows. Uses a singleton pattern.

**Parameters:**
- `name: string` — the name of the key in `localStorage`.
- `defaultValue?: T | (() => T)` — the initial value if nothing is found in storage.
- `cache?: number` — cache time in seconds.

**Returns:**
- `Ref<T | undefined>` — a reactive reference to the local storage value.

## Usage Example

```typescript
import { useStorageRef } from '@scope/package'

const settings = useStorageRef('app-settings', { theme: 'dark' })

// Updates here sync with localStorage and other open tabs
settings.value.theme = 'light'
```
````

### Composable with options and a structured result
Document the options object as a nested list (indent the sub-items), with defaults and behavior of each flag. In **Returns**, list every field with its reactive type and meaning, including how each is computed.
````mdx
**Parameters:**
- `list: SearchListInput<T>` — source data list (Array, Ref, or a function returning an array/Ref).
- `value?: Ref<string>` — external reactive search string. Created internally if not provided.
- `options?: SearchOptionsInput` — search settings:
    - `limit?: number` — minimum character limit to activate search. Default: `2`.
    - `delay?: number` — debounce delay in ms. Default: `0`.
    - `findExactMatch?: boolean` — if `true`, literal phrase match; if `false` (default), all words in any order.

**Returns:**
- `isSearch: ComputedRef<boolean>` — whether the search is currently active (checks the minimum character limit).
- `search: Ref<string>` — current search string.
- `loading: Ref<boolean>` — loading status (active during `delay`).
- `listSearch: ComputedRef<SearchFormatList<T, K>>` — filtered and formatted results list.
- `length: ComputedRef<number>` — number of items in the results.

## Usage Example

```typescript
import { useSearchRef } from '@scope/package'

const items = [
  { id: 1, name: 'Apple', category: 'Fruit' },
  { id: 2, name: 'Carrot', category: 'Vegetable' }
]

const { search, listSearch, loading } = useSearchRef(items, ['name', 'category'], undefined, {
  delay: 300,
  limit: 2
})

// When "app" is entered into search.value:
// listSearch.value will contain { ..., nameSearch: '<span...>App</span>le', searchActive: true }
```
````

### Tips for examples
- Destructure the returned object in the example when it returns several fields.
- Show the result of a mutation or input in a trailing comment (what the ref contains afterwards).
- Use realistic data and omit generic arguments TypeScript can infer.
- For overview pages that group several composables, keep a single index document and link each composable from it instead of repeating descriptions.

## Language Specifics
- Use professional, established technical terminology in each language.
- Keep one consistent translation per term across all documents of the project.
- Translate the standard labels (Parameters, Returns, Example, Key Features, Generic Constraints, Deprecated) the same way existing project docs do.

## Execution Strategy
1. **Inspect source & related types**: read the composable implementation and all referenced type definitions completely.
2. **Verify existing docs style**: check neighboring composable docs to confirm exact `Meta` title naming and formatting.
3. **Extract the exact contract**: identify all parameters (optionality, defaults), generic constraints, reactive return types, side effects, cleanup hooks, and SSR behavior.
4. **Author & translate**: write all language files in parallel, ensuring full semantic parity, accurate English signatures, and professional terminology.
