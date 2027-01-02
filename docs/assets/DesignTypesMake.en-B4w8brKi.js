import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMake - Type Generation and Caching Engine for AI`}),`
`,c.jsx(t.h1,{id:`class-designtypesmake`,children:`Class DesignTypesMake`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesMake`}),` class is a high-performance engine for scanning compiled TypeScript declaration files (`,c.jsx(t.code,{children:`.d.ts`}),`), tracking modifications via MD5 hashes, stripping boilerplate metadata, and generating the consolidated `,c.jsx(t.code,{children:`ai-types.md`}),` artifact.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`MD5-Based File Caching`}),` — Calculates checksums for declaration files and caches AI optimizations in `,c.jsx(t.code,{children:`ai-types-list/`}),`, preventing redundant, costly API calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Declaration Cleansing`}),` — Strips internal imports, circular type references, and redundant annotations, normalizing types into clean contracts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`JavaScript Code Context`}),` — Scans and aggregates accompanying JavaScript source code to provide deep execution context for LLMs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single-File Consolidation`}),` — Merges dozens of fragmented `,c.jsx(t.code,{children:`.d.ts`}),` files into a compact, navigable `,c.jsx(t.code,{children:`ai-types.md`}),` document.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — AI client instance for optimizing declarations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — input declaration directory path (defaults to `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — compiled JavaScript directory path (defaults to `,c.jsx(t.code,{children:`PropertiesConfig.getDistDir()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`getfullcontent-string`,children:c.jsx(t.code,{children:`getFullContent(): string`})}),`
`,c.jsx(t.p,{children:`Returns the combined and optimized type definition content across all declaration files.`}),`
`,c.jsx(t.h3,{id:`getfulljscontent-string`,children:c.jsx(t.code,{children:`getFullJsContent(): string`})}),`
`,c.jsx(t.p,{children:`Returns the combined JavaScript content across all filtered package source files.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Executes the full generation pipeline including cache validation, AI processing, and file persistence.`}),`
`,c.jsx(t.h3,{id:`makesave-this`,children:c.jsx(t.code,{children:`makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Generates full type definitions content and writes it directly to `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)

await makeTypes.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};