import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuth - Оркестратор сессионной аутентификации`}),`
`,c.jsx(t.h1,{id:`класс-cmsauth`,children:`Класс CmsAuth`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsAuth`}),` — это `,c.jsx(t.strong,{children:`независимый от фреймворка серверный оркестратор аутентификации`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследуется от `,c.jsx(t.code,{children:`CmsAuthSession`}),` и объединяет `,c.jsx(t.code,{children:`CmsAuthCookie`}),` и `,c.jsx(t.code,{children:`CmsAuthCredentials`}),`, обеспечивая полный цикл аутентификации Admin UI: проверку учётных данных с защитой от перебора, непрозрачные 256-битные токены сессий (в PostgreSQL хранится только SHA-256 хэш), транспорт `,c.jsx(t.code,{children:`HttpOnly`}),` cookie через `,c.jsx(t.code,{children:`CookieStorage`}),`, скользящее продление, список активных устройств и отзыв сессий с защитой от IDOR.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Наследование от `,c.jsx(t.code,{children:`CmsAuthSession`})]}),` — напрямую наследует `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`resolve()`}),`, `,c.jsx(t.code,{children:`authenticate()`}),`, `,c.jsx(t.code,{children:`logout()`}),`, `,c.jsx(t.code,{children:`logoutAll()`}),`, `,c.jsx(t.code,{children:`revokeSession()`}),`, `,c.jsx(t.code,{children:`getActiveSessions()`}),` и `,c.jsx(t.code,{children:`getCookie()`}),` без лишних обёрток.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальная и локальная конфигурация`}),` — поддерживает глобальные настройки через `,c.jsx(t.code,{children:`CmsAuth.init(config)`}),` с недеструктивным слиянием переопределений экземпляра (`,c.jsx(t.code,{children:`undefined`}),` и ключи prototype pollution безопасно фильтруются).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от перебора и timing-атак`}),` — делегирует проверку входа в `,c.jsx(t.code,{children:`CmsAuthCredentials`}),` (`,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` + выравнивание времени ответа через `,c.jsx(t.code,{children:`DUMMY_PASSWORD_HASH`}),` + проверка активности аккаунта).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфность для SSR и любых серверных фреймворков`}),` — прозрачно читает и записывает `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies через `,c.jsx(t.code,{children:`CookieStorage.init(...)`}),` в Nitro/H3, Express, Fastify, Hono и Edge-окружениях.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuth(
  config?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: CmsAuthConfig = {}`}),` — необязательные локальные переопределения конфигурации, недеструктивно объединяемые с глобальными настройками из `,c.jsx(t.code,{children:`CmsAuth.init()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`глобальная-конфигурация-static`,children:`Глобальная конфигурация (Static)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.init(config?: CmsAuthConfig): typeof CmsAuth`}),` — задаёт глобальные настройки по умолчанию для всех экземпляров `,c.jsx(t.code,{children:`CmsAuth`}),` и функций `,c.jsx(t.code,{children:`apiCmsAuth*`}),`, инициализируя общий `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.getDefaultConfig(): CmsAuthConfig`}),` — возвращает клонированную копию глобальной конфигурации по умолчанию (включая `,c.jsx(t.code,{children:`cookieOptions`}),` и `,c.jsx(t.code,{children:`rateLimitOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth.reset(): void`}),` — сбрасывает глобальные настройки и очищает общий ограничитель попыток, маршрутизируя возможные ошибки хранилища в `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`аутентификация`,children:`Аутентификация`}),`
`,c.jsx(t.h4,{id:`login`,children:c.jsx(t.code,{children:`login`})}),`
`,c.jsxs(t.p,{children:[`Проверяет учётные данные пользователя через `,c.jsx(t.code,{children:`CmsAuthCredentials.verify()`}),`, применяет лимиты попыток и проверку статуса аккаунта, создаёт хэшированную сессию в БД через унаследованный `,c.jsx(t.code,{children:`create()`}),`, обновляет `,c.jsx(t.code,{children:`lastLoginAt`}),` и записывает `,c.jsx(t.code,{children:`HttpOnly`}),` cookie сессии.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — учётные данные (`,c.jsx(t.code,{children:`identifier`}),`, `,c.jsx(t.code,{children:`password`}),`) и необязательные метаданные клиента (`,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),`, `,c.jsx(t.code,{children:`metadata`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthLoginResult>`}),` — аутентифицированный `,c.jsx(t.code,{children:`user`}),`, созданная `,c.jsx(t.code,{children:`session`}),` и безопасные публичные JSON-данные `,c.jsx(t.code,{children:`data`}),` (без `,c.jsx(t.code,{children:`passwordHash`}),` и `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuth } from '@dxtmisha/cms-api'

CmsAuth.init({
  cookieName: 'dxt_cms_sid',
  sessionTtlMs: 7 * 24 * 60 * 60 * 1000
})

const auth = new CmsAuth()
const result = await auth.login({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(t.h3,{id:`инспекция-и-очистка-cookie`,children:`Инспекция и очистка cookie`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCookieName(): string`}),` — возвращает настроенное имя cookie сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCredentials(): CmsAuthCredentials`}),` — возвращает используемый экземпляр `,c.jsx(t.code,{children:`CmsAuthCredentials`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clearSessionCookie(): void`}),` — очищает cookie сессии через `,c.jsx(t.code,{children:`CmsAuthCookie.clear()`}),`.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`унаследованное-api-cmsauthsession`,children:[`Унаследованное API (`,c.jsx(t.code,{children:`CmsAuthSession`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`create(userItem: CmsUserItem, options?: CmsAuthSessionCreateOptions, now?: Date): Promise<CmsAuthLoginResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`resolve(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult | undefined>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`authenticate(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`getCookie(): CmsAuthCookie`})}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsauthconfig`,children:c.jsx(t.code,{children:`CmsAuthConfig`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieName?: string`}),` — имя cookie сессии (по умолчанию `,c.jsx(t.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'>`}),` — базовые атрибуты `,c.jsx(t.code,{children:`CookieStorage`}),` (по умолчанию `,c.jsx(t.code,{children:`httpOnly: true, secure: true, sameSite: 'lax', path: '/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionTtlMs?: number`}),` — время жизни сессии в миллисекундах (по умолчанию 7 дней).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slidingExpiration?: boolean`}),` — включает скользящее продление срока жизни при активности (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slidingRefreshThresholdMs?: number`}),` — минимальный интервал в мс перед продлением в БД (поддерживает `,c.jsx(t.code,{children:`0`}),`, по умолчанию 24 часа).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enableRateLimit?: boolean`}),` — включает ограничение частоты попыток входа (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rateLimitOptions?: CmsAuthRateLimitOptions`}),` — пользовательские пороги ограничения (`,c.jsx(t.code,{children:`maxAttempts`}),`, `,c.jsx(t.code,{children:`windowMs`}),`, `,c.jsx(t.code,{children:`lockoutMs`}),`, `,c.jsx(t.code,{children:`storageGroup`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};