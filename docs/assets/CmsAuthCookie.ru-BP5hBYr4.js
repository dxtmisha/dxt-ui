import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthCookie - Транспорт cookie сессии`}),`
`,c.jsx(n.h1,{id:`класс-cmsauthcookie`,children:`Класс CmsAuthCookie`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsAuthCookie`}),` — это `,c.jsx(n.strong,{children:`независимый от фреймворка транспорт HTTP-cookie сессии`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` поверх `,c.jsx(n.code,{children:`CookieStorage`}),` из `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. Он инкапсулирует чтение, запись и удаление непрозрачных токенов сессии CMS, применяя безопасные атрибуты по умолчанию (`,c.jsx(n.code,{children:`httpOnly: true`}),`, `,c.jsx(n.code,{children:`secure: true`}),`, `,c.jsx(n.code,{children:`sameSite: 'lax'`}),`, `,c.jsx(n.code,{children:`path: '/'`}),`) и защищая настройки от перезаписи `,c.jsx(n.code,{children:`undefined`}),` и prototype pollution.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасные атрибуты по умолчанию`}),` — автоматически выставляет `,c.jsx(n.code,{children:`httpOnly: true`}),`, `,c.jsx(n.code,{children:`secure: true`}),`, `,c.jsx(n.code,{children:`sameSite: 'lax'`}),` и `,c.jsx(n.code,{children:`path: '/'`}),`, если они не переопределены явно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Недеструктивное слияние и изоляция`}),` — удаляет `,c.jsx(n.code,{children:`undefined`}),`-свойства, поле `,c.jsx(n.code,{children:`age`}),` и ключи prototype pollution (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) в конструкторе и возвращает новый объект `,c.jsx(n.code,{children:`CookieOptions`}),` при каждом вызове `,c.jsx(n.code,{children:`getOptions()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Явный токен и очистка пробелов`}),` — `,c.jsx(n.code,{children:`getToken()`}),` отдаёт приоритет непустому явному токену и при его отсутствии обращается к `,c.jsx(n.code,{children:`CookieStorage.get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовность к SSR и любым серверным фреймворкам`}),` — делегирует сериализацию и разбор cookie в `,c.jsx(n.code,{children:`CookieStorage`}),`, одинаково работая в Nitro/H3, Express, Fastify, Hono и браузерном окружении.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthCookie(
  cookieName?: string | null,
  cookieOptions?: Omit<CookieOptions, 'age'> | null
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieName?: string | null`}),` — необязательное имя cookie сессии (обрезается от пробелов; по умолчанию `,c.jsx(n.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME`}),` = `,c.jsx(n.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'> | null`}),` — необязательные базовые атрибуты `,c.jsx(n.code,{children:`CookieStorage`}),`, объединяемые поверх безопасных значений по умолчанию.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`константы`,children:`Константы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME = 'cms_session'`}),` — имя HTTP-cookie сессии по умолчанию, применяемое при отсутствии, `,c.jsx(n.code,{children:`null`}),` или пустом `,c.jsx(n.code,{children:`cookieName`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`конфигурация-и-инспекция`,children:`Конфигурация и инспекция`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — возвращает настроенное имя cookie сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(ageSeconds?: number): CookieOptions`}),` — возвращает новый нормализованный объект `,c.jsx(n.code,{children:`CookieOptions`}),` с безопасными значениями по умолчанию, базовыми параметрами и опциональным конечным `,c.jsx(n.code,{children:`age`}),` (`,c.jsx(n.code,{children:`Max-Age`}),` в секундах).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`транспорт-токена`,children:`Транспорт токена`}),`
`,c.jsx(n.h4,{id:`gettoken`,children:c.jsx(n.code,{children:`getToken`})}),`
`,c.jsxs(n.p,{children:[`Читает и очищает от пробелов непрозрачный токен сессии из явного параметра или из `,c.jsx(n.code,{children:`CookieStorage.get()`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если оба источника не содержат непустой строки.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`explicitToken?: unknown`}),` — необязательный явный токен (например, из параметров запроса или заголовка).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — очищенный непустой токен или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('cms_session')
const token = cookie.getToken()
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Вычисляет безопасное неотрицательное значение `,c.jsx(n.code,{children:`Max-Age`}),` в секундах по `,c.jsx(n.code,{children:`expiresAt`}),` относительно `,c.jsx(n.code,{children:`now`}),` (ограничивая прошедшие и некорректные даты значением `,c.jsx(n.code,{children:`0`}),`) и записывает cookie сессии через `,c.jsx(n.code,{children:`CookieStorage.set()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rawToken: string`}),` — исходный непрозрачный токен сессии для записи в cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expiresAt: Date`}),` — дата истечения срока действия сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — текущая опорная дата.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('dxt_cms_sid', { sameSite: 'strict' })
const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

cookie.set('raw-opaque-token', expiresAt)
`})}),`
`,c.jsx(n.h4,{id:`clear`,children:c.jsx(n.code,{children:`clear`})}),`
`,c.jsxs(n.p,{children:[`Очищает настроенную cookie сессии через `,c.jsx(n.code,{children:`CookieStorage.remove()`}),`, сохраняя атрибуты `,c.jsx(n.code,{children:`path`}),`, `,c.jsx(n.code,{children:`domain`}),`, `,c.jsx(n.code,{children:`sameSite`}),`, `,c.jsx(n.code,{children:`secure`}),` и `,c.jsx(n.code,{children:`httpOnly`}),` вместе с `,c.jsx(n.code,{children:`Max-Age=-1`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie()
cookie.clear()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};