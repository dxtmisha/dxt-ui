---
name: doc-composable
description: Generate industrial-grade multilingual MDX documentation for Vue/TypeScript composables (English, Russian, Vietnamese) with Storybook Meta tags.
---

# Task: MDX Documentation Generation for Composables

Act as a documentation specialist for the `dxt-ui` project. Your goal is to generate comprehensive, industrial-grade documentation for Vue/TypeScript composable functions (`use*` / `executeUse*`) in MDX format for Storybook.

## General Requirements

- **Format**: MDX with Storybook `Meta` tags.
- **Languages**: Always generate three separate, semantically identical files:
  - `src/storybook/composables/<composableName>/<composableName>.en.mdx` (English)
  - `src/storybook/composables/<composableName>/<composableName>.ru.mdx` (Russian)
  - `src/storybook/composables/<composableName>/<composableName>.vi.mdx` (Vietnamese)
  (relative to the current package root, e.g., `packages/functional/`).
- **Style**: Technical, concise, and structured. Highlight key architectural concepts in **bold**.
- **Consistency**: All three translations must be logically identical and strictly match the actual TypeScript implementation. Keep TypeScript identifiers, signatures, parameter names, and type names in English; localize headings, prose descriptions, and inline code comments per language.
- **Clean Examples**: Avoid explicit TypeScript generic arguments and unnecessary type annotations in usage examples whenever TypeScript infers them automatically.

---

## Meta Tag & File Header

Every file starts with the `Meta` import and tag using the `@dxtmisha/<lang>/<pkg>/Composables/...` hierarchy (where `<pkg>` is the package name without `@dxtmisha/`, e.g., `functional`):

- **English (`.en.mdx`)**:
  ```mdx
  import { Meta } from '@storybook/addon-docs/blocks'

  <Meta title='@dxtmisha/en/<pkg>/Composables/<composableName> - <Short Description>'/>

  # `<composableName>`
  ```
- **Russian (`.ru.mdx`)**:
  ```mdx
  import { Meta } from '@storybook/addon-docs/blocks'

  <Meta title='@dxtmisha/ru/<pkg>/Composables/<composableName> - <Короткое описание>'/>

  # `<composableName>`
  ```
- **Vietnamese (`.vi.mdx`)**:
  ```mdx
  import { Meta } from '@storybook/addon-docs/blocks'

  <Meta title='@dxtmisha/vi/<pkg>/Composables/<composableName> - <Mô tả ngắn>'/>

  # `<composableName>`
  ```

---

## Document Structure

1. **Header & Title**:
   - `Meta` block followed by `# \`<composableName>\`` (composable name wrapped in backticks).

2. **Description & Deprecation Notice**:
   - A clear paragraph explaining the purpose, reactivity model, responsibilities, and key benefits of the composable.
   - *(Optional)* If the composable is marked `@deprecated`, add a warning callout at the top of the description:
     - EN: `> **⚠️ Deprecated** — This composable is deprecated and not recommended for new code.`
     - RU: `> **⚠️ Устарел** — Эта функция устарела и не рекомендуется к использованию.`
     - VI: `> **⚠️ Không còn được hỗ trợ** — Composable này đã lỗi thời và không được khuyến khích sử dụng.`
   - *(Optional)* For complex composables (e.g., lazy initialization, global scope, cross-tab synchronization), include a brief **Key Features** (`## Key Features` / `## Ключевые особенности` / `## Tính năng chính`) bulleted list.

3. **Parameters** *(Optional — include if the composable accepts arguments)*:
   - Use bold label: `**Parameters:**` / `**Параметры:**` / `**Tham số:**`.
   - Format items as `- \`name: type\` — detailed description.` (include `?` and default values where applicable).
   - If a parameter accepts a configuration or options object, document its properties in a nested indented list:
     ```markdown
     - `setup: UseSetupObject` — Configuration object:
       - `propName?: propType` — property description.
     ```

4. **Generic Constraints** *(Optional — include if the composable declares TypeScript generics)*:
   - Add an H3 subheading:
     - EN: `### Generic Constraints`
     - RU: `### Ограничения дженериков (Generic Constraints)`
     - VI: `### Ràng buộc Generic (Generic Constraints)`
   - Document each type parameter, e.g.:
     `- \`T extends Record<string, unknown>\` — description of the type parameter.`

5. **Returns**:
   - Use bold label: `**Returns (\`ReturnType\`):**` / `**Возвращает (\`ReturnType\`):**` / `**Trả về (\`ReturnType\`):**` (or without `(\`ReturnType\`)` when summarizing a single `Ref`).
   - Describe the returned reactive reference (`Ref` / `ComputedRef`) or structured object. When returning an object with reactive fields and methods, group or list every property cleanly:
     ```markdown
     - `propName: ComputedRef<T>` — description.
     - `reset(): Promise<void>` — description.
     ```

6. **Usage Example**:
   - H2 section: `## Example` (or `## Usage Example`) / `## Пример` / `## Ví dụ`.
   - Include a `typescript` code block importing from `@dxtmisha/<pkg>` and demonstrating realistic usage (in a Vue component `setup()` or service composable), omitting explicit generic arguments when inferred.

7. **Additional Architectural & SSR Sections** *(Optional — include when applicable)*:
   - H2 sections covering critical runtime mechanics, such as:
     - `## SSR & Initialization` / `## SSR и инициализация` / `## SSR và khởi tạo` (e.g., `ServerStorage`, `initSsr()`, `onServerPrefetch`, `isDomRuntime()` safety);
     - `## Lazy Initialization` / `## Ленивая инициализация` / `## Khởi tạo lười` or `## Architecture` / `## Архитектура` / `## Kiến trúc` (`executeUseGlobal` / `executeUseLocal` / `executeUseProvide`, `BroadcastChannel`, `onScopeDispose` / `onWatcherCleanup` cleanup).

---

## Execution Strategy

1. **Inspect Source & Related Types**: Read the composable implementation and all referenced `*Types.ts` interfaces/types completely.
2. **Verify Existing Docs Style**: Check neighboring folders in `src/storybook/composables/` to confirm exact `<Meta title='...'/>` naming and formatting.
3. **Extract Exact Contract**: Identify all parameters (optionality, defaults), generic constraints, reactive return types, side effects, cleanup hooks, and SSR behavior.
4. **Author & Translate**: Write `.en.mdx`, `.ru.mdx`, and `.vi.mdx` in parallel, ensuring 100% semantic parity, accurate English TypeScript signatures, and professional technical terminology in all three languages.
