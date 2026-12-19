import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isEmpty - Проверка на null, undefined или пустую строку`}),`
`,c.jsx(n.h1,{id:`isempty`,children:c.jsx(n.code,{children:`isEmpty`})}),`
`,c.jsxs(n.p,{children:[`Строгая функция-предикат и type guard, проверяющая, является ли значение `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или пустой строкой (`,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.p,{children:[`В отличие от обычной логической проверки `,c.jsx(n.code,{children:`!value`}),` (которая отбрасывает число `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`false`}),`) и функции `,c.jsx(n.code,{children:`isFilled()`}),` (для которой объекты без собственных перечислимых свойств, такие как `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`File`}),` или `,c.jsx(n.code,{children:`ArrayBuffer`}),`, считаются пустыми), `,c.jsx(n.code,{children:`isEmpty()`}),` проверяет исключительно `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` и `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — любое проверяемое значение (необязательно).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`value is Undefined | ''`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если значение равно `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`''`}),`, сужая тип переменной в TypeScript до `,c.jsx(n.code,{children:`null | undefined | ''`}),` (и исключая эти варианты в ветке `,c.jsx(n.code,{children:`else`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isEmpty } from '@dxtmisha/functional-basic'

isEmpty(undefined) // true
isEmpty(null) // true
isEmpty('') // true

// Нули, булевы значения, пробелы и бинарные объекты возвращают false
isEmpty(0) // false
isEmpty(false) // false
isEmpty(' ') // false
isEmpty(new Blob(['data'])) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};