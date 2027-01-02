import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-component - Component Scaffolding`}),`
`,c.jsx(t.h1,{id:`dxt-component`,children:`dxt-component`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-component`}),` command provides automated scaffolding for new design system components. It utilizes the `,c.jsx(t.code,{children:`ComponentCreator`}),` and `,c.jsx(t.code,{children:`ComponentItem`}),` classes to automatically detect empty folders inside `,c.jsx(t.code,{children:`src/components/`}),` and bootstrap a complete set of boilerplate template files for each new component.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Directory Scanning`}),`: Recursively scans `,c.jsx(t.code,{children:`src/components/`}),` to discover all empty component folders.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Comprehensive Template Scaffolding`}),`: Scaffolds 8 essential component files, including Vue SFC code, TypeScript types, index entry points, Storybook MDX/Stories, and AI prompts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Placeholder Replacement`}),`: Automatically substitutes component names (in PascalCase and kebab-case), current project name from `,c.jsx(t.code,{children:`package.json`}),`, and relative paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Permission Management`}),`: Automatically sets proper file access permissions for generated files via `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Find Empty Directories`}),`: The `,c.jsx(t.code,{children:`ComponentCreator`}),` class scans `,c.jsx(t.code,{children:`src/components/`}),` via `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` and filters for folders containing zero files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Initialize Scaffolder`}),`: For each empty directory, it instantiates `,c.jsx(t.code,{children:`ComponentItem`}),`, which loads built-in templates (`,c.jsx(t.code,{children:`componentDocTemplates`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Contextual Replacements`}),`: Performs string replacements across templates and file names:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ComponentDoc`}),` -> PascalCase component name (e.g., `,c.jsx(t.code,{children:`Button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component-doc`}),` -> kebab-case component name (e.g., `,c.jsx(t.code,{children:`button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[project]`}),` -> package name from `,c.jsx(t.code,{children:`package.json`}),` (e.g., `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[path]`}),` -> relative component directory path (e.g., `,c.jsx(t.code,{children:`src/components/Button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(t.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Write Files`}),`: Processed files are written into the target component folder with proper execution/read permissions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Create an empty folder for your new component in `,c.jsx(t.code,{children:`src/components/`}),` (e.g., `,c.jsx(t.code,{children:`src/components/Badge`}),`) and run:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsxs(t.p,{children:[`Or configure it in the package's `,c.jsx(t.code,{children:`package.json`}),` scripts:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "component": "dxt-component"
  }
}
`})}),`
`,c.jsx(t.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(t.p,{children:`For each detected component folder, 8 files are generated:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[ComponentName].vue`}),` — Base Vue 3 SFC component with `,c.jsx(t.code,{children:`<script setup lang="ts">`}),`, types import, and base `,c.jsx(t.code,{children:`<style lang="scss">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — Component entry point with named export (`,c.jsx(t.code,{children:`export const [ComponentName]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` — TypeScript definitions for `,c.jsx(t.code,{children:`Props`}),`, `,c.jsx(t.code,{children:`Emits`}),`, `,c.jsx(t.code,{children:`Slots`}),`, and defaults.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`materials/prompt.md`}),` — AI prompt instructions for component materials.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subcomponents/.gitignore`}),` — Gitignore file for nested subcomponents directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/[ComponentName].mdx`}),` — Storybook MDX documentation file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/[ComponentName].stories.ts`}),` — Storybook Vue 3 stories definition for component preview.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/prompt.md`}),` — AI prompt instructions for component Wiki documentation.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};