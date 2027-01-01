import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/escapeCmsSearchPattern - Экранирование поисковых шаблонов SQL`}),`
`,c.jsx(t.h1,{id:`escapecmssearchpattern`,children:c.jsx(t.code,{children:`escapeCmsSearchPattern`})}),`
`,c.jsxs(t.p,{children:[`Экранирует спецсимволы шаблонов PostgreSQL `,c.jsx(t.code,{children:`LIKE`}),` / `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`\\`}),`, `,c.jsx(t.code,{children:`%`}),` и `,c.jsx(t.code,{children:`_`}),`) за один проход регулярного выражения (`,c.jsx(t.code,{children:`REGEXP_SEARCH_PATTERN`}),`). Защищает поисковые запросы от непреднамеренной подстановки wildcard-символов при формировании предикатов `,c.jsx(t.code,{children:`%pattern%`}),` в `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — исходная поисковая строка для экранирования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — экранированная строка, безопасная для обёртывания в `,c.jsx(t.code,{children:`%...%`}),` в запросах `,c.jsx(t.code,{children:`ILIKE`}),` / `,c.jsx(t.code,{children:`LIKE`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { escapeCmsSearchPattern } from '@dxtmisha/cms-api'

escapeCmsSearchPattern('100%_test\\\\')
// '100\\\\%\\\\_test\\\\\\\\'

escapeCmsSearchPattern('plain-text')
// 'plain-text'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};