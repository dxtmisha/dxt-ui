import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthCredentials - Проверка учётных данных и защита от перебора`}),`
`,c.jsx(n.h1,{id:`класс-cmsauthcredentials`,children:`Класс CmsAuthCredentials`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` — это `,c.jsx(n.strong,{children:`проверщик учётных данных и защитник от перебора`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он аутентифицирует пользователей CMS по email или логину и паролю, применяет блокировку по идентификатору и IP-адресу через `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`, выравнивает время ответа для несуществующих или беспарольных аккаунтов с помощью фиктивной проверки PBKDF2 и проверяет активность учётной записи (`,c.jsx(n.code,{children:`CmsUserStatus.active`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск по email и логину`}),` — автоматически распознаёт email (`,c.jsx(n.code,{children:`identifier.includes('@')`}),`) и делегирует загрузку пользователя в `,c.jsx(n.code,{children:`CmsUserItem.loadByEmail()`}),` или `,c.jsx(n.code,{children:`CmsUserItem.loadByUsername()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Двухключевая защита от перебора`}),` — проверяет и обновляет счётчики `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` как по нормализованному идентификатору (`,c.jsx(n.code,{children:`login:id:*`}),`), так и по IP-адресу клиента (`,c.jsx(n.code,{children:`login:ip:*`}),`), сбрасывая лимиты при успешном входе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Выравнивание времени ответа`}),` — выполняет фиктивную проверку `,c.jsx(n.code,{children:`CmsPassword.verify()`}),`, если пользователь не найден или не имеет `,c.jsx(n.code,{children:`passwordHash`}),` (например, приглашённый или SSO-пользователь), безопасно подавляя ошибки формата сторонних провайдеров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка статуса и маршрутизация ошибок`}),` — выбрасывает `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),`, `,c.jsx(n.code,{children:`cms-auth:invalidCredentials`}),` или `,c.jsx(n.code,{children:`cms-auth:accountInactive`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` без утечки паролей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthCredentials(
  rateLimiter?: CmsAuthRateLimiter,
  enableRateLimit?: boolean,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rateLimiter: CmsAuthRateLimiter = new CmsAuthRateLimiter()`}),` — экземпляр ограничителя попыток для отслеживания и блокировки неудачных входов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enableRateLimit: boolean = true`}),` — включено ли ограничение частоты попыток входа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS, передаваемый в `,c.jsx(n.code,{children:`CmsUserItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инспекция-конфигурации`,children:`Инспекция конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRateLimitEnabled(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если защита от перебора включена, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRateLimiter(): CmsAuthRateLimiter`}),` — возвращает настроенный экземпляр `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка-учётных-данных`,children:`Проверка учётных данных`}),`
`,c.jsx(n.h4,{id:`verify`,children:c.jsx(n.code,{children:`verify`})}),`
`,c.jsxs(n.p,{children:[`Проверяет учётные данные входа (`,c.jsx(n.code,{children:`identifier`}),` и `,c.jsx(n.code,{children:`password`}),`), проверяет лимиты попыток до обращения к БД, валидирует пароль (сохраняя значимые пробелы) и активность аккаунта и возвращает проверенный `,c.jsx(n.code,{children:`CmsUserItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — входные данные с полями `,c.jsx(n.code,{children:`identifier`}),`, `,c.jsx(n.code,{children:`password`}),` и опциональным `,c.jsx(n.code,{children:`ipAddress`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsUserItem>`}),` — проверенная активная сущность пользователя.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCredentials, CmsAuthRateLimiter } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsauthloginoptions`,children:c.jsx(n.code,{children:`CmsAuthLoginOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`identifier: string`}),` — email или логин пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — пароль в открытом виде (пробелы не обрезаются).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ipAddress?: string | null`}),` — необязательный IP-адрес клиента для ограничения по ключу `,c.jsx(n.code,{children:`login:ip:*`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userAgent?: string | null`}),` — необязательный User-Agent клиента (используется при создании сессии).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные метаданные создаваемой сессии.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};