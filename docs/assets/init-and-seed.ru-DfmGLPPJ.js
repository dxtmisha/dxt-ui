import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/1. Инициализация и сидинг`}),`
`,c.jsx(t.h1,{id:`инициализация-и-сидинг`,children:`Инициализация и сидинг`}),`
`,c.jsxs(t.p,{children:[`Перед обработкой запросов `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` регистрирует причины ошибок, настраивает подключение к базе данных, хэширование паролей и создаёт базовые системные записи (источники создания, права, роли и учётную запись администратора).`]}),`
`,c.jsxs(t.h2,{id:`быстрый-старт-с-initcmsapi`,children:[`Быстрый старт с `,c.jsx(t.code,{children:`initCmsApi`})]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`initCmsApi`}),` — основная точка входа для инициализации серверной части CMS при запуске приложения:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { initCmsApi } from '@dxtmisha/cms-api'

const seeded = await initCmsApi({
  connectionString: process.env.DATABASE_URL
})
`})}),`
`,c.jsxs(t.h3,{id:`что-выполняет-initcmsapi`,children:[`Что выполняет `,c.jsx(t.code,{children:`initCmsApi`})]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Регистрирует коды ошибок CMS через `,c.jsx(t.code,{children:`registerCmsErrorCauses()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Инициализирует подключение к PostgreSQL через `,c.jsx(t.code,{children:`CmsDbInstance`}),` (при передаче `,c.jsx(t.code,{children:`connectionString`}),` или параметров подключения).`]}),`
`,c.jsxs(t.li,{children:[`Применяет настройки `,c.jsx(t.code,{children:`CmsAuth`}),`, если передан `,c.jsx(t.code,{children:`authConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Идемпотентно заполняет базу данных через `,c.jsx(t.code,{children:`seedCmsDatabase()`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsCreatedOrigins()`}),` — источники создания по умолчанию`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsPermissions()`}),` — базовые права доступа`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsRoles()`}),` — базовые роли и связи роль–право`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsAdminUser()`}),` — начальный администратор с назначенными ролями`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`утилиты-сидинга`,children:`Утилиты сидинга`}),`
`,c.jsx(t.p,{children:`Для собственных скриптов миграции и настройки доступны отдельные функции:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsByCode`}),` — создание или обновление записей по уникальному `,c.jsx(t.code,{children:`code`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seedCmsRelationByCode`}),` — связывание сущностей в промежуточных таблицах по `,c.jsx(t.code,{children:`code`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`настройка-хэширования-паролей`,children:`Настройка хэширования паролей`}),`
`,c.jsxs(t.p,{children:[`Через `,c.jsx(t.code,{children:`CmsPassword.init(hashFn, verifyFn)`}),` подключается алгоритм хэширования (например, `,c.jsx(t.code,{children:`argon2`}),`, `,c.jsx(t.code,{children:`bcrypt`}),` или `,c.jsx(t.code,{children:`scrypt`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  async (password) => await hashPassword(password),
  async (password, hash) => await verifyPassword(password, hash)
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};