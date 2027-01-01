import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Functions/setFormRecordValue - Безопасная запись поля формы`}),`
`,c.jsx(r.h1,{id:`setformrecordvalue`,children:c.jsx(r.code,{children:`setFormRecordValue`})}),`
`,c.jsxs(r.p,{children:[`Сохраняет поле формы как `,c.jsx(r.strong,{children:`собственное свойство`}),` объекта, не меняя его прототип, поэтому имена вроде `,c.jsx(r.code,{children:`__proto__`}),` остаются обычными полями.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`record: Record<string, T>`}),` — целевой объект.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`name: string`}),` — имя поля.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value: T`}),` — значение поля.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setFormRecordValue } from '@dxtmisha/constructor'

const record: Record<string, string> = {}

setFormRecordValue(record, '__proto__', 'text')
Object.keys(record) // ['__proto__']
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};