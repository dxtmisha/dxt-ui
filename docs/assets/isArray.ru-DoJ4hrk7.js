import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isArray - Проверка на массив`}),`
`,c.jsx(t.h1,{id:`isarray`,children:c.jsx(t.code,{children:`isArray`})}),`
`,c.jsx(t.p,{children:`Проверяет, являются ли значения массивами.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — проверяемое входное значение любого типа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<T = unknown>`}),` — опциональный дженерик для указания типа элементов результирующего массива `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`value is T[]`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — `,c.jsx(t.code,{children:`true`}),`, если значение является массивом (`,c.jsx(t.code,{children:`Array.isArray(value)`}),`), иначе `,c.jsx(t.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая тип проверяемого значения до `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isArray } from '@dxtmisha/functional-basic'

console.log(isArray([1, 2, 3])) // true
console.log(isArray({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};