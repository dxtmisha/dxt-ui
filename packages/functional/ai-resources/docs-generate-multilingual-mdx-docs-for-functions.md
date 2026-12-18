---
name: docs-generate-multilingual-mdx-docs-for-functions
description: Guidelines for generating industrial-grade multilingual MDX documentation for TypeScript/JavaScript functions and utilities with Storybook Meta tags. Use when asked to document, create, or update docs for a function or helper.
---

# Task: MDX Documentation Generation for Functions

Act as a documentation specialist. Your goal is to generate comprehensive, industrial-grade documentation for TypeScript/JavaScript utility and helper functions in MDX format for Storybook.

## Documentation Languages
Determine the set of documentation languages in the following order of priority:

1. **Existing project convention**: Study existing MDX docs in the project (e.g., neighboring `*.<lang>.mdx` files). Use the same set of languages, file suffixes, and `Meta` title prefixes.
2. **Developer request**: If the project has no established convention, use the languages the developer names in the current conversation.
3. **Default language**: If neither source gives a clear answer, use English only.

**Single-language rule**: If only ONE language is selected, do NOT add the language anywhere: no language suffix in the file name (`<functionName>.mdx`), no language folder in the path, and no language segment in the `Meta` title. Use the language suffix, folder, and title segment only when there are two or more languages.

The examples below use `en`, `ru`, `vi` as placeholders for the selected languages. Adapt them to the selected set.

## General Requirements
- **Format**: MDX with Storybook `Meta` tags.
- **Files**: With several languages, generate one semantically identical file per language, named `<functionName>.<lang>.mdx`. With a single language, generate one file named `<functionName>.mdx` without any language marker. Follow the project's existing directory layout (e.g., `src/storybook/functions/<functionName>/`, relative to the current package root).
- **Style**: Technical, concise, and structured. Highlight key concepts and mechanisms in **bold**.
- **Consistency**: All translations must be logically identical and strictly match the actual implementation. Keep identifiers, signatures, parameter names, and type names in English; localize headings, prose, and inline code comments.
- **Clean Examples**: Avoid explicit generic arguments and unnecessary type annotations in usage examples whenever TypeScript infers them.

## Where to Place the Docs
- **Location**: inside the package that owns the function, in the documentation folder used by the project. By default: `<package-root>/src/storybook/functions/<functionName>/`.
- **One folder per function**: the folder name equals the function name, and the files inside are named after it. Subcategories (e.g., `Strings & Formatting`) exist only in the `Meta title`, NOT as folders:
  ```
  <package-root>/src/storybook/functions/applyTemplate/
  ├── applyTemplate.en.mdx
  ├── applyTemplate.ru.mdx
  └── applyTemplate.vi.mdx   (with a single language: only applyTemplate.mdx)
  ```
- **Custom path (highest priority)**: if the developer specifies another path in the request, or the project rules (e.g., `AGENTS.md`, `ai-prompt.md`, rules files, contributing guides) define a documentation location, use that path instead of the default. Priority: developer's request → project rules → existing docs layout → default.
- **Follow the project**: first check where existing function docs live (look at sibling folders such as `src/storybook/functions/`). If the project uses a different documentation folder, use that one. Create the function folder if it does not exist yet.
- **Do not** put the docs next to the source file, in the repository root, or in a language-named folder.

## Meta Tag & File Header
Every file starts with the `Meta` import, the `Meta` tag, and an H1 title with the function name in backticks. Copy the `title` hierarchy from existing function docs in the package (omit the language segment if only one language is used).

If the package groups functions into localized subcategories (e.g., `DOM & Elements`), include the subcategory segment; otherwise use `Functions/<functionName> - ...` directly.

```mdx
import { Meta } from '@storybook/addon-docs/blocks'

<Meta title='<scope>/<lang>/<package>/Functions/<Subcategory (optional)>/<functionName> - <Short Description>'/>

# `<functionName>`
```

The subcategory and short description are written in the language of the file.

## Document Structure

1. **Header & Title**: `Meta` block followed by `# \`<functionName>\``.

2. **Description & Deprecation Notice**:
   - A clear paragraph explaining the purpose, responsibility, behavior, and key benefits.
   - *(Optional)* If the function is marked `@deprecated`, add a warning callout at the top of the description, translated into each language:
     `> **⚠️ Deprecated** — This function is deprecated and not recommended for new code.`

3. **How It Works / Logic Details** *(Optional — for non-trivial algorithms or mechanics)*:
   - H2 or H3 section (e.g., `## How it works`, `### Specifics (Merge Mechanism)`), localized.
   - Breakdown of internal behavior, edge-case rules, SSR guards, or data transformation steps.

4. **Parameters** *(Optional — if the function accepts arguments)*:
   - Bold label `**Parameters:**` (localized).
   - Items formatted as `` - `name: type` — detailed description. `` (include `?` and default values where applicable).
   - If a parameter is an options object, document its properties in a nested list:
     ```markdown
     - `options: FunctionOptions` — Configuration options:
       - `propName?: propType` — property description.
     ```

