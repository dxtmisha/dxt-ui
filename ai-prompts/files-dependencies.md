---
name: files-dependencies
description: Build a minimal temporary Markdown file in ai-tmp/ listing all files in a target directory from zero to maximum local dependencies with clickable file links.
---

# Task: Create a Minimal Dependency-Ordered File List

Analyze all local dependencies between files inside a target directory and generate a **maximally simple** temporary Markdown file in `ai-tmp/` ordered from files with zero local dependencies to files with maximum dependencies, with clickable links on every file name.

### Execution Steps:

1. **Scan Target Directory**:
   - List all files inside the target directory.
   - Exclude `__tests__/` by default unless the user explicitly asks to include tests.

2. **Analyze Local Dependencies**:
   - Inspect direct imports and re-exports between files within the target directory (`.ts`, `.tsx`, `.vue`, `.js` runtime and `import type` imports, plus SCSS `@use` / `@import`).
   - Ignore external package imports and imports outside the target directory when computing local levels.
   - If a mutual type-only cycle exists (e.g., `basicTypes.ts` and `props.ts`), break the type-only back-edge by placing the lower-level base types file first.

3. **Topological Sort**:
   - Assign Level `0` to files with zero local dependencies, and `1 + max(level of local dependencies)` to all remaining files.
   - Sort files from lowest level to highest level (leaf files first, orchestrators/design components/barrel `index.ts` last), and alphabetically within the same level.

4. **Create Minimal Temporary File**:
   - Save the file to `ai-tmp/<target-name>-dependencies.md` (using kebab-case for `<target-name>`).
   - Keep the file **maximally simple**:
     - Only a `# <TargetName>` heading and a numbered list of clickable relative Markdown links (`[fileName](../path/to/fileName)`).
     - Do **not** add summary tables, descriptions, intro notes, dependency arrows (`→`), level headings, badges, emojis, or horizontal rules.
     - Ensure every relative link points to an existing file.

### Example Output:

```markdown
# MotionAxis

1. [basicTypes.ts](../packages/constructor/src/constructors/MotionAxis/basicTypes.ts)
2. [properties.json](../packages/constructor/src/constructors/MotionAxis/properties.json)
3. [style.scss](../packages/constructor/src/constructors/MotionAxis/style.scss)
4. [MotionAxisElement.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisElement.ts)
5. [props.ts](../packages/constructor/src/constructors/MotionAxis/props.ts)
6. [types.ts](../packages/constructor/src/constructors/MotionAxis/types.ts)
7. [MotionAxisInclude.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisInclude.ts)
8. [MotionAxisSelected.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisSelected.ts)
9. [MotionAxisStyles.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisStyles.ts)
10. [MotionAxisPrevious.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisPrevious.ts)
11. [MotionAxisStatus.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisStatus.ts)
12. [MotionAxisSlides.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisSlides.ts)
13. [MotionAxisGo.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxisGo.ts)
14. [MotionAxis.ts](../packages/constructor/src/constructors/MotionAxis/MotionAxis.ts)
15. [MotionAxisDesign.tsx](../packages/constructor/src/constructors/MotionAxis/MotionAxisDesign.tsx)
16. [index.ts](../packages/constructor/src/constructors/MotionAxis/index.ts)
```
