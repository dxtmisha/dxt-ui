import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthCredentials - Проверка учётных данных и защита от перебора`}),`
`,c.jsx(t.h1,{id:`класс-cmsauthcredentials`,children:`Класс CmsAuthCredentials`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` — это `,c.jsx(t.strong,{children:`проверщик учётных данных и защитник от перебора`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он аутентифицирует пользователей CMS по email или логину и паролю, применяет блокировку по идентификатору и IP-адресу через `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`, выравнивает время ответа для несуществующих или беспарольных аккаунтов с помощью фиктивной проверки PBKDF2 и проверяет активность учётной записи (`,c.jsx(t.code,{children:`CmsUserStatus.active`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск по email и логину`}),` — автоматически распознаёт email (`,c.jsx(t.code,{children:`identifier.includes('@')`}),`) и делегирует загрузку пользователя в `,c.jsx(t.code,{children:`CmsUserItem.loadByEmail()`}),` или `,c.jsx(t.code,{children:`CmsUserItem.loadByUsername()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Двухключевая защита от перебора`}),` — проверяет и обновляет счётчики `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` как по нормализованному идентификатору (`,c.jsx(t.code,{children:`login:id:*`}),`), так и по IP-адресу клиента (`,c.jsx(t.code,{children:`login:ip:*`}),`), сбрасывая лимиты при успешном входе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выравнивание времени ответа`}),` — выполняет фиктивную проверку `,c.jsx(t.code,{children:`CmsPassword.verify()`}),`, если пользователь не найден или не имеет `,c.jsx(t.code,{children:`passwordHash`}),` (например, приглашённый или SSO-пользователь), безопасно подавляя ошибки формата сторонних провайдеров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка статуса и маршрутизация ошибок`}),` — выбрасывает `,c.jsx(t.code,{children:`cms-auth:rateLimited`}),`, `,c.jsx(t.code,{children:`cms-auth:invalidCredentials`}),` или `,c.jsx(t.code,{children:`cms-auth:accountInactive`}),` через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` без утечки паролей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthCredentials(
  rateLimiter?: CmsAuthRateLimiter,
  enableRateLimit?: boolean,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rateLimiter: CmsAuthRateLimiter = new CmsAuthRateLimiter()`}),` — экземпляр ограничителя попыток для отслеживания и блокировки неудачных входов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enableRateLimit: boolean = true`}),` — включено ли ограничение частоты попыток входа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS, передаваемый в `,c.jsx(t.code,{children:`CmsUserItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инспекция-конфигурации`,children:`Инспекция конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRateLimitEnabled(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если защита от перебора включена, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRateLimiter(): CmsAuthRateLimiter`}),` — возвращает настроенный экземпляр `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка-учётных-данных`,children:`Проверка учётных данных`}),`
`,c.jsx(t.h4,{id:`verify`,children:c.jsx(t.code,{children:`verify`})}),`
`,c.jsxs(t.p,{children:[`Проверяет учётные данные входа (`,c.jsx(t.code,{children:`identifier`}),` и `,c.jsx(t.code,{children:`password`}),`), проверяет лимиты попыток до обращения к БД, валидирует пароль (сохраняя значимые пробелы) и активность аккаунта и возвращает проверенный `,c.jsx(t.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — входные данные с полями `,c.jsx(t.code,{children:`identifier`}),`, `,c.jsx(t.code,{children:`password`}),` и опциональным `,c.jsx(t.code,{children:`ipAddress`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsUserItem>`}),` — проверенная активная сущность пользователя.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCredentials, CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const credentials = new CmsAuthCredentials(
  new CmsAuthRateLimiter(5, 15 * 60 * 1000, 15 * 60 * 1000),
  true
)

const userItem = await credentials.verify({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10'
})
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsauthloginoptions`,children:c.jsx(t.code,{children:`CmsAuthLoginOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`identifier: string`}),` — email или логин пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — пароль в открытом виде (пробелы не обрезаются).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ipAddress?: string | null`}),` — необязательный IP-адрес клиента для ограничения по ключу `,c.jsx(t.code,{children:`login:ip:*`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userAgent?: string | null`}),` — необязательный User-Agent клиента (используется при создании сессии).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные метаданные создаваемой сессии.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};