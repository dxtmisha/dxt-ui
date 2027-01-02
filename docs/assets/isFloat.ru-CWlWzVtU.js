import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFloat - Проверка на число или дробное число`}),`
`,c.jsx(t.h1,{id:`isfloat`,children:c.jsx(t.code,{children:`isFloat`})}),`
`,c.jsxs(t.p,{children:[`Принимает конечные числа JavaScript (включая целые) и десятичные строки после удаления внешних пробелов. В строке допустим начальный знак `,c.jsx(t.code,{children:`+`}),` или `,c.jsx(t.code,{children:`-`}),`; цифры до точки обязательны, а при наличии точки обязательны и цифры после неё.`]}),`
`,c.jsxs(t.p,{children:[`Строки `,c.jsx(t.code,{children:`'1e3'`}),`, `,c.jsx(t.code,{children:`'0x10'`}),`, `,c.jsx(t.code,{children:`'.5'`}),` и `,c.jsx(t.code,{children:`'1.'`}),` отклоняются, как и `,c.jsx(t.code,{children:`NaN`}),`, бесконечности и bigint. Для строк проверяется десятичный синтаксис без преобразования в число.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — значения для проверки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` для конечного числа или десятичной строки указанного формата, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFloat } from '@dxtmisha/functional-basic'

console.log(isFloat(123)) // true
console.log(isFloat('123.45')) // true
console.log(isFloat('abc')) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};