import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesPrompts - AI Prompt and Rules Manager`}),`
`,c.jsx(n.h1,{id:`class-designtypesprompts`,children:`Class DesignTypesPrompts`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesPrompts`}),` class reads prompt templates in `,c.jsx(n.code,{children:`ai-resources/`}),`, caches prompt metadata in JSON files, and generates project rule descriptions and prompt triggers for AI coding assistants.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`MD5-Based Prompt Tracking`}),` — Detects modifications in prompt markdown files and caches AI-generated metadata in JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Summarization`}),` — Uses LLMs to generate concise purpose statements and trigger conditions for each prompt asset.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Rules Compilation`}),` — Assembles project rules and prompt invocation guidelines for inclusion into `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Path Scanning`}),` — Recursively discovers prompt templates within local `,c.jsx(n.code,{children:`ai-resources/`}),` and dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptsDir: string`}),` — `,c.jsxs(n.em,{children:[`(optional, default `,c.jsx(n.code,{children:`'ai-resources'`}),`)`]}),` Directory containing prompt files.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — AI client instance used for prompt metadata synthesis.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`getcachelist-designtypespromptcachelist`,children:c.jsx(n.code,{children:`getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(n.p,{children:`Retrieves the cached prompt metadata list.`}),`
`,c.jsx(n.h3,{id:`getlistprompts-designtypeslist`,children:c.jsx(n.code,{children:`getListPrompts(): DesignTypesList`})}),`
`,c.jsx(n.p,{children:`Retrieves list of all discovered prompt files with contents and MD5 hashes.`}),`
`,c.jsx(n.h3,{id:`init-promisestring`,children:c.jsx(n.code,{children:`init(): Promise<string[]>`})}),`
`,c.jsx(n.p,{children:`Initializes prompt rules and returns an array of formatted directive strings.
Reads and returns the cached list of prompt metadata.`}),`
`,c.jsx(n.h3,{id:`toaiprompts-promisestring`,children:c.jsx(n.code,{children:`toAiPrompts(): Promise<string>`})}),`
`,c.jsx(n.p,{children:`Generates a formatted markdown block of project rules and prompt triggers for AI assistants.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Scans prompt files, updates the metadata cache, and compiles prompt descriptions.`}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)

await prompts.make()
const rules = await prompts.toAiPrompts()
console.log(rules)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};