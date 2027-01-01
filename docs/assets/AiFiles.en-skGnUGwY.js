import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiFiles - File Attachments Manager`}),`
`,c.jsx(t.h1,{id:`aifiles-class`,children:`AiFiles Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiFiles<TItem extends AiFileItem = AiFileItem>`}),` class manages accumulated file attachments for `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` requests (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`) and converts them into Vercel AI SDK `,c.jsx(t.code,{children:`FilePart[]`}),` blocks via `,c.jsx(t.code,{children:`toAiFileParts`}),`. It also serves as the base class for `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Generic Item Typing`}),` — parameterized with `,c.jsx(t.code,{children:`TItem extends AiFileItem = AiFileItem`}),` so specialized subclasses (such as `,c.jsx(t.code,{children:`AiImages`}),`) retain exact item types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Defensive Immutability`}),` — clones item objects on `,c.jsx(t.code,{children:`add()`}),` and returns cloned items in a fresh array on `,c.jsx(t.code,{children:`get()`}),`, preventing external state mutation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vercel AI SDK Integration`}),` — delegates conversion to `,c.jsx(t.code,{children:`toAiFileParts`}),`, safely handling both `,c.jsx(t.code,{children:`url`}),` and `,c.jsx(t.code,{children:`base64`}),` attachments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Chaining & SSR Safety`}),` — `,c.jsx(t.code,{children:`add()`}),` and `,c.jsx(t.code,{children:`reset()`}),` return `,c.jsx(t.code,{children:`this`}),`; completely isomorphic with zero browser dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): TItem[]`}),` — Returns a shallow copy of the accumulated file list with cloned item objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file: TItem): this`}),` — Appends a cloned copy of the file item to the accumulated list and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears all accumulated file items and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): FilePart[]`}),` — Converts all accumulated files into Vercel AI SDK `,c.jsx(t.code,{children:`FilePart[]`}),` blocks using `,c.jsx(t.code,{children:`toAiFileParts`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiFiles } from '@dxtmisha/ai'

const files = new AiFiles()

files
  .add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' })
  .add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })

console.log(files.get())
console.log(files.toParts())

files.reset()
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aifileitem`,children:`AiFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — File MIME type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Optional file name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Base64-encoded file string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — File URL string.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};