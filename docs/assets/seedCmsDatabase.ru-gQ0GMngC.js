import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsDatabase - Полная инициализация базы данных CMS`}),`
`,c.jsx(n.h1,{id:`seedcmsdatabase`,children:c.jsx(n.code,{children:`seedCmsDatabase`})}),`
`,c.jsxs(n.p,{children:[`Выполняет идемпотентную инициализацию всех базовых записей CMS в строгом порядке зависимостей: источники создания (`,c.jsx(n.code,{children:`seedCmsCreatedOrigins`}),`), права доступа (`,c.jsx(n.code,{children:`seedCmsPermissions`}),`), роли со связями с правами (`,c.jsx(n.code,{children:`seedCmsRoles`}),`) и администратора по умолчанию с назначением ролей (`,c.jsx(n.code,{children:`seedCmsAdminUser`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — объект со списками сохранённых записей `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` и записью `,c.jsx(n.code,{children:`adminUser`}),` (без `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsDatabase } from '@dxtmisha/cms-api'

const result = await db.transaction(async (tx) => {
  return await seedCmsDatabase(tx)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};