import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsBasicInfoColumns - Колонки названия и описания`}),`
`,c.jsx(n.h1,{id:`getcmsbasicinfocolumns`,children:c.jsx(n.code,{children:`getCmsBasicInfoColumns`})}),`
`,c.jsxs(n.p,{children:[`Формирует и возвращает стандартные определения колонок `,c.jsx(n.code,{children:`name`}),` и `,c.jsx(n.code,{children:`description`}),` для таблиц CMS в PostgreSQL путём объединения `,c.jsx(n.code,{children:`getCmsNameColumn()`}),` и `,c.jsx(n.code,{children:`getCmsDescriptionColumn()`}),`. Соответствует контракту `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),` (`,c.jsx(n.code,{children:`name: string`}),`, `,c.jsx(n.code,{children:`description: string | null`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойствами:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name`}),` — обязательная колонка `,c.jsx(n.code,{children:`text('name').notNull()`}),` из `,c.jsx(n.code,{children:`getCmsNameColumn()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description`}),` — необязательная nullable-колонка `,c.jsx(n.code,{children:`text('description')`}),` из `,c.jsx(n.code,{children:`getCmsDescriptionColumn()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsBasicInfoColumns } from '@dxtmisha/cms-api'

export const categories = pgTable('categories', {
  ...getCmsBaseColumns(),
  ...getCmsBasicInfoColumns()
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};