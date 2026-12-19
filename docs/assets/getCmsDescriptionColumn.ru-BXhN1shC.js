import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/getCmsDescriptionColumn - Необязательная колонка описания`}),`
`,c.jsx(n.h1,{id:`getcmsdescriptioncolumn`,children:c.jsx(n.code,{children:`getCmsDescriptionColumn`})}),`
`,c.jsxs(n.p,{children:[`Возвращает стандартное определение необязательной текстовой колонки описания `,c.jsx(n.code,{children:`description`}),` (`,c.jsx(n.code,{children:`text('description')`}),`) для таблиц CMS в PostgreSQL.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойством:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description`}),` — необязательная текстовая колонка `,c.jsx(n.code,{children:`text('description')`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsDescriptionColumn } from '@dxtmisha/cms-api'

export const tags = pgTable('tags', {
  ...getCmsBaseColumns(),
  ...getCmsDescriptionColumn()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};