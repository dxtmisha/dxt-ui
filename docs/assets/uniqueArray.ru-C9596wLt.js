import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/uniqueArray - Удаление дубликатов из массива`}),`
`,c.jsx(r.h1,{id:`uniquearray`,children:c.jsx(r.code,{children:`uniqueArray`})}),`
`,c.jsx(r.p,{children:`Создает новый массив, содержащий только уникальные элементы из исходного массива с сохранением порядка их первого появления.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: readonly T[] | null`}),` — Исходный массив или неизменяемая коллекция для дедупликации.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`<T = unknown>`}),` — Тип элементов массива.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`T[]`}),` — Новый массив без дубликатов. Если передан пустой массив, `,c.jsx(r.code,{children:`null`}),`, `,c.jsx(r.code,{children:`undefined`}),` или не-массив, возвращается пустой массив `,c.jsx(r.code,{children:`[]`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { uniqueArray } from '@dxtmisha/functional-basic'

const list = [1, 2, 2, 3, 1]
console.log(uniqueArray(list)) // [1, 2, 3]

// Поддерживает неизменяемые массивы (as const)
const readonlyList = ['a', 'b', 'a'] as const
console.log(uniqueArray(readonlyList)) // ['a', 'b']
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};