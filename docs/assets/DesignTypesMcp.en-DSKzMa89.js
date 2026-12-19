import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMcp - MCP Server Resource Generator for AI`}),`
`,c.jsx(n.h1,{id:`class-designtypesmcp`,children:`Class DesignTypesMcp`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesMcp`}),` class generates, formats, and persists the Model Context Protocol (MCP) resource manifest (`,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`), enabling tool and context integration for AI agents.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Resource Registration`}),` — Formats `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-description.md`}),`, screenshots, and prompt files into standard MCP resources.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic URI Resolution`}),` — Generates unique resource identifiers matching the `,c.jsx(n.code,{children:`<projectName>/<filePath>`}),` scheme.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Screenshot Integration`}),` — Scans the `,c.jsx(n.code,{children:`ai-screenshot`}),` directory and registers visual reference images with appropriate `,c.jsx(n.code,{children:`image/png`}),` MIME types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Config Persistence`}),` — Writes the complete resource array to `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — AI client instance providing project name resolution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompts: DesignTypesPrompts`}),` — Prompts manager providing prompt file metadata.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesPrompts,
  DesignTypesMcp
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
const mcp = new DesignTypesMcp(ai, prompts)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(n.p,{children:[`Compiles all project MCP resources (types, description, screenshots, prompts) and writes `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mcp = new DesignTypesMcp(ai, prompts)
await mcp.make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};