import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/uniqueArray - Удаление дубликатов из массива`}),`
`,c.jsx(t.h1,{id:`uniquearray`,children:c.jsx(t.code,{children:`uniqueArray`})}),`
`,c.jsx(t.p,{children:`Создает новый массив, содержащий только уникальные элементы из исходного массива с сохранением порядка их первого появления.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: readonly T[] | null`}),` — Исходный массив или неизменяемая коллекция для дедупликации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<T = unknown>`}),` — Тип элементов массива.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`T[]`}),` — Новый массив без дубликатов. Если передан пустой массив, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или не-массив, возвращается пустой массив `,c.jsx(t.code,{children:`[]`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uniqueArray } from '@dxtmisha/functional-basic'

const list = [1, 2, 2, 3, 1]
console.log(uniqueArray(list)) // [1, 2, 3]

// Поддерживает неизменяемые массивы (as const)
const readonlyList = ['a', 'b', 'a'] as const
console.log(uniqueArray(readonlyList)) // ['a', 'b']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};