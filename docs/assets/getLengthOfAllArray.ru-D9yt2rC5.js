import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getLengthOfAllArray - Длины всех элементов массива`}),`
`,c.jsx(t.h1,{id:`getlengthofallarray`,children:c.jsx(t.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(t.p,{children:[`Создает и возвращает новый массив, состоящий из длин (свойство `,c.jsx(t.code,{children:`.length`}),`) всех элементов переданного массива или объекта строк.`]}),`
`,c.jsx(t.p,{children:`Длины измеряются в кодовых единицах UTF-16 JavaScript, а не в графемах. Nullish-коллекция даёт пустой массив; длина nullish-элемента равна 0.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — Входной массив или объект строк.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number[]`}),` — Массив чисел, где каждое число соответствует длине строки исходной коллекции (или `,c.jsx(t.code,{children:`0`}),`, если элемент не определен или пуст).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['красный', 'синий', 'зеленый']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [7, 5, 7]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};