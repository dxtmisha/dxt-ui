import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFloat - Проверка на число или дробное число`}),`
`,c.jsx(n.h1,{id:`isfloat`,children:c.jsx(n.code,{children:`isFloat`})}),`
`,c.jsxs(n.p,{children:[`Принимает конечные числа JavaScript (включая целые) и десятичные строки после удаления внешних пробелов. В строке допустим начальный знак `,c.jsx(n.code,{children:`+`}),` или `,c.jsx(n.code,{children:`-`}),`; цифры до точки обязательны, а при наличии точки обязательны и цифры после неё.`]}),`
`,c.jsxs(n.p,{children:[`Строки `,c.jsx(n.code,{children:`'1e3'`}),`, `,c.jsx(n.code,{children:`'0x10'`}),`, `,c.jsx(n.code,{children:`'.5'`}),` и `,c.jsx(n.code,{children:`'1.'`}),` отклоняются, как и `,c.jsx(n.code,{children:`NaN`}),`, бесконечности и bigint. Для строк проверяется десятичный синтаксис без преобразования в число.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — значения для проверки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` для конечного числа или десятичной строки указанного формата, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFloat } from '@dxtmisha/functional-basic'

console.log(isFloat(123)) // true
console.log(isFloat('123.45')) // true
console.log(isFloat('abc')) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};