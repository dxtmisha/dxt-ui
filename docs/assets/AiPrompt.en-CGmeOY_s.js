import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiPrompt - System Prompt Manager`}),`
`,c.jsx(n.h1,{id:`aiprompt-class`,children:`AiPrompt Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiPrompt`}),` class manages accumulated system prompt instructions for `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` requests (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`toSystem`}),`). It appends lines incrementally and produces a trimmed `,c.jsx(n.code,{children:`system`}),` prompt string (or `,c.jsx(n.code,{children:`undefined`}),` when empty) for Vercel AI SDK calls.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Incremental Prompt Composition`}),` — `,c.jsx(n.code,{children:`add()`}),` appends each instruction on a new line while returning `,c.jsx(n.code,{children:`this`}),` for fluent chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean System Formatting`}),` — `,c.jsx(n.code,{children:`toSystem()`}),` trims leading/trailing whitespace and returns `,c.jsx(n.code,{children:`undefined`}),` when no meaningful text is present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reusable Lifecycle`}),` — `,c.jsx(n.code,{children:`reset()`}),` clears the accumulated buffer so the same instance can be reused across requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Dependencies & SSR Safe`}),` — pure in-memory string manager with no browser globals or shared state.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Returns the raw accumulated prompt string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(prompt: string): this`}),` — Appends `,c.jsx(n.code,{children:"\\n${prompt}"}),` to the accumulated prompt buffer and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears the accumulated prompt string (`,c.jsx(n.code,{children:`''`}),`) and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSystem(): string | undefined`}),` — Returns the trimmed prompt string, or `,c.jsx(n.code,{children:`undefined`}),` if empty or whitespace-only.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiPrompt } from '@dxtmisha/ai'

const prompt = new AiPrompt()

prompt
  .add('You are a strict TypeScript reviewer.')
  .add('Keep answers concise.')

console.log(prompt.toSystem())
// 'You are a strict TypeScript reviewer.\\nKeep answers concise.'

prompt.reset()
console.log(prompt.toSystem()) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};