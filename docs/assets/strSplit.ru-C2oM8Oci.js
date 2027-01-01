import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/strSplit - Разделение строки с поддержкой лимита (PHP style)`}),`
`,c.jsx(n.h1,{id:`strsplit`,children:c.jsx(n.code,{children:`strSplit`})}),`
`,c.jsxs(n.p,{children:[`Разделяет строку на массив подстрок по указанному разделителю. В отличие от стандартного `,c.jsx(n.code,{children:`String.prototype.split`}),`, при указании лимита оставшаяся часть строки сохраняется в последнем элементе массива (аналогично функции `,c.jsx(n.code,{children:`explode`}),` в PHP).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Входное значение для преобразования в строку и разделения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`separator: string = ''`}),` — Строка-разделитель (по умолчанию `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Максимальное количество элементов. Если элементов больше лимита, последний элемент будет содержать весь остаток строки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string[]`}),` — Массив подстрок.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { strSplit } from '@dxtmisha/functional-basic'

// Без лимита
strSplit('a.b.c.d', '.') // ['a', 'b', 'c', 'd']

// С лимитом 2
strSplit('a.b.c.d', '.', 2) // ['a', 'b.c.d']

// С числом в качестве значения
strSplit(123.456, '.') // ['123', '456']
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};