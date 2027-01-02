import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsRoles - Инициализация ролей и их прав`}),`
`,c.jsx(t.h1,{id:`seedcmsroles`,children:c.jsx(t.code,{children:`seedCmsRoles`})}),`
`,c.jsxs(t.p,{children:[`Идемпотентно добавляет стандартные роли CMS (`,c.jsx(t.code,{children:`CMS_DEFAULT_ROLES`}),`) в таблицу `,c.jsx(t.code,{children:`roles`}),` через `,c.jsx(t.code,{children:`seedCmsByCode`}),` и связывает каждую сохранённую роль с её кодами прав доступа в `,c.jsx(t.code,{children:`role_permissions`}),` с помощью `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customRoles?: readonly CmsRoleSeed[]`}),` — Свои записи, дополняющие или переопределяющие значения по умолчанию.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsRole[]>`}),` — список сохранённых записей ролей.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsRoles } from '@dxtmisha/cms-api'

const roleRows = await db.transaction(async (tx) => {
  return await seedCmsRoles(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};