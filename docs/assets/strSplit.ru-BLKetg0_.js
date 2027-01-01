import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/strSplit - Разделение строки с поддержкой лимита (PHP style)`}),`
`,c.jsx(t.h1,{id:`strsplit`,children:c.jsx(t.code,{children:`strSplit`})}),`
`,c.jsxs(t.p,{children:[`Разделяет строку на массив подстрок по указанному разделителю. В отличие от стандартного `,c.jsx(t.code,{children:`String.prototype.split`}),`, при указании лимита оставшаяся часть строки сохраняется в последнем элементе массива (аналогично функции `,c.jsx(t.code,{children:`explode`}),` в PHP).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Входное значение для преобразования в строку и разделения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`separator: string = ''`}),` — Строка-разделитель (по умолчанию `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Максимальное количество элементов. Если элементов больше лимита, последний элемент будет содержать весь остаток строки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string[]`}),` — Массив подстрок.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { strSplit } from '@dxtmisha/functional-basic'

// Без лимита
strSplit('a.b.c.d', '.') // ['a', 'b', 'c', 'd']

// С лимитом 2
strSplit('a.b.c.d', '.', 2) // ['a', 'b.c.d']

// С числом в качестве значения
strSplit(123.456, '.') // ['123', '456']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};