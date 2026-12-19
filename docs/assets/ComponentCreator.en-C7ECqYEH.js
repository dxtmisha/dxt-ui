import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/ComponentCreator - Automatic Component Scaffolding`}),`
`,c.jsx(n.h1,{id:`componentcreator-class`,children:`ComponentCreator Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ComponentCreator`}),` class is an automation utility designed to discover empty directories inside `,c.jsx(n.code,{children:`src/components/`}),` and scaffold their initial component structure. It scans configured component paths and bootstraps a full set of boilerplate files using `,c.jsx(n.code,{children:`ComponentItem`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Discovery`}),`: Recursively scans `,c.jsx(n.code,{children:`src/components/`}),` using `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Empty Folder Filtering`}),`: Filters for folders that contain zero files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Batch Scaffolding`}),`: Instantiates `,c.jsx(n.code,{children:`ComponentItem`}),` for each detected empty folder to generate all essential component files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design System Consistency`}),`: Enforces a unified baseline architecture for all newly created components.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize an instance of `,c.jsx(n.code,{children:`ComponentCreator`}),`. It automatically targets the standard components directory `,c.jsx(n.code,{children:`src/components/`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts'

const creator = new ComponentCreator()
creator.make()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Primary orchestration method:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Calls `,c.jsx(n.code,{children:`getDirs()`}),` to obtain a list of empty directory paths.`]}),`
`,c.jsxs(n.li,{children:[`For each detected path, creates a `,c.jsx(n.code,{children:`ComponentItem(path)`}),` instance and invokes `,c.jsx(n.code,{children:`.make()`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDirs(): string[]`}),` — Scans `,c.jsx(n.code,{children:`UI_DIRS_COMPONENTS`}),` (`,c.jsx(n.code,{children:`src/components/`}),`) via `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` and returns an array of folder paths where `,c.jsx(n.code,{children:`PropertiesFile.readDir(getComponentPaths(path)).length === 0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example-usage`,children:`Example Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts'

// Scan and bootstrap all empty component directories
new ComponentCreator().make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};