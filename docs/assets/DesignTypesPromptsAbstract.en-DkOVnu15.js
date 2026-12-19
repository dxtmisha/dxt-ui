import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesPromptsAbstract - Abstract AI Prompts and Rules Manager`}),`
`,c.jsx(n.h1,{id:`class-designtypespromptsabstract`,children:`Class DesignTypesPromptsAbstract`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesPromptsAbstract`}),` class provides the base abstract architecture for discovering, analyzing, caching, and compiling AI prompts and rule definitions (`,c.jsx(n.code,{children:`ai-resources/`}),`) into mandatory agent directives.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prompt Discovery`}),`: Recursively scans prompt and rule markdown files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental MD5 Caching`}),`: Generates and manages individual JSON metadata cache files in `,c.jsx(n.code,{children:`ai-types-list/ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI Rule Summarization`}),`: Uses LLM prompts to extract concise document titles and descriptions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mandatory Directives Compilation`}),`: Generates formatted mandatory rule triggers for inclusion in project descriptions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptsDir: string`}),` — relative path to prompt files directory (default: `,c.jsx(n.code,{children:`'ai-resources'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — instance of `,c.jsx(n.code,{children:`DesignTypesAi`}),` for AI operations and project name resolution.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`abstract-getcachelist-designtypespromptcachelist`,children:c.jsx(n.code,{children:`abstract getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(n.p,{children:`Retrieves prompt metadata list from cache.`}),`
`,c.jsx(n.h3,{id:`abstract-make-promisethis`,children:c.jsx(n.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Processes prompt files and updates metadata cache.`}),`
`,c.jsx(n.h3,{id:`abstract-toaiprompts-promisestring`,children:c.jsx(n.code,{children:`abstract toAiPrompts(): Promise<string>`})}),`
`,c.jsx(n.p,{children:`Compiles formatted mandatory AI rule directives from prompts.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};