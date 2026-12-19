import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isNumber - Проверка на число`}),`
`,c.jsx(n.h1,{id:`isnumber`,children:c.jsx(n.code,{children:`isNumber`})}),`
`,c.jsx(n.p,{children:`Универсальная утилита для проверки, может ли переданное значение квалифицироваться как число.`}),`
`,c.jsxs(n.p,{children:[`Она корректно распознает как классический тип числа `,c.jsx(n.code,{children:`typeof value === 'number'`}),` (исключая `,c.jsx(n.code,{children:`NaN`}),` и `,c.jsx(n.code,{children:`Infinity`}),`), так и `,c.jsx(n.code,{children:`bigint`}),`, а также строковые представления чисел, убедившись с помощью регулярного выражения, что переданная строка содержит корректный числовой формат (включая целые, отрицательные и дробные числа со знаками `,c.jsx(n.code,{children:`+`}),` или `,c.jsx(n.code,{children:`-`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is number | string | bigint`}),`) — Вернет `,c.jsx(n.code,{children:`true`}),`, если объект данных относится к математическим числам, типу `,c.jsx(n.code,{children:`bigint`}),` либо если строка состоит только из цифр. В противном случае вернет `,c.jsx(n.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) TypeScript, сужая тип значения до `,c.jsx(n.code,{children:`number | string | bigint`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isNumber } from '@dxtmisha/functional-basic'

console.log(isNumber(150)) // true
console.log(isNumber(3.14)) // true
console.log(isNumber('720')) // true (Строка, содержащая только цифры)

console.log(isNumber('-50')) // true (Отрицательные числа поддерживаются)
console.log(isNumber('3.14')) // true (Дробные числа тоже)
console.log(isNumber('15a')) // false (Содержит букву)
console.log(isNumber(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};