5. **Generic Constraints** *(Optional — if the function declares generics)*:
   - Add an H3 subheading `### Generic Constraints` (localized).
   - Document each type parameter, e.g. `` - `T extends Record<string, unknown>` — description. ``

6. **Returns**:
   - Bold label `**Returns:**` (or `**Returns (\`ReturnType\`):**`), localized.
   - Describe the return value, type, and edge-case outputs. For structured objects, list properties:
     ```markdown
     - `propName: propType` — property description.
     ```

7. **Usage Examples**:
   - H2 section `## Examples` (or `## Example`), localized.
   - A `typescript` code block importing from the package's public entry point and showing practical calls with inputs and expected outputs (via inline comments), omitting inferable generic arguments.

## Patterns Seen in Real Docs
Existing function docs follow these patterns. Pick the one that matches the function's complexity.

### Simple function (short document)
Intro paragraph → optional note callout → **Parameters** → **Returns** → one code block. Use a `>` callout for an important caveat.
````mdx
# `copyObjectLite`

Creates a shallow copy of a simple object using object spread. It can optionally merge additional properties from the second argument `source`.

> Because this is a shallow copy, nested objects and arrays are copied by reference, not by value.

**Parameters:**
- `value?: T | null` — The object to be copied.
- `source?: Record<PropertyKey, unknown> | null` — Additional properties to merge. Properties from `source` overwrite those from `value` if keys match.

**Returns:**
`R` (defaults to `T`) — A new shallow copy of the object.

```typescript
import { copyObjectLite } from '@scope/package'

const original = { a: 1, b: { c: 2 } }

const copy = copyObjectLite(original)
console.log(copy.b === original.b) // true (same nested object)

const merged = copyObjectLite(original, { a: 10, d: 4 })
console.log(merged) // { a: 10, b: { c: 2 }, d: 4 }
```
````

### Complex function (long document)
Add **Key Features** (bold term + explanation each) before **Parameters**. Describe each accepted shape of an argument in its own sub-list, including edge cases (missing keys, falsy values, out-of-range input).
```mdx
## Key Features
- **Dual Bracket Syntax** — supports both `[key]` and `{key}` in the same template.
- **Prototype Pollution Safe** — verifies own properties only, ignoring inherited ones.
- **Fast-Path Bailouts** — skips regular expressions if the string has no markers.

**Parameters:**
- `text: unknown` — The original text. Automatically coerced to string.
- `replacement?: unknown` — An object or array with replacements.

**Replacement Formats (`replacement`):**
- **Array (`readonly unknown[]`)**: Used for positional markers. Missing items become `''`.
- **Object (`Record<string, unknown>`)**: Used for named markers.
  - **Missing keys**: left unchanged in the template.
  - **Falsy values**: `0` and `false` are preserved; `null` and `undefined` become `''`.
```

### Examples with numbered scenarios
For many scenarios, import `Source` and put the code in a `<Source>` block. Number each scenario with a comment and show the result on the next line.
````mdx
import { Meta, Source } from '@storybook/addon-docs/blocks'

## Examples

<Source
  language='typescript'
  code={`
import { applyTemplate } from '@scope/package'

// 1. Positional markers using an array
applyTemplate('Hello, %d %e!', ['John', 'Doe'])
// => 'Hello, John Doe!'

// 2. Named markers using an object
applyTemplate('Price: [price] {currency}', { price: 100, currency: 'USD' })
// => 'Price: 100 USD'

// 3. Preserving falsy values
applyTemplate('Count: [count]', { count: 0 })
// => 'Count: 0'
  `}
/>
````
Cover: the basic case, every argument shape, edge cases (empty, missing, out-of-bounds), special characters, and Unicode/multilingual input when relevant.

### Closing notes paragraph
End the document with a short paragraph (no header) about limits and responsibility: no HTML encoding, order of operations, trusted input, SSR safety.
```mdx
The function returns a string without HTML encoding. Use `textContent` for text output; HTML templates require trusted markup. Blocks are replaced first, then single keys; this is a simple template format, not a recursive parser.
```

## Language Specifics
- Use professional, established technical terminology in each language.
- Keep one consistent translation per term across all documents of the project.
- Translate the standard labels (Parameters, Returns, Examples, Generic Constraints, Deprecated) the same way existing project docs do.

## Execution Strategy
1. **Inspect source & related types**: read the function implementation and all referenced type definitions completely.
2. **Verify existing docs style**: check neighboring function docs to confirm exact `Meta` category/subcategory naming and formatting.
3. **Extract the exact contract**: identify all parameters (optionality, defaults), generic constraints, return types, edge-case behavior, security guards, and SSR safety.
4. **Author & translate**: write all language files in parallel, ensuring full semantic parity, accurate English signatures, and professional terminology.
