import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthCookie - Транспорт cookie сессии`}),`
`,c.jsx(t.h1,{id:`класс-cmsauthcookie`,children:`Класс CmsAuthCookie`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsAuthCookie`}),` — это `,c.jsx(t.strong,{children:`независимый от фреймворка транспорт HTTP-cookie сессии`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` поверх `,c.jsx(t.code,{children:`CookieStorage`}),` из `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. Он инкапсулирует чтение, запись и удаление непрозрачных токенов сессии CMS, применяя безопасные атрибуты по умолчанию (`,c.jsx(t.code,{children:`httpOnly: true`}),`, `,c.jsx(t.code,{children:`secure: true`}),`, `,c.jsx(t.code,{children:`sameSite: 'lax'`}),`, `,c.jsx(t.code,{children:`path: '/'`}),`) и защищая настройки от перезаписи `,c.jsx(t.code,{children:`undefined`}),` и prototype pollution.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасные атрибуты по умолчанию`}),` — автоматически выставляет `,c.jsx(t.code,{children:`httpOnly: true`}),`, `,c.jsx(t.code,{children:`secure: true`}),`, `,c.jsx(t.code,{children:`sameSite: 'lax'`}),` и `,c.jsx(t.code,{children:`path: '/'`}),`, если они не переопределены явно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Недеструктивное слияние и изоляция`}),` — удаляет `,c.jsx(t.code,{children:`undefined`}),`-свойства, поле `,c.jsx(t.code,{children:`age`}),` и ключи prototype pollution (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) в конструкторе и возвращает новый объект `,c.jsx(t.code,{children:`CookieOptions`}),` при каждом вызове `,c.jsx(t.code,{children:`getOptions()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Явный токен и очистка пробелов`}),` — `,c.jsx(t.code,{children:`getToken()`}),` отдаёт приоритет непустому явному токену и при его отсутствии обращается к `,c.jsx(t.code,{children:`CookieStorage.get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовность к SSR и любым серверным фреймворкам`}),` — делегирует сериализацию и разбор cookie в `,c.jsx(t.code,{children:`CookieStorage`}),`, одинаково работая в Nitro/H3, Express, Fastify, Hono и браузерном окружении.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthCookie(
  cookieName?: string | null,
  cookieOptions?: Omit<CookieOptions, 'age'> | null
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieName?: string | null`}),` — необязательное имя cookie сессии (обрезается от пробелов; по умолчанию `,c.jsx(t.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME`}),` = `,c.jsx(t.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'> | null`}),` — необязательные базовые атрибуты `,c.jsx(t.code,{children:`CookieStorage`}),`, объединяемые поверх безопасных значений по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`константы`,children:`Константы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME = 'cms_session'`}),` — имя HTTP-cookie сессии по умолчанию, применяемое при отсутствии, `,c.jsx(t.code,{children:`null`}),` или пустом `,c.jsx(t.code,{children:`cookieName`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конфигурация-и-инспекция`,children:`Конфигурация и инспекция`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — возвращает настроенное имя cookie сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(ageSeconds?: number): CookieOptions`}),` — возвращает новый нормализованный объект `,c.jsx(t.code,{children:`CookieOptions`}),` с безопасными значениями по умолчанию, базовыми параметрами и опциональным конечным `,c.jsx(t.code,{children:`age`}),` (`,c.jsx(t.code,{children:`Max-Age`}),` в секундах).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`транспорт-токена`,children:`Транспорт токена`}),`
`,c.jsx(t.h4,{id:`gettoken`,children:c.jsx(t.code,{children:`getToken`})}),`
`,c.jsxs(t.p,{children:[`Читает и очищает от пробелов непрозрачный токен сессии из явного параметра или из `,c.jsx(t.code,{children:`CookieStorage.get()`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если оба источника не содержат непустой строки.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`explicitToken?: unknown`}),` — необязательный явный токен (например, из параметров запроса или заголовка).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — очищенный непустой токен или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('cms_session')
const token = cookie.getToken()
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Вычисляет безопасное неотрицательное значение `,c.jsx(t.code,{children:`Max-Age`}),` в секундах по `,c.jsx(t.code,{children:`expiresAt`}),` относительно `,c.jsx(t.code,{children:`now`}),` (ограничивая прошедшие и некорректные даты значением `,c.jsx(t.code,{children:`0`}),`) и записывает cookie сессии через `,c.jsx(t.code,{children:`CookieStorage.set()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rawToken: string`}),` — исходный непрозрачный токен сессии для записи в cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expiresAt: Date`}),` — дата истечения срока действия сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — текущая опорная дата.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('dxt_cms_sid', { sameSite: 'strict' })
const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

cookie.set('raw-opaque-token', expiresAt)
`})}),`
`,c.jsx(t.h4,{id:`clear`,children:c.jsx(t.code,{children:`clear`})}),`
`,c.jsxs(t.p,{children:[`Очищает настроенную cookie сессии через `,c.jsx(t.code,{children:`CookieStorage.remove()`}),`, сохраняя атрибуты `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`domain`}),`, `,c.jsx(t.code,{children:`sameSite`}),`, `,c.jsx(t.code,{children:`secure`}),` и `,c.jsx(t.code,{children:`httpOnly`}),` вместе с `,c.jsx(t.code,{children:`Max-Age=-1`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie()
cookie.clear()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};