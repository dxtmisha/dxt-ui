import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/getCmsCreatedOriginColumn - Колонка источника создания записи`}),`
`,c.jsx(n.h1,{id:`getcmscreatedorigincolumn`,children:c.jsx(n.code,{children:`getCmsCreatedOriginColumn`})}),`
`,c.jsxs(n.p,{children:[`Возвращает стандартное определение nullable-колонки внешнего ключа `,c.jsx(n.code,{children:`createdOrigin`}),`, ссылающейся на `,c.jsx(n.code,{children:`createdOrigins.code`}),` (`,c.jsx(n.code,{children:`onUpdate: 'cascade'`}),`, `,c.jsx(n.code,{children:`onDelete: 'set null'`}),`), для PostgreSQL-таблиц CMS с поддержкой `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),`. Использует отложенную ссылку (`,c.jsx(n.code,{children:`() => createdOrigins.code`}),`) для безопасного порядка инициализации схем.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойством:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin`}),` — необязательная текстовая колонка `,c.jsx(n.code,{children:`text('created_origin')`}),` со ссылкой на `,c.jsx(n.code,{children:`created_origins.code`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCreatedOriginColumn } from '@dxtmisha/cms-api'

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsCreatedOriginColumn()
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};