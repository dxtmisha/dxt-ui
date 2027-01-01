import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFilledOrNumber - Заполненное значение или число, включая ноль`}),`
`,c.jsx(n.h1,{id:`isfilledornumber`,children:c.jsx(n.code,{children:`isFilledOrNumber`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, что значение заполнено `,c.jsx(n.strong,{children:`или`}),` является числом, поэтому `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),` проходят проверку. Работает как защитник типа TypeScript.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — проверяемое значение.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` для заполненных значений, `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFilledOrNumber } from '@dxtmisha/functional-basic'

isFilledOrNumber(0) // true
isFilledOrNumber('0') // true
isFilledOrNumber('') // false
isFilledOrNumber(undefined) // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};