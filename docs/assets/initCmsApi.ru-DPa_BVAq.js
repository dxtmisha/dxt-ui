import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/initCmsApi - Инициализация ядра CMS`}),`
`,c.jsx(t.h1,{id:`initcmsapi`,children:c.jsx(t.code,{children:`initCmsApi`})}),`
`,c.jsxs(t.p,{children:[`Выполняет стартовую инициализацию инфраструктуры CMS в строгом порядке: регистрирует описания ошибок через `,c.jsx(t.code,{children:`registerCmsErrorCauses`}),`, применяет пользовательские настройки провайдера паролей (`,c.jsx(t.code,{children:`CmsPassword.init`}),`) и строку подключения к БД (`,c.jsx(t.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), получает экземпляр БД и идемпотентно заполняет базовые таблицы через `,c.jsx(t.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Вызывает `,c.jsx(t.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),`, чтобы коды и тексты ошибок CMS были доступны ещё до обращения к БД.`]}),`
`,c.jsxs(t.li,{children:[`Регистрирует встроенные словари `,c.jsx(t.code,{children:`cms-api`}),` (`,c.jsx(t.code,{children:`translateList`}),` + английский словарь) и необязательные `,c.jsx(t.code,{children:`options.translateFiles`}),` / `,c.jsx(t.code,{children:`options.translateLocations`}),` через `,c.jsx(t.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Применяет необязательные провайдеры и настройки (`,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`sms`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`passwordReset`}),`, `,c.jsx(t.code,{children:`connectionString`}),`).`]}),`
`,c.jsxs(t.li,{children:[`При `,c.jsx(t.code,{children:`options.seed === false`}),` пропускает обращение к БД и сидинг, возвращая пустой `,c.jsx(t.code,{children:`CmsSeedResult`}),`. Иначе получает `,c.jsx(t.code,{children:`options.database`}),` или `,c.jsx(t.code,{children:`useCmsDb().getCmsDb()`}),` и запускает `,c.jsx(t.code,{children:`await seedCmsDatabase(database, seedOptions)`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsApiInitOptions`}),` — необязательные параметры инициализации:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — строка подключения PostgreSQL для `,c.jsx(t.code,{children:`useCmsDb().setCmsDbConnectionString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database?: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().getCmsDb()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — целевой экземпляр `,c.jsx(t.code,{children:`ErrorCenter`}),` для регистрации описаний ошибок CMS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes?: ErrorCenterCauseList`}),` — пользовательский список описаний ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: CmsPasswordInitOptions`}),` — необязательные пользовательские настройки провайдера паролей:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: CmsPasswordHashListener`}),` — пользовательская функция хэширования пароля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`verify?: CmsPasswordVerifyListener`}),` — пользовательская функция проверки пароля.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateFiles?: TranslateDataFile`}),` — дополнительные ленивые загрузчики словарей переводов после стандартных словарей `,c.jsx(t.code,{children:`cms-api`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — дополнительные синхронные словари переводов по локалям.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seed?: boolean | CmsSeedOptions`}),` — управление сидингом БД: `,c.jsx(t.code,{children:`true`}),` (по умолчанию) сидит дефолты, `,c.jsx(t.code,{children:`false`}),` отключает сидинг без обращения к БД, либо `,c.jsx(t.code,{children:`CmsSeedOptions`}),` (`,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`adminUser`}),`) для дополнения/переопределения дефолтов.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsSeedResult>`}),` — объект с результатами сидирования: `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),` и `,c.jsx(t.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCmsApi } from '@dxtmisha/cms-api'

// Инициализация со строкой подключения и пользовательским Argon2 провайдером паролей
const result = await initCmsApi({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};