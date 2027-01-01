import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/ComponentCreator - Automatic Component Scaffolding`}),`
`,c.jsx(t.h1,{id:`componentcreator-class`,children:`ComponentCreator Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ComponentCreator`}),` class is an automation utility designed to discover empty directories inside `,c.jsx(t.code,{children:`src/components/`}),` and scaffold their initial component structure. It scans configured component paths and bootstraps a full set of boilerplate files using `,c.jsx(t.code,{children:`ComponentItem`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Discovery`}),`: Recursively scans `,c.jsx(t.code,{children:`src/components/`}),` using `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Empty Folder Filtering`}),`: Filters for folders that contain zero files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Batch Scaffolding`}),`: Instantiates `,c.jsx(t.code,{children:`ComponentItem`}),` for each detected empty folder to generate all essential component files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design System Consistency`}),`: Enforces a unified baseline architecture for all newly created components.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize an instance of `,c.jsx(t.code,{children:`ComponentCreator`}),`. It automatically targets the standard components directory `,c.jsx(t.code,{children:`src/components/`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts/ui'

const creator = new ComponentCreator()
creator.make()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Primary orchestration method:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Calls `,c.jsx(t.code,{children:`getDirs()`}),` to obtain a list of empty directory paths.`]}),`
`,c.jsxs(t.li,{children:[`For each detected path, creates a `,c.jsx(t.code,{children:`ComponentItem(path)`}),` instance and invokes `,c.jsx(t.code,{children:`.make()`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDirs(): string[]`}),` — Scans `,c.jsx(t.code,{children:`UI_DIRS_COMPONENTS`}),` (`,c.jsx(t.code,{children:`src/components/`}),`) via `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` and returns an array of folder paths where `,c.jsx(t.code,{children:`PropertiesFile.readDir(getComponentPaths(path)).length === 0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example-usage`,children:`Example Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts/ui'

// Scan and bootstrap all empty component directories
new ComponentCreator().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};