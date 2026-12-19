import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isPositiveInteger - Проверка на положительное целое число`}),`
`,c.jsx(n.h1,{id:`ispositiveinteger`,children:c.jsx(n.code,{children:`isPositiveInteger`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли значение положительным безопасным целым числом строго больше `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Функция проверяет `,c.jsx(n.code,{children:`typeof value === 'number'`}),`, вызывает `,c.jsx(n.code,{children:`Number.isSafeInteger(value)`}),` и убеждается, что `,c.jsx(n.code,{children:`value > 0`}),`. Для нуля, отрицательных чисел, дробных значений, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, небезопасных целых чисел (больше `,c.jsx(n.code,{children:`Number.MAX_SAFE_INTEGER`}),`), строк, `,c.jsx(n.code,{children:`bigint`}),` и `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` возвращается `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is number`}),`) — `,c.jsx(n.code,{children:`true`}),`, если значение является положительным безопасным целым числом, иначе `,c.jsx(n.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая тип значения до `,c.jsx(n.code,{children:`number`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isPositiveInteger } from '@dxtmisha/functional-basic'

console.log(isPositiveInteger(1)) // true
console.log(isPositiveInteger(42)) // true
console.log(isPositiveInteger(0)) // false
console.log(isPositiveInteger(-5)) // false
console.log(isPositiveInteger(1.5)) // false
console.log(isPositiveInteger('1')) // false
console.log(isPositiveInteger(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};