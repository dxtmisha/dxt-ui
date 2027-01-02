import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isNumber - Проверка на число`}),`
`,c.jsx(t.h1,{id:`isnumber`,children:c.jsx(t.code,{children:`isNumber`})}),`
`,c.jsx(t.p,{children:`Универсальная утилита для проверки, может ли переданное значение квалифицироваться как число.`}),`
`,c.jsxs(t.p,{children:[`Она корректно распознает как классический тип числа `,c.jsx(t.code,{children:`typeof value === 'number'`}),` (исключая `,c.jsx(t.code,{children:`NaN`}),` и `,c.jsx(t.code,{children:`Infinity`}),`), так и `,c.jsx(t.code,{children:`bigint`}),`, а также строковые представления чисел, убедившись с помощью регулярного выражения, что переданная строка содержит корректный числовой формат (включая целые, отрицательные и дробные числа со знаками `,c.jsx(t.code,{children:`+`}),` или `,c.jsx(t.code,{children:`-`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is number | string | bigint`}),`) — Вернет `,c.jsx(t.code,{children:`true`}),`, если объект данных относится к математическим числам, типу `,c.jsx(t.code,{children:`bigint`}),` либо если строка состоит только из цифр. В противном случае вернет `,c.jsx(t.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая тип значения до `,c.jsx(t.code,{children:`number | string | bigint`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isNumber } from '@dxtmisha/functional-basic'

console.log(isNumber(150)) // true
console.log(isNumber(3.14)) // true
console.log(isNumber('720')) // true (Строка, содержащая только цифры)

console.log(isNumber('-50')) // true (Отрицательные числа поддерживаются)
console.log(isNumber('3.14')) // true (Дробные числа тоже)
console.log(isNumber('15a')) // false (Содержит букву)
console.log(isNumber(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};