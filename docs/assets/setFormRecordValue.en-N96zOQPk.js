import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Functions/setFormRecordValue - Safe storing of a form field`}),`
`,c.jsx(r.h1,{id:`setformrecordvalue`,children:c.jsx(r.code,{children:`setFormRecordValue`})}),`
`,c.jsxs(r.p,{children:[`Stores a form field as an `,c.jsx(r.strong,{children:`own property`}),` of a record without changing its prototype, so names such as `,c.jsx(r.code,{children:`__proto__`}),` stay ordinary fields.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`record: Record<string, T>`}),` — target record.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`name: string`}),` — field name.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value: T`}),` — field value.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setFormRecordValue } from '@dxtmisha/constructor'

const record: Record<string, string> = {}

setFormRecordValue(record, '__proto__', 'text')
Object.keys(record) // ['__proto__']
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};