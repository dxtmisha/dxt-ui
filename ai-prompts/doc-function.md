---
name: doc-function
description: Generate industrial-grade multilingual MDX documentation for TypeScript functions and utilities (English, Russian, Vietnamese) with Storybook Meta tags.
---

# Task: MDX Documentation Generation for Functions

Act as a documentation specialist for the `dxt-ui` project. Your goal is to generate comprehensive, industrial-grade documentation for TypeScript/JavaScript utility and helper functions in MDX format for Storybook.

## General Requirements

- **Format**: MDX with Storybook `Meta` tags.
- **Languages**: Always generate three separate, semantically identical files:
  - `src/storybook/functions/<functionName>/<functionName>.en.mdx` (English)
  - `src/storybook/functions/<functionName>/<functionName>.ru.mdx` (Russian)
  - `src/storybook/functions/<functionName>/<functionName>.vi.mdx` (Vietnamese)
  (relative to the current package root, e.g., `packages/functional-basic/` or `packages/functional/`).
- **Style**: Technical, concise, and structured. Highlight key concepts and mechanisms in **bold**.
- **Consistency**: All three translations must be logically identical and strictly match the actual TypeScript implementation. Keep TypeScript identifiers, signatures, parameter names, and type names in English; localize headings, prose descriptions, and inline code comments per language.
- **Clean Examples**: Avoid explicit TypeScript generic arguments and unnecessary type annotations in usage examples whenever TypeScript infers them automatically.

---

## Meta Tag & File Header

Every file starts with the `Meta` import and tag matching the package's existing `src/storybook/functions/` hierarchy (where `<pkg>` is the package name without `@dxtmisha/`, e.g., `functional-basic` or `functional`).

If the package groups functions into localized subcategories (e.g., `DOM & Elements` / `DOM и элементы` / `DOM & Phần tử` in `functional-basic`), include `<Subcategory>/`; otherwise use `Functions/<functionName> - ...` (as in `functional`):

- **English (`.en.mdx`)**:
  ```mdx
  import { Meta } from '@storybook/addon-docs/blocks'

  <Meta title='@dxtmisha/en/<pkg>/Functions/<SubcategoryOptional><functionName> - <Short Description>'/>

  # `<functionName>`
  ```
- **Russian (`.ru.mdx`)**:
  ```mdx
  import { Meta } from '@storybook/addon-docs/blocks'

  <Meta title='@dxtmisha/ru/<pkg>/Functions/<SubcategoryOptional><functionName> - <Короткое описание>'/>

  # `<functionName>`
  ```
- **Vietnamese (`.vi.mdx`)**:
  ```mdx
  import { Meta } from '@storybook/addon-docs/blocks'

  <Meta title='@dxtmisha/vi/<pkg>/Functions/<SubcategoryOptional><functionName> - <Mô tả ngắn>'/>

  # `<functionName>`
  ```

---

## Document Structure

1. **Header & Title**:
   - `Meta` block followed by `# \`<functionName>\`` (function name wrapped in backticks).

2. **Description & Deprecation Notice**:
   - A clear paragraph explaining the purpose, responsibility, behavior, and key benefits of the function.
   - *(Optional)* If the function is marked `@deprecated`, add a warning callout at the top of the description:
     - EN: `> **⚠️ Deprecated** — This function is deprecated and not recommended for new code.`
     - RU: `> **⚠️ Устарел** — Эта функция устарела и не рекомендуется к использованию.`
     - VI: `> **⚠️ Không còn được hỗ trợ** — Hàm này đã lỗi thời và không được khuyến khích sử dụng.`

3. **How It Works / Logic Details** *(Optional — include if the function implements a non-trivial algorithm or specific mechanics)*:
   - H2 or H3 section (e.g., `## How it works` / `## Как это работает` / `## Cách thức hoạt động`, or `### Specifics (Merge Mechanism)` / `### Особенности работы`).
   - Detailed breakdown of internal behavior, edge-case rules, SSR guards, or data transformation steps.

4. **Parameters** *(Optional — include if the function accepts arguments)*:
   - Use bold label: `**Parameters:**` / `**Параметры:**` / `**Tham số:**`.
   - Format items as `- \`name: type\` — detailed description.` (include `?` and default values where applicable).
   - If a parameter accepts an options/configuration object, document its properties in a nested indented list:
     ```markdown
     - `options: FunctionOptions` — Configuration options:
       - `propName?: propType` — property description.
     ```

5. **Generic Constraints** *(Optional — include if the function declares TypeScript generics)*:
   - Add an H3 subheading:
     - EN: `### Generic Constraints`
     - RU: `### Ограничения дженериков (Generic Constraints)`
     - VI: `### Ràng buộc Generic (Generic Constraints)`
   - Document each type parameter, e.g.:
     `- \`T extends Record<string, unknown>\` — description of the type parameter.`

6. **Returns**:
   - Use bold label: `**Returns:**` (or `**Returns (\`ReturnType\`):**`) / `**Возвращает:**` / `**Trả về:**`.
   - Describe the return value, type, and edge-case outputs. If the function returns a structured object, document its properties in a list:
     ```markdown
     - `propName: propType` — property description.
     ```

7. **Usage Examples**:
   - H2 section: `## Examples` (or `## Example`) / `## Примеры` / `## Ví dụ`.
   - Include a `typescript` code block importing from `@dxtmisha/<pkg>` and demonstrating practical calls with inputs and expected outputs (via inline comments), omitting explicit generic arguments when inferred.

---

## Execution Strategy

1. **Inspect Source & Related Types**: Read the function implementation and all referenced `*Types.ts` interfaces/types completely.
2. **Verify Existing Docs Style**: Check neighboring folders in `src/storybook/functions/` to confirm exact `<Meta title='...'/>` category/subcategory naming and formatting.
3. **Extract Exact Contract**: Identify all parameters (optionality, defaults), generic constraints, return types, edge-case behavior, security guards, and SSR safety.
4. **Author & Translate**: Write `.en.mdx`, `.ru.mdx`, and `.vi.mdx` in parallel, ensuring 100% semantic parity, accurate English TypeScript signatures, and professional technical terminology in all three languages.
