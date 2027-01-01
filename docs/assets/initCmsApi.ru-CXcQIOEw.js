import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/initCmsApi - Инициализация ядра CMS`}),`
`,c.jsx(n.h1,{id:`initcmsapi`,children:c.jsx(n.code,{children:`initCmsApi`})}),`
`,c.jsxs(n.p,{children:[`Выполняет стартовую инициализацию инфраструктуры CMS в строгом порядке: регистрирует описания ошибок через `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`, применяет пользовательские настройки провайдера паролей (`,c.jsx(n.code,{children:`CmsPassword.init`}),`) и строку подключения к БД (`,c.jsx(n.code,{children:`useCmsDb().setCmsDbConnectionString`}),`), получает экземпляр БД и идемпотентно заполняет базовые таблицы через `,c.jsx(n.code,{children:`seedCmsDatabase`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Вызывает `,c.jsx(n.code,{children:`registerCmsErrorCauses(options.errorCenter, options.causes)`}),`, чтобы коды и тексты ошибок CMS были доступны ещё до обращения к БД.`]}),`
`,c.jsxs(n.li,{children:[`Регистрирует встроенные словари `,c.jsx(n.code,{children:`cms-api`}),` (`,c.jsx(n.code,{children:`translateList`}),` + английский словарь) и необязательные `,c.jsx(n.code,{children:`options.translateFiles`}),` / `,c.jsx(n.code,{children:`options.translateLocations`}),` через `,c.jsx(n.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Применяет необязательные провайдеры и настройки (`,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`sms`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`passwordReset`}),`, `,c.jsx(n.code,{children:`connectionString`}),`).`]}),`
`,c.jsxs(n.li,{children:[`При `,c.jsx(n.code,{children:`options.seed === false`}),` пропускает обращение к БД и сидинг, возвращая пустой `,c.jsx(n.code,{children:`CmsSeedResult`}),`. Иначе получает `,c.jsx(n.code,{children:`options.database`}),` или `,c.jsx(n.code,{children:`useCmsDb().getCmsDb()`}),` и запускает `,c.jsx(n.code,{children:`await seedCmsDatabase(database, seedOptions)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsApiInitOptions`}),` — необязательные параметры инициализации:`,`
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
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateFiles?: TranslateDataFile`}),` — дополнительные ленивые загрузчики словарей переводов после стандартных словарей `,c.jsx(n.code,{children:`cms-api`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — дополнительные синхронные словари переводов по локалям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seed?: boolean | CmsSeedOptions`}),` — управление сидингом БД: `,c.jsx(n.code,{children:`true`}),` (по умолчанию) сидит дефолты, `,c.jsx(n.code,{children:`false`}),` отключает сидинг без обращения к БД, либо `,c.jsx(n.code,{children:`CmsSeedOptions`}),` (`,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`adminUser`}),`) для дополнения/переопределения дефолтов.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsSeedResult>`}),` — объект с результатами сидирования: `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),` и `,c.jsx(n.code,{children:`adminUser`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { initCmsApi } from '@dxtmisha/cms-api'

// Инициализация со строкой подключения и пользовательским Argon2 провайдером паролей
const result = await initCmsApi({
  connectionString: process.env.DATABASE_URL,
  password: {
    hash: password => argon2.hash(password),
    verify: (password, hash) => argon2.verify(hash, password)
  }
})
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};