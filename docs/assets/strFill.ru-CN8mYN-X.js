import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/strFill - Создание строки, заполненной значением`}),`
`,c.jsx(n.h1,{id:`strfill`,children:c.jsx(n.code,{children:`strFill`})}),`
`,c.jsxs(n.p,{children:[`Возвращает строковое представление `,c.jsx(n.code,{children:`value`}),`, повторённое `,c.jsx(n.code,{children:`count`}),` раз. `,c.jsx(n.code,{children:`count`}),` задаёт число повторений, поэтому `,c.jsx(n.code,{children:`strFill('ab', 3)`}),` возвращает `,c.jsx(n.code,{children:`'ababab'`}),` длиной 6.`]}),`
`,c.jsxs(n.p,{children:[`Nullish-значения дают пустую строку; остальные преобразуются через `,c.jsx(n.code,{children:`String()`}),`. Число повторений по умолчанию — `,c.jsx(n.code,{children:`0`}),`. Дробные значения count усекаются к нулю, а `,c.jsx(n.code,{children:`NaN`}),` действует как `,c.jsx(n.code,{children:`0`}),`. Как и в нативном `,c.jsx(n.code,{children:`String.prototype.repeat`}),`, отрицательное после усечения или бесконечное число повторений вызывает `,c.jsx(n.code,{children:`RangeError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — значение для преобразования в строку и повторения; nullish-значения дают `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`count?: number`}),` — число повторений; по умолчанию `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — строка, заполненная указанным значением.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { strFill } from '@dxtmisha/functional-basic'

const string = strFill('a', 3)
console.log(string) // 'aaa'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};