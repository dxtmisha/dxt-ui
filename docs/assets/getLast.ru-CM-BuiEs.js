import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getLast - Получение последнего элемента`}),`
`,c.jsx(r.h1,{id:`getlast`,children:c.jsx(r.code,{children:`getLast`})}),`
`,c.jsx(r.p,{children:`Возвращает последний элемент массива или объекта. Если значение является примитивом, возвращает само значение.`}),`
`,c.jsxs(r.p,{children:[`Пустые массивы и объекты, а также пустой последний слот массива возвращают `,c.jsx(r.code,{children:`undefined`}),`. Значения объекта следуют порядку `,c.jsx(r.code,{children:`Object.values`}),`: учитываются только собственные перечисляемые строковые свойства; наследуемые свойства и символы исключены.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — входное значение.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`T`}),` — объявленный в TypeScript тип последнего элемента или неизменённого входного значения. Во время выполнения пустая коллекция также может вернуть `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getLast } from '@dxtmisha/functional-basic'

console.log(getLast([1, 2, 3])) // 3
console.log(getLast({ a: 1, b: 2 })) // 2
console.log(getLast('string')) // 'string'
console.log(getLast([])) // undefined
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};