import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Functions/setFormRecordValue - Безопасная запись поля формы`}),`
`,c.jsx(t.h1,{id:`setformrecordvalue`,children:c.jsx(t.code,{children:`setFormRecordValue`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет поле формы как `,c.jsx(t.strong,{children:`собственное свойство`}),` объекта, не меняя его прототип, поэтому имена вроде `,c.jsx(t.code,{children:`__proto__`}),` остаются обычными полями.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`record: Record<string, T>`}),` — целевой объект.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — значение поля.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setFormRecordValue } from '@dxtmisha/constructor'

const record: Record<string, string> = {}

setFormRecordValue(record, '__proto__', 'text')
Object.keys(record) // ['__proto__']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};