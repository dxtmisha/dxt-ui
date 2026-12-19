import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/toIds - Нормализация списка идентификаторов`}),`
`,c.jsx(n.h1,{id:`toids`,children:c.jsx(n.code,{children:`toIds`})}),`
`,c.jsxs(n.p,{children:[`Фильтрует и дедуплицирует исходный список идентификаторов записей, оставляя только корректные положительные безопасные целые числа (`,c.jsx(n.code,{children:`> 0`}),` и `,c.jsx(n.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`). Использует `,c.jsx(n.code,{children:`isArray()`}),`, `,c.jsx(n.code,{children:`uniqueArray()`}),` и `,c.jsx(n.code,{children:`isPositiveInteger()`}),` из `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`, сохраняя порядок первого появления без мутации исходного массива.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ids?: readonly unknown[]`}),` — необязательный исходный список идентификаторов записей.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`number[]`}),` — уникальный массив положительных безопасных целых идентификаторов (или `,c.jsx(n.code,{children:`[]`}),`, если вход не передан, пуст или не является массивом).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toIds } from '@dxtmisha/cms-api'

toIds([3, 1, 3, -5, 0, 1.5, '2', null, 2])
// [3, 1, 2]

toIds([])
// []
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};