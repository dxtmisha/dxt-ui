import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/uniqueArray - Удаление дубликатов из массива`}),`
`,c.jsx(n.h1,{id:`uniquearray`,children:c.jsx(n.code,{children:`uniqueArray`})}),`
`,c.jsx(n.p,{children:`Создает новый массив, содержащий только уникальные элементы из исходного массива с сохранением порядка их первого появления.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: readonly T[] | null`}),` — Исходный массив или неизменяемая коллекция для дедупликации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — Тип элементов массива.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T[]`}),` — Новый массив без дубликатов. Если передан пустой массив, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или не-массив, возвращается пустой массив `,c.jsx(n.code,{children:`[]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uniqueArray } from '@dxtmisha/functional-basic'

const list = [1, 2, 2, 3, 1]
console.log(uniqueArray(list)) // [1, 2, 3]

// Поддерживает неизменяемые массивы (as const)
const readonlyList = ['a', 'b', 'a'] as const
console.log(uniqueArray(readonlyList)) // ['a', 'b']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};