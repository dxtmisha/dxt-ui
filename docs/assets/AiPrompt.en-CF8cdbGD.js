import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiPrompt - System Prompt Manager`}),`
`,c.jsx(t.h1,{id:`aiprompt-class`,children:`AiPrompt Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiPrompt`}),` class manages accumulated system prompt instructions for `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` requests (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`toSystem`}),`). It appends lines incrementally and produces a trimmed `,c.jsx(t.code,{children:`system`}),` prompt string (or `,c.jsx(t.code,{children:`undefined`}),` when empty) for Vercel AI SDK calls.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Incremental Prompt Composition`}),` — `,c.jsx(t.code,{children:`add()`}),` appends each instruction on a new line while returning `,c.jsx(t.code,{children:`this`}),` for fluent chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean System Formatting`}),` — `,c.jsx(t.code,{children:`toSystem()`}),` trims leading/trailing whitespace and returns `,c.jsx(t.code,{children:`undefined`}),` when no meaningful text is present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reusable Lifecycle`}),` — `,c.jsx(t.code,{children:`reset()`}),` clears the accumulated buffer so the same instance can be reused across requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Dependencies & SSR Safe`}),` — pure in-memory string manager with no browser globals or shared state.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Returns the raw accumulated prompt string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(prompt: string): this`}),` — Appends `,c.jsx(t.code,{children:"\\n${prompt}"}),` to the accumulated prompt buffer and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears the accumulated prompt string (`,c.jsx(t.code,{children:`''`}),`) and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSystem(): string | undefined`}),` — Returns the trimmed prompt string, or `,c.jsx(t.code,{children:`undefined`}),` if empty or whitespace-only.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiPrompt } from '@dxtmisha/ai'

const prompt = new AiPrompt()

prompt
  .add('You are a strict TypeScript reviewer.')
  .add('Keep answers concise.')

console.log(prompt.toSystem())
// 'You are a strict TypeScript reviewer.\\nKeep answers concise.'

prompt.reset()
console.log(prompt.toSystem()) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};