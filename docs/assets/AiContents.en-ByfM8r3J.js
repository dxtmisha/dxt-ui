import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiContents - Text Contents Manager`}),`
`,c.jsx(t.h1,{id:`aicontents-class`,children:`AiContents Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiContents`}),` class manages accumulated text context blocks for `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` requests (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`) and converts them into Vercel AI SDK `,c.jsx(t.code,{children:`TextPart[]`}),` arrays for multimodal user messages.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Defensive Immutability`}),` — `,c.jsx(t.code,{children:`get()`}),` returns a shallow copy of the internal array so external mutations never affect accumulated state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vercel AI SDK Integration`}),` — `,c.jsx(t.code,{children:`toParts()`}),` maps each accumulated string into a `,c.jsx(t.code,{children:`{ type: 'text', text }`}),` `,c.jsx(t.code,{children:`TextPart`}),` object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Chaining`}),` — `,c.jsx(t.code,{children:`add()`}),` and `,c.jsx(t.code,{children:`reset()`}),` return `,c.jsx(t.code,{children:`this`}),` for concise sequential calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphic`}),` — lightweight in-memory manager with zero browser dependencies or global state.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string[]`}),` — Returns a shallow copy of the accumulated text contents.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(content: string): this`}),` — Appends a text content string to the accumulated list and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears all accumulated text contents and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): TextPart[]`}),` — Converts all accumulated strings into Vercel AI SDK `,c.jsx(t.code,{children:`TextPart[]`}),` blocks (`,c.jsx(t.code,{children:`{ type: 'text', text }`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiContents } from '@dxtmisha/ai'

const contents = new AiContents()

contents
  .add('Project guidelines: use strict TypeScript.')
  .add('Target framework: Vue 3.')

console.log(contents.get())
// ['Project guidelines: use strict TypeScript.', 'Target framework: Vue 3.']

console.log(contents.toParts())
// [
//   { type: 'text', text: 'Project guidelines: use strict TypeScript.' },
//   { type: 'text', text: 'Target framework: Vue 3.' }
// ]

contents.reset()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};