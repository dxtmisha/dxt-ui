import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isPositiveInteger - Проверка на положительное целое число`}),`
`,c.jsx(t.h1,{id:`ispositiveinteger`,children:c.jsx(t.code,{children:`isPositiveInteger`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли значение положительным безопасным целым числом строго больше `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Функция проверяет `,c.jsx(t.code,{children:`typeof value === 'number'`}),`, вызывает `,c.jsx(t.code,{children:`Number.isSafeInteger(value)`}),` и убеждается, что `,c.jsx(t.code,{children:`value > 0`}),`. Для нуля, отрицательных чисел, дробных значений, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, небезопасных целых чисел (больше `,c.jsx(t.code,{children:`Number.MAX_SAFE_INTEGER`}),`), строк, `,c.jsx(t.code,{children:`bigint`}),` и `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` возвращается `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is number`}),`) — `,c.jsx(t.code,{children:`true`}),`, если значение является положительным безопасным целым числом, иначе `,c.jsx(t.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая тип значения до `,c.jsx(t.code,{children:`number`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isPositiveInteger } from '@dxtmisha/functional-basic'

console.log(isPositiveInteger(1)) // true
console.log(isPositiveInteger(42)) // true
console.log(isPositiveInteger(0)) // false
console.log(isPositiveInteger(-5)) // false
console.log(isPositiveInteger(1.5)) // false
console.log(isPositiveInteger('1')) // false
console.log(isPositiveInteger(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};