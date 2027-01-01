import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/toOrderBy - Нормализация сортировки SQL`}),`
`,c.jsx(n.h1,{id:`toorderby`,children:c.jsx(n.code,{children:`toOrderBy`})}),`
`,c.jsxs(n.p,{children:[`Преобразует одиночное выражение Drizzle `,c.jsx(n.code,{children:`SQL`}),` или массив выражений сортировки в непустой список `,c.jsx(n.code,{children:`readonly SQL[]`}),` для запросов PostgreSQL. При отсутствии `,c.jsx(n.code,{children:`orderBy`}),` или передаче пустого массива автоматически возвращает сортировку по возрастанию идентификатора таблицы (`,c.jsx(n.code,{children:`[asc(table.id)]`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle с первичным ключом `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — необязательное выражение сортировки SQL или массив выражений.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`readonly SQL[]`}),` — непустой массив выражений сортировки SQL (`,c.jsx(n.code,{children:`[asc(table.id)]`}),` по умолчанию).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { asc, desc } from 'drizzle-orm'
import { permissions, toOrderBy } from '@dxtmisha/cms-api'

toOrderBy(permissions)
// [asc(permissions.id)]

toOrderBy(permissions, desc(permissions.createdAt))
// [desc(permissions.createdAt)]

toOrderBy(permissions, [desc(permissions.createdAt), asc(permissions.code)])
// [desc(permissions.createdAt), asc(permissions.code)]
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};