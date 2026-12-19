import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/initCms - Инициализация ядра CMS`}),`
`,c.jsx(n.h1,{id:`initcms`,children:c.jsx(n.code,{children:`initCms`})}),`
`,c.jsxs(n.p,{children:[`Выполняет стартовую инициализацию инфраструктуры CMS в строгом порядке: регистрирует описания ошибок через `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`, применяет пользовательские настройки провайдера паролей (`,c.jsx(n.code,{children:`CmsPassword.init`}),`) и строку подключения к БД (`,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), получает экземпляр БД и идемпотентно заполняет базовые таблицы через `,c.jsx(n.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Вызывает `,c.jsx(n.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),`, чтобы коды и тексты ошибок CMS были доступны ещё до обращения к БД.`]}),`
`,c.jsxs(n.li,{children:[`При передаче `,c.jsx(n.code,{children:`options.password`}),` настраивает пользовательские обработчики хэширования и проверки паролей через `,c.jsx(n.code,{children:`CmsPassword.init(options.password.hash, options.password.verify)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`При передаче `,c.jsx(n.code,{children:`options.connectionString`}),` обновляет строку подключения через `,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString(options.connectionString)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Использует `,c.jsx(n.code,{children:`options.database`}),` или лениво получает подключение через `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),`, после чего запускает `,c.jsx(n.code,{children:`await seedCmsDatabase(database)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — необязательные параметры инициализации:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — строка подключения PostgreSQL для `,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database?: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter?: ErrorCenterInstance`}),` — целевой экземпляр `,c.jsx(n.code,{children:`ErrorCenter`}),` для регистрации описаний ошибок CMS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes?: ErrorCenterCauseList`}),` — пользовательский список описаний ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: CmsPasswordInitOptions`}),` — необязательные пользовательские настройки провайдера паролей:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: CmsPasswordHashListener`}),` — пользовательская функция хэширования пароля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`verify?: CmsPasswordVerifyListener`}),` — пользовательская функция проверки пароля.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — объект с результатами сидирования: `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` и `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCms } from '@dxtmisha/cms-api'

// Инициализация со строкой подключения и пользовательским Argon2 провайдером паролей
const result = await initCms({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};