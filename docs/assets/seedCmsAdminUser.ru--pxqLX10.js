import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsAdminUser - Инициализация администратора по умолчанию`}),`
`,c.jsx(n.h1,{id:`seedcmsadminuser`,children:c.jsx(n.code,{children:`seedCmsAdminUser`})}),`
`,c.jsxs(n.p,{children:[`Идемпотентно добавляет стандартную учётную запись администратора CMS (`,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`) в таблицу `,c.jsx(n.code,{children:`users`}),` с помощью `,c.jsx(n.code,{children:`onConflictDoNothing({ target: users.email })`}),`, загружает публичную запись без `,c.jsx(n.code,{children:`passwordHash`}),` и назначает роли по умолчанию (`,c.jsx(n.code,{children:`super_admin`}),`) через `,c.jsx(n.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Извлекает список ролей `,c.jsx(n.code,{children:`roles`}),` (`,c.jsx(n.code,{children:`roleCodes`}),`) и поля пользователя из `,c.jsx(n.code,{children:`CMS_DEFAULT_ADMIN_USER`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Вставляет запись администратора в таблицу `,c.jsx(n.code,{children:`users`}),` через `,c.jsx(n.code,{children:`.onConflictDoNothing({ target: users.email })`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Выбирает публичные колонки пользователя (`,c.jsx(n.code,{children:`USER_PUBLIC_COLUMNS`}),`, без `,c.jsx(n.code,{children:`passwordHash`}),`) по `,c.jsx(n.code,{children:`email`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если запись найдена и список ролей не пуст, связывает пользователя с таблицей `,c.jsx(n.code,{children:`roles`}),` через `,c.jsx(n.code,{children:`userRoles`}),` с помощью `,c.jsx(n.code,{children:`seedCmsRelationByCode`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsUserPublic | undefined>`}),` — публичную запись администратора без `,c.jsx(n.code,{children:`passwordHash`}),` или `,c.jsx(n.code,{children:`undefined`}),`, если запись не найдена.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsAdminUser } from '@dxtmisha/cms-api'

const adminUser = await db.transaction(async (tx) => {
  return await seedCmsAdminUser(tx)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};