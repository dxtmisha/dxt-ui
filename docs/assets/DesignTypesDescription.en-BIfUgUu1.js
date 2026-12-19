import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/DesignTypesDescription - AI Package Description Generator`}),`
`,c.jsx(n.h1,{id:`class-designtypesdescription`,children:`Class DesignTypesDescription`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DesignTypesDescription`}),` class generates, processes, and persists the package description file (`,c.jsx(n.code,{children:`ai-description.md`}),`), containing core capabilities, type study triggers, and prompt guidelines for AI coding assistants.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated API Analysis`}),` — Analyzes compiled TypeScript declarations and JavaScript code to synthesize high-density package overviews.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Rules and Prompts Integration`}),` — Blends technical summaries with specialized prompt directives managed by `,c.jsx(n.code,{children:`DesignTypesPrompts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dense Output Format`}),` — Enforces a strict structure: concise purpose statement, explicit triggers for examining `,c.jsx(n.code,{children:`ai-types.md`}),`, and comma-separated capabilities (1–3 words per item).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Artifact Persistence`}),` — Writes the generated description to `,c.jsx(n.code,{children:`ai-description.md`}),` at the package root and caches a copy in `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — AI client instance for handling generation requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeTypes: DesignTypesMake`}),` — Type generator instance providing type definitions and JS content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompts: DesignTypesPrompts`}),` — Prompts manager providing project rules and prompt resources.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`is-boolean`,children:c.jsx(n.code,{children:`is(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Checks if the `,c.jsx(n.code,{children:`ai-description.md`}),` file exists in the current project.`]}),`
`,c.jsx(n.h3,{id:`iscache-boolean`,children:c.jsx(n.code,{children:`isCache(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Checks if the cached `,c.jsx(n.code,{children:`ai-description.md`}),` file exists in `,c.jsx(n.code,{children:`ai-types-list`}),`.`]}),`
`,c.jsx(n.h3,{id:`getfulldescription-string`,children:c.jsx(n.code,{children:`getFullDescription(): string`})}),`
`,c.jsx(n.p,{children:`Returns the generated full description string.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(n.p,{children:[`Executes the AI description generation pipeline, writes `,c.jsx(n.code,{children:`ai-description.md`}),`, and caches it in `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),`.`]}),`
`,c.jsx(n.h3,{id:`makesave-this`,children:c.jsx(n.code,{children:`makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Restores `,c.jsx(n.code,{children:`ai-description.md`}),` from `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` without calling AI.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const desc = new DesignTypesDescription(ai, makeTypes, prompts)
await desc.make()

console.log(desc.getFullDescription())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};