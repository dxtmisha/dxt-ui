import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesPrompts - AI Prompt and Rules Manager`}),`
`,c.jsx(t.h1,{id:`class-designtypesprompts`,children:`Class DesignTypesPrompts`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesPrompts`}),` class reads prompt templates in `,c.jsx(t.code,{children:`ai-resources/`}),`, caches prompt metadata in JSON files, and generates project rule descriptions and prompt triggers for AI coding assistants.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`MD5-Based Prompt Tracking`}),` — Detects modifications in prompt markdown files and caches AI-generated metadata in JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Summarization`}),` — Uses LLMs to generate concise purpose statements and trigger conditions for each prompt asset.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Rules Compilation`}),` — Assembles project rules and prompt invocation guidelines for inclusion into `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Path Scanning`}),` — Recursively discovers prompt templates within local `,c.jsx(t.code,{children:`ai-resources/`}),` and dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptsDir: string`}),` — `,c.jsxs(t.em,{children:[`(optional, default `,c.jsx(t.code,{children:`'ai-resources'`}),`)`]}),` Directory containing prompt files.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — AI client instance used for prompt metadata synthesis.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`getcachelist-designtypespromptcachelist`,children:c.jsx(t.code,{children:`getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(t.p,{children:`Retrieves the cached prompt metadata list.`}),`
`,c.jsx(t.h3,{id:`getlistprompts-designtypeslist`,children:c.jsx(t.code,{children:`getListPrompts(): DesignTypesList`})}),`
`,c.jsx(t.p,{children:`Retrieves list of all discovered prompt files with contents and MD5 hashes.`}),`
`,c.jsx(t.h3,{id:`init-promisestring`,children:c.jsx(t.code,{children:`init(): Promise<string[]>`})}),`
`,c.jsx(t.p,{children:`Initializes prompt rules and returns an array of formatted directive strings.
Reads and returns the cached list of prompt metadata.`}),`
`,c.jsx(t.h3,{id:`toaiprompts-promisestring`,children:c.jsx(t.code,{children:`toAiPrompts(): Promise<string>`})}),`
`,c.jsx(t.p,{children:`Generates a formatted markdown block of project rules and prompt triggers for AI assistants.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Scans prompt files, updates the metadata cache, and compiles prompt descriptions.`}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)

await prompts.make()
const rules = await prompts.toAiPrompts()
console.log(rules)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};