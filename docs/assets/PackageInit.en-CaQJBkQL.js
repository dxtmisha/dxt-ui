import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/PackageInit - Package Initializer`}),`
`,c.jsx(t.h1,{id:`packageinit-class`,children:`PackageInit Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PackageInit`}),` class is responsible for bootstrapping new package structures within the design system. It handles directory scanning and delegates individual file initialization to the `,c.jsx(t.code,{children:`PackageInitItem`}),` class, ensuring consistent environment setup based on provided templates and types.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Structure Bootstrapping`}),` — Automatically creates the necessary folder hierarchy for new packages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Template-Based Initialization`}),` — Supports different package types and template sets for flexible environment setup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Directory Handling`}),` — Identifies and processes empty or new directories within the package root.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle Management`}),` — Provides a single entry point for triggering the entire initialization sequence.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`PackageInit(type, templates, dir)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — The package type identifier (e.g., `,c.jsx(t.code,{children:`'functional'`}),`, `,c.jsx(t.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`templates?: string`}),` — Optional comma-separated list of templates to be applied.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — The base directory where packages are located (defaults to `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageInit } from '@dxtmisha/scripts'

// Initialize for a 'functional' package with default templates
const initializer = new PackageInit('functional', 'basic,test')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Starts the initialization process for all identified directories within the target path.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`operations`,children:`Operations`}),`
`,c.jsx(t.h3,{id:`detailed-initialization-flow`,children:`Detailed Initialization Flow`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`make()`}),` method follows a specific sequence to ensure a clean package setup:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scanning`}),`: It scans the target `,c.jsx(t.code,{children:`dir`}),` to identify subdirectories that require initialization (typically empty ones).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Delegation`}),`: For each identified directory, it creates an instance of `,c.jsx(t.code,{children:`PackageInitItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Execution`}),`: It triggers the `,c.jsx(t.code,{children:`make()`}),` method on each `,c.jsx(t.code,{children:`PackageInitItem`}),`, which handles the actual file creation and template application.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`identifying-target-directories`,children:`Identifying Target Directories`}),`
`,c.jsxs(t.p,{children:[`The class uses the `,c.jsx(t.code,{children:`getDirs()`}),` internal method to find directories that are "empty" (contain no subdirectories), which are then treated as the roots for new package components.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected getDirs(): string[] {
  return PropertiesFile.readDir(this.dir)
    .filter(
      path => PropertiesFile.readDir([this.dir, path]).length === 0
    )
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};