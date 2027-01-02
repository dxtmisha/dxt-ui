import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isEmpty - Проверка на null, undefined или пустую строку`}),`
`,c.jsx(t.h1,{id:`isempty`,children:c.jsx(t.code,{children:`isEmpty`})}),`
`,c.jsxs(t.p,{children:[`Строгая функция-предикат и type guard, проверяющая, является ли значение `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или пустой строкой (`,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.p,{children:[`В отличие от обычной логической проверки `,c.jsx(t.code,{children:`!value`}),` (которая отбрасывает число `,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`false`}),`) и функции `,c.jsx(t.code,{children:`isFilled()`}),` (для которой объекты без собственных перечислимых свойств, такие как `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`File`}),` или `,c.jsx(t.code,{children:`ArrayBuffer`}),`, считаются пустыми), `,c.jsx(t.code,{children:`isEmpty()`}),` проверяет исключительно `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` и `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — любое проверяемое значение (необязательно).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`value is Undefined | ''`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если значение равно `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`''`}),`, сужая тип переменной в TypeScript до `,c.jsx(t.code,{children:`null | undefined | ''`}),` (и исключая эти варианты в ветке `,c.jsx(t.code,{children:`else`}),`).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isEmpty } from '@dxtmisha/functional-basic'

isEmpty(undefined) // true
isEmpty(null) // true
isEmpty('') // true

// Нули, булевы значения, пробелы и бинарные объекты возвращают false
isEmpty(0) // false
isEmpty(false) // false
isEmpty(' ') // false
isEmpty(new Blob(['data'])) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};