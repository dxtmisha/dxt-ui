import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/getCmsBaseColumns - Базовые колонки таблиц CMS`}),`
`,c.jsx(n.h1,{id:`getcmsbasecolumns`,children:c.jsx(n.code,{children:`getCmsBaseColumns`})}),`
`,c.jsxs(n.p,{children:[`Формирует и возвращает стандартный набор базовых колонок для PostgreSQL-таблиц сущностей CMS (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`), объединяя `,c.jsx(n.code,{children:`getCmsIdColumn()`}),`, `,c.jsx(n.code,{children:`getCmsSystemStatusColumn()`}),` и `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`. Обеспечивает соответствие контракту `,c.jsx(n.code,{children:`CmsIdTable`}),` и при каждом вызове возвращает свежие экземпляры колонок Drizzle.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойствами:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id`}),` — первичный ключ `,c.jsx(n.code,{children:`serial('id').primaryKey()`}),` из `,c.jsx(n.code,{children:`getCmsIdColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus`}),` — `,c.jsx(n.code,{children:`text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)`}),` из `,c.jsx(n.code,{children:`getCmsSystemStatusColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt`}),` — `,c.jsx(n.code,{children:`timestamp('created_at').defaultNow().notNull()`}),` из `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt`}),` — `,c.jsx(n.code,{children:`timestamp('updated_at').defaultNow().notNull()`}),` из `,c.jsx(n.code,{children:`getCmsTimestampColumns()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable, text } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns } from '@dxtmisha/cms-api'

export const articles = pgTable('articles', {
  ...getCmsBaseColumns(),
  slug: text('slug').notNull()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};