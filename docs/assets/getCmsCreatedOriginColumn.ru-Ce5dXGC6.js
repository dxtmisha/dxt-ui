import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsCreatedOriginColumn - Колонка источника создания записи`}),`
`,c.jsx(t.h1,{id:`getcmscreatedorigincolumn`,children:c.jsx(t.code,{children:`getCmsCreatedOriginColumn`})}),`
`,c.jsxs(t.p,{children:[`Возвращает стандартное определение nullable-колонки внешнего ключа `,c.jsx(t.code,{children:`createdOrigin`}),`, ссылающейся на `,c.jsx(t.code,{children:`createdOrigins.code`}),` (`,c.jsx(t.code,{children:`onUpdate: 'cascade'`}),`, `,c.jsx(t.code,{children:`onDelete: 'set null'`}),`), для PostgreSQL-таблиц CMS с поддержкой `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),`. Использует отложенную ссылку (`,c.jsx(t.code,{children:`() => createdOrigins.code`}),`) для безопасного порядка инициализации схем.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` объект определений колонок Drizzle со свойством:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin`}),` — необязательная текстовая колонка `,c.jsx(t.code,{children:`text('created_origin')`}),` со ссылкой на `,c.jsx(t.code,{children:`created_origins.code`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsCreatedOriginColumn } from '@dxtmisha/cms-api'

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsCreatedOriginColumn()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};