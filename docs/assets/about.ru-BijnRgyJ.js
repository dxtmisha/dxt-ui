import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/# О библиотеке`}),`
`,c.jsx(n.h1,{id:`dxtmishacms-api`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`@dxtmisha/cms-api`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` — это независимая от серверного фреймворка ядровая библиотека для DXT CMS, включающая работу с базой данных, аутентификацию, ролевую модель доступа (RBAC), провайдеры файлов и хранилищ, а также стандартизированные обработчики API.`]}),`
`,c.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/cms-api
`})}),`
`,c.jsx(n.h2,{id:`зачем-нужна-эта-библиотека`,children:`Зачем нужна эта библиотека?`}),`
`,c.jsxs(n.p,{children:[`Серверная часть CMS требует единообразной работы с БД, безопасного управления сессиями, проверки прав доступа, загрузки файлов и предсказуемой обработки ошибок API. `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` инкапсулирует всю серверную бизнес-логику независимо от HTTP-фреймворка (Nitro/H3, Express, Fastify, Hono и др.), оставляя маршруты тонкими и строго типизированными.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Слой базы данных и запросов (PostgreSQL + Drizzle ORM)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),`, `,c.jsx(n.code,{children:`CmsDbQuery`}),`, `,c.jsx(n.code,{children:`CmsDbRelation`}),` и `,c.jsx(n.code,{children:`useCmsDb`}),` для управления подключениями к БД, типизированных выборок, связей, пагинации, поиска, сортировки и фильтрации по системному статусу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initCms`}),` и функции `,c.jsx(n.code,{children:`seedCms*`}),` для инициализации и наполнения базы источниками создания, правами, ролями и учётной записью администратора по умолчанию.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Аутентификация и сессии`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth`}),`, `,c.jsx(n.code,{children:`CmsAuthSession`}),`, `,c.jsx(n.code,{children:`CmsAuthCredentials`}),`, `,c.jsx(n.code,{children:`CmsAuthCookie`}),`, `,c.jsx(n.code,{children:`CmsAuthToken`}),` и `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` для проверки паролей, защиты от перебора (rate limiting), непрозрачных 256-битных токенов сессии (в БД хранятся как SHA-256 хэши), скользящего продления и работы с `,c.jsx(n.code,{children:`HttpOnly`}),` cookie через `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Готовые API-функции: `,c.jsx(n.code,{children:`apiCmsAuthLogin`}),`, `,c.jsx(n.code,{children:`apiCmsAuthLogout`}),`, `,c.jsx(n.code,{children:`apiCmsAuthLogoutAll`}),`, `,c.jsx(n.code,{children:`apiCmsAuthMe`}),`, `,c.jsx(n.code,{children:`apiCmsAuthSessionList`}),` и `,c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пользователи, роли, права и источники (RBAC)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Классы сущностей и менеджеров (`,c.jsx(n.code,{children:`CmsUserItem`}),` / `,c.jsx(n.code,{children:`CmsUserManager`}),`, `,c.jsx(n.code,{children:`CmsRoleItem`}),` / `,c.jsx(n.code,{children:`CmsRoleManager`}),`, `,c.jsx(n.code,{children:`CmsPermissionItem`}),` / `,c.jsx(n.code,{children:`CmsPermissionManager`}),`, `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),`, `,c.jsx(n.code,{children:`CmsSessionItem`}),` / `,c.jsx(n.code,{children:`CmsSessionManager`}),`).`]}),`
`,c.jsxs(n.li,{children:[`CRUD-функции API для ролей, прав доступа и источников создания (`,c.jsx(n.code,{children:`apiCmsRole*`}),`, `,c.jsx(n.code,{children:`apiCmsPermission*`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOrigin*`}),`) на базе `,c.jsx(n.code,{children:`executeCmsApi*`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Файловые провайдеры и хранилища`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Единая файловая абстракция (`,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsFileAbstract`}),`) с адаптерами `,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` и `,c.jsx(n.code,{children:`CmsFileGoogle`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Абстракция key-value хранилища (`,c.jsx(n.code,{children:`CmsStorage`}),`, `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`) с реализациями `,c.jsx(n.code,{children:`CmsStorageLocal`}),` и `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Безопасность и единый формат ответов API`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsPassword`}),` и `,c.jsx(n.code,{children:`CmsVerification`}),` для хэширования паролей и кодов подтверждения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApi`}),`, `,c.jsx(n.code,{children:`toApiErrorResponse`}),` и `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),` для стандартизированного формата `,c.jsx(n.code,{children:`{ status: 'success', data }`}),` и `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};