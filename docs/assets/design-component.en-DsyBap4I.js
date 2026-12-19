import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-component - Component Scaffolding`}),`
`,c.jsx(n.h1,{id:`dxt-component`,children:`dxt-component`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-component`}),` command provides automated scaffolding for new design system components. It utilizes the `,c.jsx(n.code,{children:`ComponentCreator`}),` and `,c.jsx(n.code,{children:`ComponentItem`}),` classes to automatically detect empty folders inside `,c.jsx(n.code,{children:`src/components/`}),` and bootstrap a complete set of boilerplate template files for each new component.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Directory Scanning`}),`: Recursively scans `,c.jsx(n.code,{children:`src/components/`}),` to discover all empty component folders.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Comprehensive Template Scaffolding`}),`: Scaffolds 8 essential component files, including Vue SFC code, TypeScript types, index entry points, Storybook MDX/Stories, and AI prompts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Placeholder Replacement`}),`: Automatically substitutes component names (in PascalCase and kebab-case), current project name from `,c.jsx(n.code,{children:`package.json`}),`, and relative paths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Permission Management`}),`: Automatically sets proper file access permissions for generated files via `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Find Empty Directories`}),`: The `,c.jsx(n.code,{children:`ComponentCreator`}),` class scans `,c.jsx(n.code,{children:`src/components/`}),` via `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` and filters for folders containing zero files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Initialize Scaffolder`}),`: For each empty directory, it instantiates `,c.jsx(n.code,{children:`ComponentItem`}),`, which loads built-in templates (`,c.jsx(n.code,{children:`componentDocTemplates`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Contextual Replacements`}),`: Performs string replacements across templates and file names:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ComponentDoc`}),` -> PascalCase component name (e.g., `,c.jsx(n.code,{children:`Button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component-doc`}),` -> kebab-case component name (e.g., `,c.jsx(n.code,{children:`button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[project]`}),` -> package name from `,c.jsx(n.code,{children:`package.json`}),` (e.g., `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[path]`}),` -> relative component directory path (e.g., `,c.jsx(n.code,{children:`src/components/Button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(n.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Write Files`}),`: Processed files are written into the target component folder with proper execution/read permissions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(n.p,{children:[`Create an empty folder for your new component in `,c.jsx(n.code,{children:`src/components/`}),` (e.g., `,c.jsx(n.code,{children:`src/components/Badge`}),`) and run:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsxs(n.p,{children:[`Or configure it in the package's `,c.jsx(n.code,{children:`package.json`}),` scripts:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "component": "dxt-component"
  }
}
`})}),`
`,c.jsx(n.h2,{id:`generated-file-structure`,children:`Generated File Structure`}),`
`,c.jsx(n.p,{children:`For each detected component folder, 8 files are generated:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[ComponentName].vue`}),` — Base Vue 3 SFC component with `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`, types import, and base `,c.jsx(n.code,{children:`<style lang="scss">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — Component entry point with named export (`,c.jsx(n.code,{children:`export const [ComponentName]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` — TypeScript definitions for `,c.jsx(n.code,{children:`Props`}),`, `,c.jsx(n.code,{children:`Emits`}),`, `,c.jsx(n.code,{children:`Slots`}),`, and defaults.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`materials/prompt.md`}),` — AI prompt instructions for component materials.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subcomponents/.gitignore`}),` — Gitignore file for nested subcomponents directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/[ComponentName].mdx`}),` — Storybook MDX documentation file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/[ComponentName].stories.ts`}),` — Storybook Vue 3 stories definition for component preview.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/prompt.md`}),` — AI prompt instructions for component Wiki documentation.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};