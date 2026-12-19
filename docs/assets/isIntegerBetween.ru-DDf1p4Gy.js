import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isIntegerBetween - Проверка вхождения в целочисленный интервал`}),`
`,c.jsx(n.h1,{id:`isintegerbetween`,children:c.jsx(n.code,{children:`isIntegerBetween`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, входит ли число в полуоткрытый интервал, заданный `,c.jsx(n.code,{children:`between`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Нижняя граница равна `,c.jsx(n.code,{children:`Math.floor(between)`}),` с округлением к минус бесконечности. Нижняя граница включена, верхняя исключена. Если любой аргумент равен `,c.jsx(n.code,{children:`NaN`}),` или бесконечности, функция возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Формула: `,c.jsx(n.code,{children:`floor(between) <= value < floor(between) + 1`})]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Проверяемое число.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`between: number`}),` — Базовое число, определяющее интервал после округления вниз.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если число находится в заданном целочисленном диапазоне.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isIntegerBetween } from '@dxtmisha/functional-basic'

// Интервал [5, 6)
console.log(isIntegerBetween(5.2, 5.8)) // true (Math.floor(5.8) = 5)
console.log(isIntegerBetween(5.99, 5))  // true
console.log(isIntegerBetween(6, 5))     // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};