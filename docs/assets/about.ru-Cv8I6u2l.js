import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/# О библиотеке`}),`
`,c.jsx(t.h1,{id:`dxtmishacms-api`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`@dxtmisha/cms-api`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` — это независимая от серверного фреймворка ядровая библиотека для DXT CMS, включающая работу с базой данных, аутентификацию, ролевую модель доступа (RBAC), провайдеры файлов и хранилищ, а также стандартизированные обработчики API.`]}),`
`,c.jsx(t.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/cms-api
`})}),`
`,c.jsx(t.h2,{id:`зачем-нужна-эта-библиотека`,children:`Зачем нужна эта библиотека?`}),`
`,c.jsxs(t.p,{children:[`Серверная часть CMS требует единообразной работы с БД, безопасного управления сессиями, проверки прав доступа, загрузки файлов и предсказуемой обработки ошибок API. `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` инкапсулирует всю серверную бизнес-логику независимо от HTTP-фреймворка (Nitro/H3, Express, Fastify, Hono и др.), оставляя маршруты тонкими и строго типизированными.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Слой базы данных и запросов (PostgreSQL + Drizzle ORM)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),`, `,c.jsx(t.code,{children:`CmsDbQuery`}),`, `,c.jsx(t.code,{children:`CmsDbRelation`}),` и `,c.jsx(t.code,{children:`useCmsDb`}),` для управления подключениями к БД, типизированных выборок, связей, пагинации, поиска, сортировки и фильтрации по системному статусу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initCmsApi`}),` и функции `,c.jsx(t.code,{children:`seedCms*`}),` для инициализации и наполнения базы источниками создания, правами, ролями и учётной записью администратора по умолчанию.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Аутентификация и сессии`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth`}),`, `,c.jsx(t.code,{children:`CmsAuthSession`}),`, `,c.jsx(t.code,{children:`CmsAuthCredentials`}),`, `,c.jsx(t.code,{children:`CmsAuthCookie`}),`, `,c.jsx(t.code,{children:`CmsAuthToken`}),` и `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` для проверки паролей, защиты от перебора (rate limiting), непрозрачных 256-битных токенов сессии (в БД хранятся как SHA-256 хэши), скользящего продления и работы с `,c.jsx(t.code,{children:`HttpOnly`}),` cookie через `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Готовые API-функции: `,c.jsx(t.code,{children:`apiCmsAuthLogin`}),`, `,c.jsx(t.code,{children:`apiCmsAuthLogout`}),`, `,c.jsx(t.code,{children:`apiCmsAuthLogoutAll`}),`, `,c.jsx(t.code,{children:`apiCmsAuthMe`}),`, `,c.jsx(t.code,{children:`apiCmsAuthSessionList`}),` и `,c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пользователи, роли, права и источники (RBAC)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Классы сущностей и менеджеров (`,c.jsx(t.code,{children:`CmsUserItem`}),` / `,c.jsx(t.code,{children:`CmsUserManager`}),`, `,c.jsx(t.code,{children:`CmsRoleItem`}),` / `,c.jsx(t.code,{children:`CmsRoleManager`}),`, `,c.jsx(t.code,{children:`CmsPermissionItem`}),` / `,c.jsx(t.code,{children:`CmsPermissionManager`}),`, `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOriginManager`}),`, `,c.jsx(t.code,{children:`CmsSessionItem`}),` / `,c.jsx(t.code,{children:`CmsSessionManager`}),`).`]}),`
`,c.jsxs(t.li,{children:[`CRUD-функции API для ролей, прав доступа и источников создания (`,c.jsx(t.code,{children:`apiCmsRole*`}),`, `,c.jsx(t.code,{children:`apiCmsPermission*`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOrigin*`}),`) на базе `,c.jsx(t.code,{children:`executeCmsApi*`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Файловые провайдеры и хранилища`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Единая файловая абстракция (`,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsFileAbstract`}),`) с адаптерами `,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` и `,c.jsx(t.code,{children:`CmsFileGoogle`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Абстракция key-value хранилища (`,c.jsx(t.code,{children:`CmsStorage`}),`, `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`) с реализациями `,c.jsx(t.code,{children:`CmsStorageLocal`}),` и `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Безопасность и единый формат ответов API`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsPassword`}),` и `,c.jsx(t.code,{children:`CmsVerification`}),` для хэширования паролей и кодов подтверждения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApi`}),`, `,c.jsx(t.code,{children:`toApiErrorResponse`}),` и `,c.jsx(t.code,{children:`registerCmsErrorCauses`}),` для стандартизированного формата `,c.jsx(t.code,{children:`{ status: 'success', data }`}),` и `,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};