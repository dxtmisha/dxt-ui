import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsCodeColumn - Уникальная колонка кода`}),`
`,c.jsx(r.h1,{id:`getcmscodecolumn`,children:c.jsx(r.code,{children:`getCmsCodeColumn`})}),`
`,c.jsxs(r.p,{children:[`Возвращает стандартное определение текстовой колонки уникального кода `,c.jsx(r.code,{children:`code`}),` (`,c.jsx(r.code,{children:`text('code').notNull().unique()`}),`) для таблиц CMS в PostgreSQL, соответствующее контракту `,c.jsx(r.code,{children:`CmsDbCodeAbstract`}),`.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойством:`]}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`code`}),` — обязательная уникальная текстовая колонка `,c.jsx(r.code,{children:`text('code').notNull().unique()`}),`.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCodeColumn } from '@dxtmisha/cms-api'

export const roles = pgTable('roles', {
  ...getCmsBaseColumns(),
  ...getCmsCodeColumn()
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};