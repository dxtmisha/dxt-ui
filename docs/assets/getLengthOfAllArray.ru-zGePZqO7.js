import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getLengthOfAllArray - Длины всех элементов массива`}),`
`,c.jsx(r.h1,{id:`getlengthofallarray`,children:c.jsx(r.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(r.p,{children:[`Создает и возвращает новый массив, состоящий из длин (свойство `,c.jsx(r.code,{children:`.length`}),`) всех элементов переданного массива или объекта строк.`]}),`
`,c.jsx(r.p,{children:`Длины измеряются в кодовых единицах UTF-16 JavaScript, а не в графемах. Nullish-коллекция даёт пустой массив; длина nullish-элемента равна 0.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — Входной массив или объект строк.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`number[]`}),` — Массив чисел, где каждое число соответствует длине строки исходной коллекции (или `,c.jsx(r.code,{children:`0`}),`, если элемент не определен или пуст).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['красный', 'синий', 'зеленый']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [7, 5, 7]
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};