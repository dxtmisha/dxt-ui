import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsDatabase - Полная инициализация базы данных CMS`}),`
`,c.jsx(n.h1,{id:`seedcmsdatabase`,children:c.jsx(n.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(n.p,{children:[`Выполняет идемпотентную инициализацию всех базовых записей CMS в строгом порядке зависимостей: источники создания (`,c.jsx(n.code,{children:`seedCmsCreatedOrigins`}),`), права доступа (`,c.jsx(n.code,{children:`seedCmsPermissions`}),`), роли со связями с правами (`,c.jsx(n.code,{children:`seedCmsRoles`}),`) и администратора по умолчанию с назначением ролей (`,c.jsx(n.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsSeedOptions`}),` — Дополняет или переопределяет значения по умолчанию: `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — объект со списками сохранённых записей `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` и записью `,c.jsx(n.code,{children:`adminUser`}),` (без `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};