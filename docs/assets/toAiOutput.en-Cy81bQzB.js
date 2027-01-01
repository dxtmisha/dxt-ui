import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/toAiOutput - Build Structured Output Specification`}),`
`,c.jsx(t.h1,{id:`toaioutput`,children:c.jsx(t.code,{children:`toAiOutput`})}),`
`,c.jsxs(t.p,{children:[`Converts an `,c.jsx(t.code,{children:`AiObjectSchema<TOutput>`}),` (Zod, Standard Schema, AI SDK `,c.jsx(t.code,{children:`Schema`}),`, `,c.jsx(t.code,{children:`LazySchema`}),`, raw `,c.jsx(t.code,{children:`JSONSchema7`}),`, or `,c.jsx(t.code,{children:`AiSchemaOptions`}),`) into a `,c.jsxs(t.strong,{children:[`Vercel AI SDK `,c.jsx(t.code,{children:`Output.object(...)`})]}),` specification for guaranteed structured JSON generation.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Detects `,c.jsx(t.code,{children:`AiSchemaOptions`}),` wrappers (`,c.jsx(t.code,{children:`{ schema, name?, description? }`}),`) and forwards optional `,c.jsx(t.code,{children:`name`}),` and `,c.jsx(t.code,{children:`description`}),` hints to `,c.jsx(t.code,{children:`Output.object()`}),` only when defined, while guarding against misclassifying schemas that expose `,c.jsx(t.code,{children:`.schema`}),`, `,c.jsx(t.code,{children:`~standard`}),`, `,c.jsx(t.code,{children:`$schema`}),`, `,c.jsx(t.code,{children:`properties`}),`, or `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Passes native `,c.jsx(t.code,{children:`FlexibleSchema`}),` values (`,c.jsx(t.code,{children:`LazySchema`}),` functions, `,c.jsx(t.code,{children:`~standard`}),` Standard Schemas including Zod v4 and Zod v3.24+, and AI SDK `,c.jsx(t.code,{children:`jsonSchema()`}),`/`,c.jsx(t.code,{children:`zodSchema()`}),` instances) directly without re-wrapping, and adapts legacy Zod v3 schemas (without `,c.jsx(t.code,{children:`~standard`}),`) via `,c.jsx(t.code,{children:`zodSchema()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Automatically wraps plain `,c.jsx(t.code,{children:`JSONSchema7`}),` (and readonly `,c.jsx(t.code,{children:`as const`}),` `,c.jsx(t.code,{children:`AiJsonSchema`}),`) objects using `,c.jsx(t.code,{children:`jsonSchema<TOutput>()`}),` so callers can define structured outputs without extra schema dependencies.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: AiObjectSchema<TOutput>`}),` — Target schema or options wrapper (`,c.jsx(t.code,{children:`AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiSchemaInput<TOutput>`}),` — Validation schema (`,c.jsx(t.code,{children:`FlexibleSchema<TOutput>`}),`) or raw/readonly `,c.jsx(t.code,{children:`JSONSchema7`}),` (`,c.jsx(t.code,{children:`AiJsonSchema`}),`) when passing `,c.jsx(t.code,{children:`AiSchemaOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Optional schema identifier for provider LLM guidance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string`}),` — Optional schema description for provider LLM guidance.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOutput = Record<string, unknown>`}),` — Expected TypeScript shape of the parsed JSON object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`OutputInterface<TOutput>`}),` — Vercel AI SDK structured object output specification compatible with `,c.jsx(t.code,{children:`generateText({ output })`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiOutput } from '@dxtmisha/ai'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};