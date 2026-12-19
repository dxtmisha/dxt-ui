import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getLength - Длина или размер значения`}),`
`,c.jsx(n.h1,{id:`getlength`,children:c.jsx(n.code,{children:`getLength`})}),`
`,c.jsxs(n.p,{children:[`Возвращает длину или размер различных типов данных, включая массивы, объекты, Map, Set и строки. Если значение равно null, undefined или имеет неподдерживаемый тип (например, число или булево), возвращает `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Для строк используется нативная длина JavaScript в кодовых единицах UTF-16, поэтому `,c.jsx(n.code,{children:`getLength('🚀')`}),` равно `,c.jsx(n.code,{children:`2`}),`. Для массивов берётся длина, для Map/Set — размер, для объектов — число собственных перечисляемых строковых ключей через `,c.jsx(n.code,{children:`Object.keys`}),`; унаследованные, неперечисляемые и символьные ключи не учитываются. Вызов без аргумента возвращает `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Входное значение для измерения; пропущенное или nullish-значение даёт `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Длина или размер переданного значения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLength } from '@dxtmisha/functional-basic'

console.log(getLength('привет')) // 6
console.log(getLength([1, 2, 3])) // 3
console.log(getLength({ a: 1, b: 2 })) // 2

const map = new Map([['key', 'value']])
console.log(getLength(map)) // 1

const set = new Set([1, 2, 2])
console.log(getLength(set)) // 2

console.log(getLength(null)) // 0
console.log(getLength(123)) // 0
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};