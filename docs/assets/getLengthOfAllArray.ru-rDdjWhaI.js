import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getLengthOfAllArray - Длины всех элементов массива`}),`
`,c.jsx(n.h1,{id:`getlengthofallarray`,children:c.jsx(n.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(n.p,{children:[`Создает и возвращает новый массив, состоящий из длин (свойство `,c.jsx(n.code,{children:`.length`}),`) всех элементов переданного массива или объекта строк.`]}),`
`,c.jsx(n.p,{children:`Длины измеряются в кодовых единицах UTF-16 JavaScript, а не в графемах. Nullish-коллекция даёт пустой массив; длина nullish-элемента равна 0.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — Входной массив или объект строк.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number[]`}),` — Массив чисел, где каждое число соответствует длине строки исходной коллекции (или `,c.jsx(n.code,{children:`0`}),`, если элемент не определен или пуст).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['красный', 'синий', 'зеленый']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [7, 5, 7]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};