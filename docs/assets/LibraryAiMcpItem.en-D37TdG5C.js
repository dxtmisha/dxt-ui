import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiMcpItem - Single Package MCP Resource Handler`}),`
`,c.jsx(t.h1,{id:`class-libraryaimcpitem`,children:`Class LibraryAiMcpItem`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryAiMcpItem`}),` class represents an individual package directory during global MCP manifest aggregation and handles discovering and parsing `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` files.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Manifest Existence Checking`}),` — Verifies presence of `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` inside the package directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Parsing`}),` — Reads and validates arrays of MCP resource definitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Segment Resolution`}),` — Operates on segment arrays for cross-platform file path resolution.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — `,c.jsxs(t.em,{children:[`(optional, default `,c.jsx(t.code,{children:`[]`}),`)`]}),` Path segments to package directory.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`ismcp-boolean`,children:c.jsx(t.code,{children:`isMcp(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` exists in the target directory.`]}),`
`,c.jsx(t.h3,{id:`make-recordstring-any--undefined`,children:c.jsx(t.code,{children:`make(): Record<string, any>[] | undefined`})}),`
`,c.jsxs(t.p,{children:[`Reads and returns the array of MCP resource definitions or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])

if (item.isMcp()) {
  const resources = item.make()
  console.log(resources)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};