import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/DesignTypesDescription - AI Package Description Generator`}),`
`,c.jsx(t.h1,{id:`class-designtypesdescription`,children:`Class DesignTypesDescription`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DesignTypesDescription`}),` class generates, processes, and persists the package description file (`,c.jsx(t.code,{children:`ai-description.md`}),`), containing core capabilities, type study triggers, and prompt guidelines for AI coding assistants.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated API Analysis`}),` — Analyzes compiled TypeScript declarations and JavaScript code to synthesize high-density package overviews.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Rules and Prompts Integration`}),` — Blends technical summaries with specialized prompt directives managed by `,c.jsx(t.code,{children:`DesignTypesPrompts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dense Output Format`}),` — Enforces a strict structure: concise purpose statement, explicit triggers for examining `,c.jsx(t.code,{children:`ai-types.md`}),`, and comma-separated capabilities (1–3 words per item).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Artifact Persistence`}),` — Writes the generated description to `,c.jsx(t.code,{children:`ai-description.md`}),` at the package root and caches a copy in `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — AI client instance for handling generation requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeTypes: DesignTypesMake`}),` — Type generator instance providing type definitions and JS content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompts: DesignTypesPrompts`}),` — Prompts manager providing project rules and prompt resources.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesMake,
  DesignTypesPrompts,
  DesignTypesDescription
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
const prompts = new DesignTypesPrompts('ai-resources', ai)
const desc = new DesignTypesDescription(ai, makeTypes, prompts)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`is-boolean`,children:c.jsx(t.code,{children:`is(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Checks if the `,c.jsx(t.code,{children:`ai-description.md`}),` file exists in the current project.`]}),`
`,c.jsx(t.h3,{id:`iscache-boolean`,children:c.jsx(t.code,{children:`isCache(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Checks if the cached `,c.jsx(t.code,{children:`ai-description.md`}),` file exists in `,c.jsx(t.code,{children:`ai-types-list`}),`.`]}),`
`,c.jsx(t.h3,{id:`getfulldescription-string`,children:c.jsx(t.code,{children:`getFullDescription(): string`})}),`
`,c.jsx(t.p,{children:`Returns the generated full description string.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Executes the AI description generation pipeline, writes `,c.jsx(t.code,{children:`ai-description.md`}),`, and caches it in `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`,c.jsx(t.h3,{id:`makesave-this`,children:c.jsx(t.code,{children:`makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Restores `,c.jsx(t.code,{children:`ai-description.md`}),` from `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` without calling AI.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const desc = new DesignTypesDescription(ai, makeTypes, prompts)
await desc.make()

console.log(desc.getFullDescription())
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};