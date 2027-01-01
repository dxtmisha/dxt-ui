import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsAdminUser - Инициализация администратора по умолчанию`}),`
`,c.jsx(t.h1,{id:`seedcmsadminuser`,children:c.jsx(t.code,{children:`seedCmsAdminUser`})}),`
`,c.jsxs(t.p,{children:[`Идемпотентно добавляет стандартную учётную запись администратора CMS (`,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`) в таблицу `,c.jsx(t.code,{children:`users`}),` с помощью `,c.jsx(t.code,{children:`onConflictDoNothing({ target: users.email })`}),`, загружает публичную запись без `,c.jsx(t.code,{children:`passwordHash`}),` и назначает роли по умолчанию (`,c.jsx(t.code,{children:`super_admin`}),`) через `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Извлекает список ролей `,c.jsx(t.code,{children:`roles`}),` (`,c.jsx(t.code,{children:`roleCodes`}),`) и поля пользователя из `,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Вставляет запись администратора в таблицу `,c.jsx(t.code,{children:`users`}),` через `,c.jsx(t.code,{children:`.onConflictDoNothing({ target: users.email })`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Выбирает публичные колонки пользователя (`,c.jsx(t.code,{children:`USER_PUBLIC_COLUMNS`}),`, без `,c.jsx(t.code,{children:`passwordHash`}),`) по `,c.jsx(t.code,{children:`email`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если запись найдена и список ролей не пуст, связывает пользователя с таблицей `,c.jsx(t.code,{children:`roles`}),` через `,c.jsx(t.code,{children:`userRoles`}),` с помощью `,c.jsx(t.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`customAdminUser?: CmsAdminUserSeed | false`}),` — Свой аккаунт администратора вместо `,c.jsx(t.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`; `,c.jsx(t.code,{children:`false`}),` пропускает сидинг.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsUserPublic | undefined>`}),` — публичную запись администратора без `,c.jsx(t.code,{children:`passwordHash`}),` или `,c.jsx(t.code,{children:`undefined`}),`, если запись не найдена.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsAdminUser } from '@dxtmisha/cms-api'

const adminUser = await db.transaction(async (tx) => {
  return await seedCmsAdminUser(tx)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};