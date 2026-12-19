import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getLast - Получение последнего элемента`}),`
`,c.jsx(n.h1,{id:`getlast`,children:c.jsx(n.code,{children:`getLast`})}),`
`,c.jsx(n.p,{children:`Возвращает последний элемент массива или объекта. Если значение является примитивом, возвращает само значение.`}),`
`,c.jsxs(n.p,{children:[`Пустые массивы и объекты, а также пустой последний слот массива возвращают `,c.jsx(n.code,{children:`undefined`}),`. Значения объекта следуют порядку `,c.jsx(n.code,{children:`Object.values`}),`: учитываются только собственные перечисляемые строковые свойства; наследуемые свойства и символы исключены.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | readonly T[] | Record<PropertyKey, T>`}),` — входное значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T`}),` — объявленный в TypeScript тип последнего элемента или неизменённого входного значения. Во время выполнения пустая коллекция также может вернуть `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLast } from '@dxtmisha/functional-basic'

console.log(getLast([1, 2, 3])) // 3
console.log(getLast({ a: 1, b: 2 })) // 2
console.log(getLast('string')) // 'string'
console.log(getLast([])) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};