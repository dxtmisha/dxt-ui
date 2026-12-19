import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuth - Оркестратор сессионной аутентификации`}),`
`,c.jsx(n.h1,{id:`класс-cmsauth`,children:`Класс CmsAuth`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsAuth`}),` — это `,c.jsx(n.strong,{children:`независимый от фреймворка серверный оркестратор аутентификации`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он наследуется от `,c.jsx(n.code,{children:`CmsAuthSession`}),` и объединяет `,c.jsx(n.code,{children:`CmsAuthCookie`}),` и `,c.jsx(n.code,{children:`CmsAuthCredentials`}),`, обеспечивая полный цикл аутентификации Admin UI: проверку учётных данных с защитой от перебора, непрозрачные 256-битные токены сессий (в PostgreSQL хранится только SHA-256 хэш), транспорт `,c.jsx(n.code,{children:`HttpOnly`}),` cookie через `,c.jsx(n.code,{children:`CookieStorage`}),`, скользящее продление, список активных устройств и отзыв сессий с защитой от IDOR.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Наследование от `,c.jsx(n.code,{children:`CmsAuthSession`})]}),` — напрямую наследует `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`resolve()`}),`, `,c.jsx(n.code,{children:`authenticate()`}),`, `,c.jsx(n.code,{children:`logout()`}),`, `,c.jsx(n.code,{children:`logoutAll()`}),`, `,c.jsx(n.code,{children:`revokeSession()`}),`, `,c.jsx(n.code,{children:`getActiveSessions()`}),` и `,c.jsx(n.code,{children:`getCookie()`}),` без лишних обёрток.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальная и локальная конфигурация`}),` — поддерживает глобальные настройки через `,c.jsx(n.code,{children:`CmsAuth.init(config)`}),` с недеструктивным слиянием переопределений экземпляра (`,c.jsx(n.code,{children:`undefined`}),` и ключи prototype pollution безопасно фильтруются).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от перебора и timing-атак`}),` — делегирует проверку входа в `,c.jsx(n.code,{children:`CmsAuthCredentials`}),` (`,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` + выравнивание времени ответа через `,c.jsx(n.code,{children:`DUMMY_PASSWORD_HASH`}),` + проверка активности аккаунта).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфность для SSR и любых серверных фреймворков`}),` — прозрачно читает и записывает `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies через `,c.jsx(n.code,{children:`CookieStorage.init(...)`}),` в Nitro/H3, Express, Fastify, Hono и Edge-окружениях.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuth(
  config?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: CmsAuthConfig = {}`}),` — необязательные локальные переопределения конфигурации, недеструктивно объединяемые с глобальными настройками из `,c.jsx(n.code,{children:`CmsAuth.init()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`глобальная-конфигурация-static`,children:`Глобальная конфигурация (Static)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.init(config?: CmsAuthConfig): typeof CmsAuth`}),` — задаёт глобальные настройки по умолчанию для всех экземпляров `,c.jsx(n.code,{children:`CmsAuth`}),` и функций `,c.jsx(n.code,{children:`apiCmsAuth*`}),`, инициализируя общий `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.getDefaultConfig(): CmsAuthConfig`}),` — возвращает клонированную копию глобальной конфигурации по умолчанию (включая `,c.jsx(n.code,{children:`cookieOptions`}),` и `,c.jsx(n.code,{children:`rateLimitOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth.reset(): void`}),` — сбрасывает глобальные настройки и очищает общий ограничитель попыток, маршрутизируя возможные ошибки хранилища в `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`аутентификация`,children:`Аутентификация`}),`
`,c.jsx(n.h4,{id:`login`,children:c.jsx(n.code,{children:`login`})}),`
`,c.jsxs(n.p,{children:[`Проверяет учётные данные пользователя через `,c.jsx(n.code,{children:`CmsAuthCredentials.verify()`}),`, применяет лимиты попыток и проверку статуса аккаунта, создаёт хэшированную сессию в БД через унаследованный `,c.jsx(n.code,{children:`create()`}),`, обновляет `,c.jsx(n.code,{children:`lastLoginAt`}),` и записывает `,c.jsx(n.code,{children:`HttpOnly`}),` cookie сессии.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — учётные данные (`,c.jsx(n.code,{children:`identifier`}),`, `,c.jsx(n.code,{children:`password`}),`) и необязательные метаданные клиента (`,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),`, `,c.jsx(n.code,{children:`metadata`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthLoginResult>`}),` — аутентифицированный `,c.jsx(n.code,{children:`user`}),`, созданная `,c.jsx(n.code,{children:`session`}),` и безопасные публичные JSON-данные `,c.jsx(n.code,{children:`data`}),` (без `,c.jsx(n.code,{children:`passwordHash`}),` и `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuth } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h3,{id:`инспекция-и-очистка-cookie`,children:`Инспекция и очистка cookie`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCookieName(): string`}),` — возвращает настроенное имя cookie сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCredentials(): CmsAuthCredentials`}),` — возвращает используемый экземпляр `,c.jsx(n.code,{children:`CmsAuthCredentials`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clearSessionCookie(): void`}),` — очищает cookie сессии через `,c.jsx(n.code,{children:`CmsAuthCookie.clear()`}),`.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`унаследованное-api-cmsauthsession`,children:[`Унаследованное API (`,c.jsx(n.code,{children:`CmsAuthSession`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`create(userItem: CmsUserItem, options?: CmsAuthSessionCreateOptions, now?: Date): Promise<CmsAuthLoginResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`resolve(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult | undefined>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`authenticate(options?: CmsAuthResolveOptions): Promise<CmsAuthAuthenticateResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`getCookie(): CmsAuthCookie`})}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsauthconfig`,children:c.jsx(n.code,{children:`CmsAuthConfig`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieName?: string`}),` — имя cookie сессии (по умолчанию `,c.jsx(n.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'>`}),` — базовые атрибуты `,c.jsx(n.code,{children:`CookieStorage`}),` (по умолчанию `,c.jsx(n.code,{children:`httpOnly: true, secure: true, sameSite: 'lax', path: '/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionTtlMs?: number`}),` — время жизни сессии в миллисекундах (по умолчанию 7 дней).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slidingExpiration?: boolean`}),` — включает скользящее продление срока жизни при активности (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slidingRefreshThresholdMs?: number`}),` — минимальный интервал в мс перед продлением в БД (поддерживает `,c.jsx(n.code,{children:`0`}),`, по умолчанию 24 часа).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enableRateLimit?: boolean`}),` — включает ограничение частоты попыток входа (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rateLimitOptions?: CmsAuthRateLimitOptions`}),` — пользовательские пороги ограничения (`,c.jsx(n.code,{children:`maxAttempts`}),`, `,c.jsx(n.code,{children:`windowMs`}),`, `,c.jsx(n.code,{children:`lockoutMs`}),`, `,c.jsx(n.code,{children:`storageGroup`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};