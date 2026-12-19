import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/LibraryAiMcpItem - Single Package MCP Resource Handler`}),`
`,c.jsx(n.h1,{id:`class-libraryaimcpitem`,children:`Class LibraryAiMcpItem`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryAiMcpItem`}),` class represents an individual package directory during global MCP manifest aggregation and handles discovering and parsing `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` files.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Manifest Existence Checking`}),` — Verifies presence of `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` inside the package directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Parsing`}),` — Reads and validates arrays of MCP resource definitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Segment Resolution`}),` — Operates on segment arrays for cross-platform file path resolution.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — `,c.jsxs(n.em,{children:[`(optional, default `,c.jsx(n.code,{children:`[]`}),`)`]}),` Path segments to package directory.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`ismcp-boolean`,children:c.jsx(n.code,{children:`isMcp(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` exists in the target directory.`]}),`
`,c.jsx(n.h3,{id:`make-recordstring-any--undefined`,children:c.jsx(n.code,{children:`make(): Record<string, any>[] | undefined`})}),`
`,c.jsxs(n.p,{children:[`Reads and returns the array of MCP resource definitions or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcpItem } from '@dxtmisha/scripts'

const item = new LibraryAiMcpItem(['packages', 'core'])

if (item.isMcp()) {
  const resources = item.make()
  console.log(resources)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};