import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiContents - Text Contents Manager`}),`
`,c.jsx(n.h1,{id:`aicontents-class`,children:`AiContents Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiContents`}),` class manages accumulated text context blocks for `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` requests (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`) and converts them into Vercel AI SDK `,c.jsx(n.code,{children:`TextPart[]`}),` arrays for multimodal user messages.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Defensive Immutability`}),` — `,c.jsx(n.code,{children:`get()`}),` returns a shallow copy of the internal array so external mutations never affect accumulated state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vercel AI SDK Integration`}),` — `,c.jsx(n.code,{children:`toParts()`}),` maps each accumulated string into a `,c.jsx(n.code,{children:`{ type: 'text', text }`}),` `,c.jsx(n.code,{children:`TextPart`}),` object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Chaining`}),` — `,c.jsx(n.code,{children:`add()`}),` and `,c.jsx(n.code,{children:`reset()`}),` return `,c.jsx(n.code,{children:`this`}),` for concise sequential calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphic`}),` — lightweight in-memory manager with zero browser dependencies or global state.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string[]`}),` — Returns a shallow copy of the accumulated text contents.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(content: string): this`}),` — Appends a text content string to the accumulated list and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears all accumulated text contents and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): TextPart[]`}),` — Converts all accumulated strings into Vercel AI SDK `,c.jsx(n.code,{children:`TextPart[]`}),` blocks (`,c.jsx(n.code,{children:`{ type: 'text', text }`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiContents } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};