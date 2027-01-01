import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getLast - Получение последнего элемента`}),`
`,c.jsx(t.h1,{id:`getlast`,children:c.jsx(t.code,{children:`getLast`})}),`
`,c.jsx(t.p,{children:`Возвращает последний элемент массива или объекта. Если значение является примитивом, возвращает само значение.`}),`
`,c.jsxs(t.p,{children:[`Пустые массивы и объекты, а также пустой последний слот массива возвращают `,c.jsx(t.code,{children:`undefined`}),`. Значения объекта следуют порядку `,c.jsx(t.code,{children:`Object.values`}),`: учитываются только собственные перечисляемые строковые свойства; наследуемые свойства и символы исключены.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — входное значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`T`}),` — объявленный в TypeScript тип последнего элемента или неизменённого входного значения. Во время выполнения пустая коллекция также может вернуть `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getLast } from '@dxtmisha/functional-basic'

console.log(getLast([1, 2, 3])) // 3
console.log(getLast({ a: 1, b: 2 })) // 2
console.log(getLast('string')) // 'string'
console.log(getLast([])) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};