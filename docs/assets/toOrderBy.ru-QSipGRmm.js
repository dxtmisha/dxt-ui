import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/toOrderBy - Нормализация сортировки SQL`}),`
`,c.jsx(t.h1,{id:`toorderby`,children:c.jsx(t.code,{children:`toOrderBy`})}),`
`,c.jsxs(t.p,{children:[`Преобразует одиночное выражение Drizzle `,c.jsx(t.code,{children:`SQL`}),` или массив выражений сортировки в непустой список `,c.jsx(t.code,{children:`readonly SQL[]`}),` для запросов PostgreSQL. При отсутствии `,c.jsx(t.code,{children:`orderBy`}),` или передаче пустого массива автоматически возвращает сортировку по возрастанию идентификатора таблицы (`,c.jsx(t.code,{children:`[asc(table.id)]`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle с первичным ключом `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — необязательное выражение сортировки SQL или массив выражений.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly SQL[]`}),` — непустой массив выражений сортировки SQL (`,c.jsx(t.code,{children:`[asc(table.id)]`}),` по умолчанию).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { asc, desc } from 'drizzle-orm'
import { permissions, toOrderBy } from '@dxtmisha/cms-api'

toOrderBy(permissions)
// [asc(permissions.id)]

toOrderBy(permissions, desc(permissions.createdAt))
// [desc(permissions.createdAt)]

toOrderBy(permissions, [desc(permissions.createdAt), asc(permissions.code)])
// [desc(permissions.createdAt), asc(permissions.code)]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};