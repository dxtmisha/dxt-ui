import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/toAiOutput - Build Structured Output Specification`}),`
`,c.jsx(n.h1,{id:`toaioutput`,children:c.jsx(n.code,{children:`toAiOutput`})}),`
`,c.jsxs(n.p,{children:[`Converts an `,c.jsx(n.code,{children:`AiObjectSchema<TOutput>`}),` (Zod, Standard Schema, AI SDK `,c.jsx(n.code,{children:`Schema`}),`, `,c.jsx(n.code,{children:`LazySchema`}),`, raw `,c.jsx(n.code,{children:`JSONSchema7`}),`, or `,c.jsx(n.code,{children:`AiSchemaOptions`}),`) into a `,c.jsxs(n.strong,{children:[`Vercel AI SDK `,c.jsx(n.code,{children:`Output.object(...)`})]}),` specification for guaranteed structured JSON generation.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Detects `,c.jsx(n.code,{children:`AiSchemaOptions`}),` wrappers (`,c.jsx(n.code,{children:`{ schema, name?, description? }`}),`) and forwards optional `,c.jsx(n.code,{children:`name`}),` and `,c.jsx(n.code,{children:`description`}),` hints to `,c.jsx(n.code,{children:`Output.object()`}),` only when defined, while guarding against misclassifying schemas that expose `,c.jsx(n.code,{children:`.schema`}),`, `,c.jsx(n.code,{children:`~standard`}),`, `,c.jsx(n.code,{children:`$schema`}),`, `,c.jsx(n.code,{children:`properties`}),`, or `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Passes native `,c.jsx(n.code,{children:`FlexibleSchema`}),` values (`,c.jsx(n.code,{children:`LazySchema`}),` functions, `,c.jsx(n.code,{children:`~standard`}),` Standard Schemas including Zod v4 and Zod v3.24+, and AI SDK `,c.jsx(n.code,{children:`jsonSchema()`}),`/`,c.jsx(n.code,{children:`zodSchema()`}),` instances) directly without re-wrapping, and adapts legacy Zod v3 schemas (without `,c.jsx(n.code,{children:`~standard`}),`) via `,c.jsx(n.code,{children:`zodSchema()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Automatically wraps plain `,c.jsx(n.code,{children:`JSONSchema7`}),` (and readonly `,c.jsx(n.code,{children:`as const`}),` `,c.jsx(n.code,{children:`AiJsonSchema`}),`) objects using `,c.jsx(n.code,{children:`jsonSchema<TOutput>()`}),` so callers can define structured outputs without extra schema dependencies.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: AiObjectSchema<TOutput>`}),` — Target schema or options wrapper (`,c.jsx(n.code,{children:`AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiSchemaInput<TOutput>`}),` — Validation schema (`,c.jsx(n.code,{children:`FlexibleSchema<TOutput>`}),`) or raw/readonly `,c.jsx(n.code,{children:`JSONSchema7`}),` (`,c.jsx(n.code,{children:`AiJsonSchema`}),`) when passing `,c.jsx(n.code,{children:`AiSchemaOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Optional schema identifier for provider LLM guidance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string`}),` — Optional schema description for provider LLM guidance.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOutput = Record<string, unknown>`}),` — Expected TypeScript shape of the parsed JSON object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`OutputInterface<TOutput>`}),` — Vercel AI SDK structured object output specification compatible with `,c.jsx(n.code,{children:`generateText({ output })`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiOutput } from '@dxtmisha/ai'

// Direct raw JSON Schema
const directOutput = toAiOutput({
  type: 'object',
  properties: {
    summary: { type: 'string' }
  },
  required: ['summary']
})

// Schema options wrapper with name and description hints
const output = toAiOutput({
  schema: {
    type: 'object',
    properties: {
      intent: { type: 'string', enum: ['sales', 'support'] },
      priority: { type: 'number' }
    },
    required: ['intent', 'priority']
  },
  name: 'TicketClassification',
  description: 'Customer inquiry classification'
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};