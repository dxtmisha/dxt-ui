import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getSelectedByList - Значение из списка допустимых`}),`
`,c.jsx(t.h1,{id:`getselectedbylist`,children:c.jsx(t.code,{children:`getSelectedByList`})}),`
`,c.jsx(t.p,{children:`Берёт одно значение-кандидат (первый элемент, если передан массив) и возвращает его, только если оно есть в списке допустимых. Удобно для проверки query-параметров и других внешних данных.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — значение или массив значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: readonly T[]`}),` — допустимые значения.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T | undefined`}),` — кандидат, если он допустим, иначе `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getSelectedByList } from '@dxtmisha/functional-basic'

const sortList = ['name', 'date'] as const

getSelectedByList('date', sortList) // 'date'
getSelectedByList(['name', 'date'], sortList) // 'name'
getSelectedByList('size', sortList) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};