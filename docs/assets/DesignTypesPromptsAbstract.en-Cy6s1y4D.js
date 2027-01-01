import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesPromptsAbstract - Abstract AI Prompts and Rules Manager`}),`
`,c.jsx(t.h1,{id:`class-designtypespromptsabstract`,children:`Class DesignTypesPromptsAbstract`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesPromptsAbstract`}),` class provides the base abstract architecture for discovering, analyzing, caching, and compiling AI prompts and rule definitions (`,c.jsx(t.code,{children:`ai-resources/`}),`) into mandatory agent directives.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prompt Discovery`}),`: Recursively scans prompt and rule markdown files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental MD5 Caching`}),`: Generates and manages individual JSON metadata cache files in `,c.jsx(t.code,{children:`ai-types-list/ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI Rule Summarization`}),`: Uses LLM prompts to extract concise document titles and descriptions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mandatory Directives Compilation`}),`: Generates formatted mandatory rule triggers for inclusion in project descriptions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptsDir: string`}),` — relative path to prompt files directory (default: `,c.jsx(t.code,{children:`'ai-resources'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — instance of `,c.jsx(t.code,{children:`DesignTypesAi`}),` for AI operations and project name resolution.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`abstract-getcachelist-designtypespromptcachelist`,children:c.jsx(t.code,{children:`abstract getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(t.p,{children:`Retrieves prompt metadata list from cache.`}),`
`,c.jsx(t.h3,{id:`abstract-make-promisethis`,children:c.jsx(t.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Processes prompt files and updates metadata cache.`}),`
`,c.jsx(t.h3,{id:`abstract-toaiprompts-promisestring`,children:c.jsx(t.code,{children:`abstract toAiPrompts(): Promise<string>`})}),`
`,c.jsx(t.p,{children:`Compiles formatted mandatory AI rule directives from prompts.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};