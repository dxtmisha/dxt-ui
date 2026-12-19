import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/1. Инициализация и сидинг`}),`
`,c.jsx(n.h1,{id:`инициализация-и-сидинг`,children:`Инициализация и сидинг`}),`
`,c.jsxs(n.p,{children:[`Перед обработкой запросов `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` регистрирует причины ошибок, настраивает подключение к базе данных, хэширование паролей и создаёт базовые системные записи (источники создания, права, роли и учётную запись администратора).`]}),`
`,c.jsxs(n.h2,{id:`быстрый-старт-с-initcms`,children:[`Быстрый старт с `,c.jsx(n.code,{children:`initCms`})]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`initCms`}),` — основная точка входа для инициализации серверной части CMS при запуске приложения:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { initCms } from '@dxtmisha/cms-api'

const seeded = await initCms({
  connectionString: process.env.DATABASE_URL
})
`})}),`
`,c.jsxs(n.h3,{id:`что-выполняет-initcms`,children:[`Что выполняет `,c.jsx(n.code,{children:`initCms`})]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Регистрирует коды ошибок CMS через `,c.jsx(n.code,{children:`registerCmsErrorCauses()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Инициализирует подключение к PostgreSQL через `,c.jsx(n.code,{children:`CmsDbInstance`}),` (при передаче `,c.jsx(n.code,{children:`connectionString`}),` или параметров подключения).`]}),`
`,c.jsxs(n.li,{children:[`Применяет настройки `,c.jsx(n.code,{children:`CmsAuth`}),`, если передан `,c.jsx(n.code,{children:`authConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Идемпотентно заполняет базу данных через `,c.jsx(n.code,{children:`seedCmsDatabase()`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsCreatedOrigins()`}),` — источники создания по умолчанию`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsPermissions()`}),` — базовые права доступа`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsRoles()`}),` — базовые роли и связи роль–право`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsAdminUser()`}),` — начальный администратор с назначенными ролями`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`утилиты-сидинга`,children:`Утилиты сидинга`}),`
`,c.jsx(n.p,{children:`Для собственных скриптов миграции и настройки доступны отдельные функции:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsByCode`}),` — создание или обновление записей по уникальному `,c.jsx(n.code,{children:`code`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seedCmsRelationByCode`}),` — связывание сущностей в промежуточных таблицах по `,c.jsx(n.code,{children:`code`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`настройка-хэширования-паролей`,children:`Настройка хэширования паролей`}),`
`,c.jsxs(n.p,{children:[`Через `,c.jsx(n.code,{children:`CmsPassword.init(hashFn, verifyFn)`}),` подключается алгоритм хэширования (например, `,c.jsx(n.code,{children:`argon2`}),`, `,c.jsx(n.code,{children:`bcrypt`}),` или `,c.jsx(n.code,{children:`scrypt`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  async (password) => await hashPassword(password),
  async (password, hash) => await verifyPassword(password, hash)
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};