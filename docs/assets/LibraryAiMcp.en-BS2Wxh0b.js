import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/LibraryAiMcp - TypeScript MCP Resource Module Generator`}),`
`,c.jsx(n.h1,{id:`class-libraryaimcp`,children:`Class LibraryAiMcp`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryAiMcp`}),` class generates the TypeScript module (`,c.jsx(n.code,{children:`ai-mcp-all-resources.ts`}),`) from the aggregated `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` manifest, enabling typed dynamic imports for MCP resources.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`TypeScript Module Compilation`}),` — Converts JSON resource lists into a strongly-typed TypeScript file with lazy dynamic import handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package-Level Grouping`}),` — Groups resources by npm package, generating clean variables like `,c.jsx(n.code,{children:`mcp<PackageName>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Content Loaders`}),` — Registers asynchronous `,c.jsx(n.code,{children:`read: () => import(...)`}),` loaders for both text markdown and image assets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Root ai-prompt.md Integration`}),` — Automatically incorporates the root `,c.jsx(n.code,{children:`ai-prompt.md`}),` into the global MCP resource registry if present.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`source: PropertiesFilePath | Record<string, unknown>[]`}),` — `,c.jsxs(n.em,{children:[`(optional, default `,c.jsx(n.code,{children:`UI_FILE_AI_MCP_ALL`}),`)`]}),` Path to JSON file or resource records array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileTs: PropertiesFilePath`}),` — `,c.jsxs(n.em,{children:[`(optional, default `,c.jsx(n.code,{children:`UI_FILE_AI_MCP_ALL_TS`}),`)`]}),` Path to target TypeScript output file.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`getresources-recordstring-unknown`,children:c.jsx(n.code,{children:`getResources(): Record<string, unknown>[]`})}),`
`,c.jsx(n.p,{children:`Returns the array of parsed MCP resources.`}),`
`,c.jsx(n.h3,{id:`isprompt-boolean`,children:c.jsx(n.code,{children:`isPrompt(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Checks if the root `,c.jsx(n.code,{children:`ai-prompt.md`}),` exists.`]}),`
`,c.jsx(n.h3,{id:`make-void`,children:c.jsx(n.code,{children:`make(): void`})}),`
`,c.jsxs(n.p,{children:[`Parses `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` and writes `,c.jsx(n.code,{children:`ai-mcp-all-resources.ts`}),`.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
mcp.make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};