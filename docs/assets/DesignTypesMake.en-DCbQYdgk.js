import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMake - Type Generation and Caching Engine for AI`}),`
`,c.jsx(n.h1,{id:`class-designtypesmake`,children:`Class DesignTypesMake`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesMake`}),` class is a high-performance engine for scanning compiled TypeScript declaration files (`,c.jsx(n.code,{children:`.d.ts`}),`), tracking modifications via MD5 hashes, stripping boilerplate metadata, and generating the consolidated `,c.jsx(n.code,{children:`ai-types.md`}),` artifact.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`MD5-Based File Caching`}),` — Calculates checksums for declaration files and caches AI optimizations in `,c.jsx(n.code,{children:`ai-types-list/`}),`, preventing redundant, costly API calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Declaration Cleansing`}),` — Strips internal imports, circular type references, and redundant annotations, normalizing types into clean contracts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`JavaScript Code Context`}),` — Scans and aggregates accompanying JavaScript source code to provide deep execution context for LLMs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single-File Consolidation`}),` — Merges dozens of fragmented `,c.jsx(n.code,{children:`.d.ts`}),` files into a compact, navigable `,c.jsx(n.code,{children:`ai-types.md`}),` document.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — AI client instance for optimizing declarations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — input declaration directory path (defaults to `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — compiled JavaScript directory path (defaults to `,c.jsx(n.code,{children:`PropertiesConfig.getDistDir()`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`getfullcontent-string`,children:c.jsx(n.code,{children:`getFullContent(): string`})}),`
`,c.jsx(n.p,{children:`Returns the combined and optimized type definition content across all declaration files.`}),`
`,c.jsx(n.h3,{id:`getfulljscontent-string`,children:c.jsx(n.code,{children:`getFullJsContent(): string`})}),`
`,c.jsx(n.p,{children:`Returns the combined JavaScript content across all filtered package source files.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Executes the full generation pipeline including cache validation, AI processing, and file persistence.`}),`
`,c.jsx(n.h3,{id:`makesave-this`,children:c.jsx(n.code,{children:`makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Generates full type definitions content and writes it directly to `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)

await makeTypes.make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};