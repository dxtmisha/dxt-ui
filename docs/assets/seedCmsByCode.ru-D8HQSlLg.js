import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsByCode - Идемпотентное заполнение по коду`}),`
`,c.jsx(t.h1,{id:`seedcmsbycode`,children:c.jsx(t.code,{children:`seedCmsByCode`})}),`
`,c.jsxs(t.p,{children:[`Универсальный хелпер для идемпотентной вставки записей в любую таблицу Drizzle с уникальной колонкой `,c.jsx(t.code,{children:`code`}),` (`,c.jsx(t.code,{children:`CmsDbCodeTable`}),`) через `,c.jsx(t.code,{children:`onConflictDoNothing({ target: table.code })`}),` и последующего возврата всех сохранённых строк по переданным кодам.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`При пустом массиве `,c.jsx(t.code,{children:`items`}),` сразу возвращает `,c.jsx(t.code,{children:`[]`}),` без обращения к базе данных.`]}),`
`,c.jsxs(t.li,{children:[`Выполняет один пакетный запрос `,c.jsx(t.code,{children:`.insert(table).values([...items]).onConflictDoNothing({ target: table.code })`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Дедуплицирует коды через `,c.jsx(t.code,{children:`uniqueArray`}),` и выбирает все соответствующие записи из таблицы через `,c.jsx(t.code,{children:`inArray(table.code, codes)`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — схема таблицы Drizzle с уникальной колонкой `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: readonly TItem[]`}),` — список вставляемых записей с обязательным полем `,c.jsx(t.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TTable extends CmsDbCodeTable`}),` — схема целевой таблицы PostgreSQL с колонками `,c.jsx(t.code,{children:`id`}),` и уникальной `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends TTable['$inferInsert'] & { code: string } = TTable['$inferInsert'] & { code: string }`}),` — тип вставляемых данных с обязательным `,c.jsx(t.code,{children:`code: string`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TTable['$inferSelect'][]>`}),` — список сохранённых строк таблицы, соответствующих переданным кодам.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createdOrigins, seedCmsByCode } from '@dxtmisha/cms-api'

const records = await seedCmsByCode(db, createdOrigins, [
  { code: 'system', name: 'System' },
  { code: 'api', name: 'API' }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};