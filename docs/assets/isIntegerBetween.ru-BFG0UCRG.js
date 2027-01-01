import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isIntegerBetween - Проверка вхождения в целочисленный интервал`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};