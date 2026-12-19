import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isArray - Проверка на массив`}),`
`,c.jsx(n.h1,{id:`isarray`,children:c.jsx(n.code,{children:`isArray`})}),`
`,c.jsx(n.p,{children:`Проверяет, являются ли значения массивами.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — проверяемое входное значение любого типа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — опциональный дженерик для указания типа элементов результирующего массива `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`value is T[]`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — `,c.jsx(n.code,{children:`true`}),`, если значение является массивом (`,c.jsx(n.code,{children:`Array.isArray(value)`}),`), иначе `,c.jsx(n.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая тип проверяемого значения до `,c.jsx(n.code,{children:`T[]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isArray } from '@dxtmisha/functional-basic'

console.log(isArray([1, 2, 3])) // true
console.log(isArray({})) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};