import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/toIds - Нормализация списка идентификаторов`}),`
`,c.jsx(t.h1,{id:`toids`,children:c.jsx(t.code,{children:`toIds`})}),`
`,c.jsxs(t.p,{children:[`Фильтрует и дедуплицирует исходный список идентификаторов записей, оставляя только корректные положительные безопасные целые числа (`,c.jsx(t.code,{children:`> 0`}),` и `,c.jsx(t.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`). Использует `,c.jsx(t.code,{children:`isArray()`}),`, `,c.jsx(t.code,{children:`uniqueArray()`}),` и `,c.jsx(t.code,{children:`isPositiveInteger()`}),` из `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`, сохраняя порядок первого появления без мутации исходного массива.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ids?: readonly unknown[]`}),` — необязательный исходный список идентификаторов записей.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`number[]`}),` — уникальный массив положительных безопасных целых идентификаторов (или `,c.jsx(t.code,{children:`[]`}),`, если вход не передан, пуст или не является массивом).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toIds } from '@dxtmisha/cms-api'

toIds([3, 1, 3, -5, 0, 1.5, '2', null, 2])
// [3, 1, 2]

toIds([])
// []
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};