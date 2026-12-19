import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiFiles - File Attachments Manager`}),`
`,c.jsx(n.h1,{id:`aifiles-class`,children:`AiFiles Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiFiles<TItem extends AiFileItem = AiFileItem>`}),` class manages accumulated file attachments for `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` requests (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`) and converts them into Vercel AI SDK `,c.jsx(n.code,{children:`FilePart[]`}),` blocks via `,c.jsx(n.code,{children:`toAiFileParts`}),`. It also serves as the base class for `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Generic Item Typing`}),` — parameterized with `,c.jsx(n.code,{children:`TItem extends AiFileItem = AiFileItem`}),` so specialized subclasses (such as `,c.jsx(n.code,{children:`AiImages`}),`) retain exact item types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Defensive Immutability`}),` — clones item objects on `,c.jsx(n.code,{children:`add()`}),` and returns cloned items in a fresh array on `,c.jsx(n.code,{children:`get()`}),`, preventing external state mutation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vercel AI SDK Integration`}),` — delegates conversion to `,c.jsx(n.code,{children:`toAiFileParts`}),`, safely handling both `,c.jsx(n.code,{children:`url`}),` and `,c.jsx(n.code,{children:`base64`}),` attachments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Chaining & SSR Safety`}),` — `,c.jsx(n.code,{children:`add()`}),` and `,c.jsx(n.code,{children:`reset()`}),` return `,c.jsx(n.code,{children:`this`}),`; completely isomorphic with zero browser dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): TItem[]`}),` — Returns a shallow copy of the accumulated file list with cloned item objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file: TItem): this`}),` — Appends a cloned copy of the file item to the accumulated list and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears all accumulated file items and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): FilePart[]`}),` — Converts all accumulated files into Vercel AI SDK `,c.jsx(n.code,{children:`FilePart[]`}),` blocks using `,c.jsx(n.code,{children:`toAiFileParts`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiFiles } from '@dxtmisha/ai'

const files = new AiFiles()

files
  .add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0xLjQ=' })
  .add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })

console.log(files.get())
console.log(files.toParts())

files.reset()
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aifileitem`,children:`AiFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — File MIME type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Optional file name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Base64-encoded file string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — File URL string.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};