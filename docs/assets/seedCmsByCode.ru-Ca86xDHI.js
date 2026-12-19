import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsByCode - Идемпотентное заполнение по коду`}),`
`,c.jsx(n.h1,{id:`seedcmsbycode`,children:c.jsx(n.code,{children:`seedCmsByCode`})}),`
`,c.jsxs(n.p,{children:[`Универсальный хелпер для идемпотентной вставки записей в любую таблицу Drizzle с уникальной колонкой `,c.jsx(n.code,{children:`code`}),` (`,c.jsx(n.code,{children:`CmsDbCodeTable`}),`) через `,c.jsx(n.code,{children:`onConflictDoNothing({ target: table.code })`}),` и последующего возврата всех сохранённых строк по переданным кодам.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`При пустом массиве `,c.jsx(n.code,{children:`items`}),` сразу возвращает `,c.jsx(n.code,{children:`[]`}),` без обращения к базе данных.`]}),`
`,c.jsxs(n.li,{children:[`Выполняет один пакетный запрос `,c.jsx(n.code,{children:`.insert(table).values([...items]).onConflictDoNothing({ target: table.code })`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Дедуплицирует коды через `,c.jsx(n.code,{children:`uniqueArray`}),` и выбирает все соответствующие записи из таблицы через `,c.jsx(n.code,{children:`inArray(table.code, codes)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — схема таблицы Drizzle с уникальной колонкой `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: readonly TItem[]`}),` — список вставляемых записей с обязательным полем `,c.jsx(n.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TTable extends CmsDbCodeTable`}),` — схема целевой таблицы PostgreSQL с колонками `,c.jsx(n.code,{children:`id`}),` и уникальной `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends TTable['$inferInsert'] & { code: string } = TTable['$inferInsert'] & { code: string }`}),` — тип вставляемых данных с обязательным `,c.jsx(n.code,{children:`code: string`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TTable['$inferSelect'][]>`}),` — список сохранённых строк таблицы, соответствующих переданным кодам.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createdOrigins, seedCmsByCode } from '@dxtmisha/cms-api'

const records = await seedCmsByCode(db, createdOrigins, [
  { code: 'system', name: 'System' },
  { code: 'api', name: 'API' }
])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};