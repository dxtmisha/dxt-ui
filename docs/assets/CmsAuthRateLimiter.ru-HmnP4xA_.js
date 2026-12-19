import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthRateLimiter - Ограничитель попыток входа`}),`
`,c.jsx(n.h1,{id:`класс-cmsauthratelimiter`,children:`Класс CmsAuthRateLimiter`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` — это `,c.jsx(n.strong,{children:`независимый от фреймворка класс безопасности`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для защиты эндпоинтов аутентификации от перебора (брутфорса) и временной блокировки по ключам (аккаунт / IP). Состояние счётчиков и блокировок сохраняется в `,c.jsx(n.code,{children:`CmsStorage`}),`, автоматически поддерживая как встроенное in-memory хранилище, так и подключаемые распределённые бэкенды (Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached, Cloudflare KV).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фиксированное окно и блокировка (Lockout)`}),` — считает неудачные попытки входа по ключу в пределах `,c.jsx(n.code,{children:`windowMs`}),` и активирует блокировку на `,c.jsx(n.code,{children:`lockoutMs`}),` при достижении `,c.jsx(n.code,{children:`maxAttempts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Готовность к распределённому хранению`}),` — делегирует хранение и TTL в `,c.jsx(n.code,{children:`CmsStorage`}),`, изолируя записи внутри настраиваемой группы `,c.jsx(n.code,{children:`storageGroup`}),` (по умолчанию `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — метод `,c.jsx(n.code,{children:`verify()`}),` использует `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` и выбрасывает ошибку `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),` с полями `,c.jsx(n.code,{children:`retryAfterMs`}),` и `,c.jsx(n.code,{children:`lockedUntil`}),` при блокировке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфность для SSR`}),` — не хранит локального мутабельного состояния в экземпляре и не обращается к браузерным API, что безопасно для конкурентных серверных запросов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthRateLimiter(
  maxAttempts?: number,
  windowMs?: number,
  lockoutMs?: number,
  storageGroup?: string
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxAttempts: number = 5`}),` — максимум неудачных попыток до включения блокировки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`windowMs: number = 900000`}),` — длительность окна подсчёта попыток в миллисекундах (по умолчанию 15 минут).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockoutMs: number = 900000`}),` — длительность блокировки в миллисекундах при достижении `,c.jsx(n.code,{children:`maxAttempts`}),` (по умолчанию 15 минут).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageGroup: string = 'auth:rate-limit'`}),` — имя логической группы `,c.jsx(n.code,{children:`CmsStorage`}),` для изоляции записей лимитов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-и-учёт-попыток`,children:`Проверка и учёт попыток`}),`
`,c.jsx(n.h4,{id:`isallowed`,children:c.jsx(n.code,{children:`isAllowed`})}),`
`,c.jsx(n.p,{children:`Проверяет, разрешена ли попытка аутентификации для указанного ключа без изменения счётчиков.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — ключ ограничения (например, `,c.jsx(n.code,{children:`'login:id:user@example.com'`}),` или `,c.jsx(n.code,{children:`'login:ip:203.0.113.1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — текущая временная метка в миллисекундах.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если попытка разрешена, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(5, 15 * 60 * 1000, 15 * 60 * 1000)
const allowed = await limiter.isAllowed('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`getstatus`,children:c.jsx(n.code,{children:`getStatus`})}),`
`,c.jsx(n.p,{children:`Возвращает подробное текущее состояние лимита для ключа без изменения счётчиков попыток.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — ключ ограничения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — текущая временная метка в миллисекундах.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — объект со свойствами `,c.jsx(n.code,{children:`allowed`}),`, `,c.jsx(n.code,{children:`remaining`}),`, `,c.jsx(n.code,{children:`retryAfterMs`}),` и опциональным `,c.jsx(n.code,{children:`lockedUntil`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
const status = await limiter.getStatus('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`consumefailure`,children:c.jsx(n.code,{children:`consumeFailure`})}),`
`,c.jsxs(n.p,{children:[`Фиксирует неудачную попытку аутентификации для ключа и активирует блокировку на `,c.jsx(n.code,{children:`lockoutMs`}),` при достижении `,c.jsx(n.code,{children:`maxAttempts`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — ключ ограничения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — текущая временная метка в миллисекундах.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — обновлённый статус ограничения после фиксации ошибки.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter(3, 60_000, 120_000)
const status = await limiter.consumeFailure('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h4,{id:`verify`,children:c.jsx(n.code,{children:`verify`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, не заблокирован ли ключ, выбрасывая `,c.jsx(n.code,{children:`cms-auth:rateLimited`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` при блокировке.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — ключ ограничения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: number = Date.now()`}),` — текущая временная метка в миллисекундах.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthRateLimitStatus>`}),` — текущее разрешённое состояние, если блокировки нет.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthRateLimiter } from '@dxtmisha/cms-api'

const limiter = new CmsAuthRateLimiter()
await limiter.verify('login:id:admin@example.com')
`})}),`
`,c.jsx(n.h3,{id:`сброс-и-очистка`,children:`Сброс и очистка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetKey(key: string): Promise<void>`}),` — сбрасывает состояние ограничений для указанного ключа (обычно вызывается после успешного входа).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): Promise<void>`}),` — очищает все записи лимитов в `,c.jsx(n.code,{children:`CmsStorage`}),` в группе `,c.jsx(n.code,{children:`storageGroup`}),` данного ограничителя.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsauthratelimitstatus`,children:`CmsAuthRateLimitStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`allowed: boolean`}),` — разрешено ли продолжить запрос.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remaining: number`}),` — оставшееся количество попыток до блокировки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retryAfterMs: number`}),` — задержка до повторной попытки в миллисекундах при блокировке (`,c.jsx(n.code,{children:`0`}),`, если разрешено).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockedUntil?: number`}),` — временная метка (мс) снятия блокировки при её наличии.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsauthratelimitrecord`,children:`CmsAuthRateLimitRecord`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attempts: number`}),` — количество неудачных попыток в текущем окне.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`windowExpiresAt: number`}),` — временная метка (мс) окончания текущего окна попыток.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lockedUntil?: number`}),` — необязательная временная метка (мс), до которой действует блокировка.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};