---
name: tools-list-directory-files-by-local-dependency-order
description: Build a minimal temporary Markdown file that lists all files of a target directory ordered from zero local dependencies to the maximum, with clickable links. Use when asked to show the file dependency order, reading order, or build order of a directory, module, or component.
---

# Task: Create a Minimal Dependency-Ordered File List

Analyze the local dependencies between the files inside a target directory and create a **maximally simple** temporary Markdown file. The files are ordered from those with zero local dependencies to those with the most, and every file name is a clickable link.

## Temporary Folder
Save the result in the project's temporary folder for AI output (e.g., `ai-tmp/`). If the developer or the project rules specify another location, use that one. If no such folder exists, create `ai-tmp/` in the project root.

## Execution Steps

1. **Scan the target directory**
   - List all files inside the target directory (recursively).
   - Exclude test folders (e.g., `__tests__/`) by default, unless the developer explicitly asks to include tests.

2. **Analyze local dependencies**
   - Inspect direct imports and re-exports between files inside the target directory: runtime and type-only imports in `.ts`, `.tsx`, `.vue`, `.js` files, plus `@use` / `@import` / `@forward` in stylesheets.
   - Ignore imports of external packages and imports of files outside the target directory.
   - If two files import each other only through types (a type-only cycle), break the cycle by placing the lower-level base types file first.

3. **Sort topologically**
   - Level `0` — files with no local dependencies.
   - Every other file — level `1 + max(level of its local dependencies)`.
   - Order files from the lowest level to the highest (leaf files first; orchestrators, UI/entry files, and barrel `index` files last). Within one level, sort alphabetically.

4. **Create the file**
   - Save it as `<temporary-folder>/<target-name>-dependencies.md` (kebab-case `<target-name>`).
   - Keep it **maximally simple**:
     - Only a `# <TargetName>` heading and a numbered list of clickable relative Markdown links: `[fileName](../path/to/fileName)`.
     - Do **not** add tables, descriptions, intro notes, dependency arrows, level headings, badges, emojis, or horizontal rules.
   - Make sure every relative link is correct for the location of the created file and points to an existing file.

## Example Output
Target directory: `src/modules/Slider/`, result saved to `ai-tmp/slider-dependencies.md`:

```markdown
# Slider

1. [types.ts](../src/modules/Slider/types.ts)
2. [constants.ts](../src/modules/Slider/constants.ts)
3. [style.scss](../src/modules/Slider/style.scss)
4. [SliderItem.ts](../src/modules/Slider/SliderItem.ts)
5. [SliderState.ts](../src/modules/Slider/SliderState.ts)
6. [Slider.ts](../src/modules/Slider/Slider.ts)
7. [SliderView.tsx](../src/modules/Slider/SliderView.tsx)
8. [index.ts](../src/modules/Slider/index.ts)
```
