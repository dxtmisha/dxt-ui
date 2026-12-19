import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/PackageInit - Package Initializer`}),`
`,c.jsx(n.h1,{id:`packageinit-class`,children:`PackageInit Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PackageInit`}),` class is responsible for bootstrapping new package structures within the design system. It handles directory scanning and delegates individual file initialization to the `,c.jsx(n.code,{children:`PackageInitItem`}),` class, ensuring consistent environment setup based on provided templates and types.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Structure Bootstrapping`}),` — Automatically creates the necessary folder hierarchy for new packages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Template-Based Initialization`}),` — Supports different package types and template sets for flexible environment setup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Directory Handling`}),` — Identifies and processes empty or new directories within the package root.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle Management`}),` — Provides a single entry point for triggering the entire initialization sequence.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`PackageInit(type, templates, dir)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — The package type identifier (e.g., `,c.jsx(n.code,{children:`'functional'`}),`, `,c.jsx(n.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`templates?: string`}),` — Optional comma-separated list of templates to be applied.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — The base directory where packages are located (defaults to `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageInit } from '@dxtmisha/scripts'

// Initialize for a 'functional' package with default templates
const initializer = new PackageInit('functional', 'basic,test')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Starts the initialization process for all identified directories within the target path.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(n.h3,{id:`detailed-initialization-flow`,children:`Detailed Initialization Flow`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`make()`}),` method follows a specific sequence to ensure a clean package setup:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scanning`}),`: It scans the target `,c.jsx(n.code,{children:`dir`}),` to identify subdirectories that require initialization (typically empty ones).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Delegation`}),`: For each identified directory, it creates an instance of `,c.jsx(n.code,{children:`PackageInitItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Execution`}),`: It triggers the `,c.jsx(n.code,{children:`make()`}),` method on each `,c.jsx(n.code,{children:`PackageInitItem`}),`, which handles the actual file creation and template application.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`identifying-target-directories`,children:`Identifying Target Directories`}),`
`,c.jsxs(n.p,{children:[`The class uses the `,c.jsx(n.code,{children:`getDirs()`}),` internal method to find directories that are "empty" (contain no subdirectories), which are then treated as the roots for new package components.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected getDirs(): string[] {
  return PropertiesFile.readDir(this.dir)
    .filter(
      path => PropertiesFile.readDir([this.dir, path]).length === 0
    )
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};