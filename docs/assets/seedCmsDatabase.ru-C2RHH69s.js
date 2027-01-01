import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsDatabase - Полная инициализация базы данных CMS`}),`
`,c.jsx(t.h1,{id:`seedcmsdatabase`,children:c.jsx(t.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(t.p,{children:[`Выполняет идемпотентную инициализацию всех базовых записей CMS в строгом порядке зависимостей: источники создания (`,c.jsx(t.code,{children:`seedCmsCreatedOrigins`}),`), права доступа (`,c.jsx(t.code,{children:`seedCmsPermissions`}),`), роли со связями с правами (`,c.jsx(t.code,{children:`seedCmsRoles`}),`) и администратора по умолчанию с назначением ролей (`,c.jsx(t.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsSeedOptions`}),` — Дополняет или переопределяет значения по умолчанию: `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`adminUser`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsSeedResult>`}),` — объект со списками сохранённых записей `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),` и записью `,c.jsx(t.code,{children:`adminUser`}),` (без `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};