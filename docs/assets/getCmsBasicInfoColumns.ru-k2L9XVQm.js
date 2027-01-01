import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsBasicInfoColumns - Колонки названия и описания`}),`
`,c.jsx(t.h1,{id:`getcmsbasicinfocolumns`,children:c.jsx(t.code,{children:`getCmsBasicInfoColumns`})}),`
`,c.jsxs(t.p,{children:[`Формирует и возвращает стандартные определения колонок `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`}),` для таблиц CMS в PostgreSQL путём объединения `,c.jsx(t.code,{children:`getCmsNameColumn()`}),` и `,c.jsx(t.code,{children:`getCmsDescriptionColumn()`}),`. Соответствует контракту `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),` (`,c.jsx(t.code,{children:`name: string`}),`, `,c.jsx(t.code,{children:`description: string | null`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойствами:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name`}),` — обязательная колонка `,c.jsx(t.code,{children:`text('name').notNull()`}),` из `,c.jsx(t.code,{children:`getCmsNameColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description`}),` — необязательная nullable-колонка `,c.jsx(t.code,{children:`text('description')`}),` из `,c.jsx(t.code,{children:`getCmsDescriptionColumn()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsBasicInfoColumns } from '@dxtmisha/cms-api'

export const categories = pgTable('categories', {
  ...getCmsBaseColumns(),
  ...getCmsBasicInfoColumns()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};