import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiMcp - TypeScript MCP Resource Module Generator`}),`
`,c.jsx(t.h1,{id:`class-libraryaimcp`,children:`Class LibraryAiMcp`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryAiMcp`}),` class generates the TypeScript module (`,c.jsx(t.code,{children:`ai-mcp-all-resources.ts`}),`) from the aggregated `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` manifest, enabling typed dynamic imports for MCP resources.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`TypeScript Module Compilation`}),` — Converts JSON resource lists into a strongly-typed TypeScript file with lazy dynamic import handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package-Level Grouping`}),` — Groups resources by npm package, generating clean variables like `,c.jsx(t.code,{children:`mcp<PackageName>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Content Loaders`}),` — Registers asynchronous `,c.jsx(t.code,{children:`read: () => import(...)`}),` loaders for both text markdown and image assets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Root ai-prompt.md Integration`}),` — Automatically incorporates the root `,c.jsx(t.code,{children:`ai-prompt.md`}),` into the global MCP resource registry if present.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`source: PropertiesFilePath | Record<string, unknown>[]`}),` — `,c.jsxs(t.em,{children:[`(optional, default `,c.jsx(t.code,{children:`UI_FILE_AI_MCP_ALL`}),`)`]}),` Path to JSON file or resource records array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileTs: PropertiesFilePath`}),` — `,c.jsxs(t.em,{children:[`(optional, default `,c.jsx(t.code,{children:`UI_FILE_AI_MCP_ALL_TS`}),`)`]}),` Path to target TypeScript output file.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`getresources-recordstring-unknown`,children:c.jsx(t.code,{children:`getResources(): Record<string, unknown>[]`})}),`
`,c.jsx(t.p,{children:`Returns the array of parsed MCP resources.`}),`
`,c.jsx(t.h3,{id:`isprompt-boolean`,children:c.jsx(t.code,{children:`isPrompt(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Checks if the root `,c.jsx(t.code,{children:`ai-prompt.md`}),` exists.`]}),`
`,c.jsx(t.h3,{id:`make-void`,children:c.jsx(t.code,{children:`make(): void`})}),`
`,c.jsxs(t.p,{children:[`Parses `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` and writes `,c.jsx(t.code,{children:`ai-mcp-all-resources.ts`}),`.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
mcp.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};