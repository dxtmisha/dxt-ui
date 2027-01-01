import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getSelectedByList - Значение из списка допустимых`}),`
`,c.jsx(n.h1,{id:`getselectedbylist`,children:c.jsx(n.code,{children:`getSelectedByList`})}),`
`,c.jsx(n.p,{children:`Берёт одно значение-кандидат (первый элемент, если передан массив) и возвращает его, только если оно есть в списке допустимых. Удобно для проверки query-параметров и других внешних данных.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — значение или массив значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: readonly T[]`}),` — допустимые значения.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T | undefined`}),` — кандидат, если он допустим, иначе `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSelectedByList } from '@dxtmisha/functional-basic'

const sortList = ['name', 'date'] as const

getSelectedByList('date', sortList) // 'date'
getSelectedByList(['name', 'date'], sortList) // 'name'
getSelectedByList('size', sortList) // undefined
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};