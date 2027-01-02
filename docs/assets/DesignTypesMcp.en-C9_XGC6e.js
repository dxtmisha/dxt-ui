import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesMcp - MCP Server Resource Generator for AI`}),`
`,c.jsx(t.h1,{id:`class-designtypesmcp`,children:`Class DesignTypesMcp`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesMcp`}),` class generates, formats, and persists the Model Context Protocol (MCP) resource manifest (`,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`), enabling tool and context integration for AI agents.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Resource Registration`}),` — Formats `,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-description.md`}),`, screenshots, and prompt files into standard MCP resources.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic URI Resolution`}),` — Generates unique resource identifiers matching the `,c.jsx(t.code,{children:`<projectName>/<filePath>`}),` scheme.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Screenshot Integration`}),` — Scans the `,c.jsx(t.code,{children:`ai-screenshot`}),` directory and registers visual reference images with appropriate `,c.jsx(t.code,{children:`image/png`}),` MIME types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Config Persistence`}),` — Writes the complete resource array to `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — AI client instance providing project name resolution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompts: DesignTypesPrompts`}),` — Prompts manager providing prompt file metadata.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesPrompts,
  DesignTypesMcp
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
const mcp = new DesignTypesMcp(ai, prompts)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Compiles all project MCP resources (types, description, screenshots, prompts) and writes `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`checks`,children:`Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Checks whether the MCP server resources file exists.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const mcp = new DesignTypesMcp(ai, prompts)
await mcp.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};