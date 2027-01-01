import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthToken - Непрозрачные токены и SHA-256 (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmsauthtoken`,children:`Класс CmsAuthToken`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsAuthToken`}),` — это `,c.jsx(t.strong,{children:`статический вспомогательный класс безопасности`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для генерации криптостойких непрозрачных токенов сессий, их хэширования алгоритмом SHA-256 через стандартный `,c.jsx(t.strong,{children:`Web Crypto API`}),` (`,c.jsx(t.code,{children:`globalThis.crypto`}),`) и сравнения строк или дайджестов за константное время. Класс не зависит от специфичных модулей Node.js и одинаково работает в Node.js, Bun, Deno, Nitro, Cloudflare Workers, Edge-окружениях и браузерах.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Криптостойкие непрозрачные токены`}),` — генерирует URL-безопасные токены Base64URL по RFC 4648 Section 5 без символов выравнивания `,c.jsx(t.code,{children:`=`}),` через `,c.jsx(t.code,{children:`crypto.getRandomValues()`}),` с автоматическим ограничением длины (`,c.jsx(t.code,{children:`16`}),`–`,c.jsx(t.code,{children:`128`}),` байт, по умолчанию `,c.jsx(t.code,{children:`32`}),` байта / 256 бит).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное хэширование для БД`}),` — вычисляет детерминированный 64-символьный SHA-256 хэш в нижнем регистре через `,c.jsx(t.code,{children:`crypto.subtle.digest('SHA-256', ...)`}),`, чтобы не хранить исходные токены сессий в базе данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сравнение UTF-8 за константное время`}),` — побайтово сравнивает UTF-8 представления строк в `,c.jsx(t.code,{children:`isEqual()`}),` без раннего выхода для защиты от атак по времени и безопасно обрабатывает отсутствующие, `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` и нестроковые значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Изоморфность для SSR и интеграция с `,c.jsx(t.code,{children:`ErrorCenter`})]}),` — не содержит мутабельного состояния и браузерных глобалов, маршрутизирует ошибки через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` в группе `,c.jsx(t.code,{children:`CMS_AUTH_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-auth'`}),`) без утечки содержимого токенов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`cmsauthtokengenerate`,children:c.jsx(t.code,{children:`CmsAuthToken.generate`})}),`
`,c.jsxs(t.p,{children:[`Генерирует криптостойкий непрозрачный токен в формате Base64URL без символов `,c.jsx(t.code,{children:`=`}),` с помощью Web Crypto `,c.jsx(t.code,{children:`getRandomValues()`}),`. Положительные целые значения вне диапазона `,c.jsx(t.code,{children:`[16, 128]`}),` ограничиваются ближайшей границей; неположительные, дробные, `,c.jsx(t.code,{children:`NaN`}),` или бесконечные значения приводятся к значению по умолчанию — `,c.jsx(t.code,{children:`32`}),` байта (`,c.jsx(t.code,{children:`43`}),` символа).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`byteLength: number = 32`}),` — количество генерируемых случайных байтов (ограничивается диапазоном от `,c.jsx(t.code,{children:`16`}),` до `,c.jsx(t.code,{children:`128`}),`, по умолчанию `,c.jsx(t.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — непрозрачный токен в кодировке Base64URL (`,c.jsx(t.code,{children:`[A-Za-z0-9_-]`}),`) без символов выравнивания.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

// По умолчанию 32 байта (256 бит) -> 43 символа Base64URL
const sessionToken = CmsAuthToken.generate()

// Произвольная длина 64 байта (512 бит) -> 86 символов Base64URL
const longToken = CmsAuthToken.generate(64)
`})}),`
`,c.jsx(t.h3,{id:`cmsauthtokenhash`,children:c.jsx(t.code,{children:`CmsAuthToken.hash`})}),`
`,c.jsxs(t.p,{children:[`Вычисляет детерминированный 64-символьный шестнадцатеричный SHA-256 хэш непрозрачного токена в нижнем регистре для безопасного хранения в БД. Сохраняет точные UTF-8 байты без обрезки пробелов. Выбрасывает `,c.jsx(t.code,{children:`cms-auth:unauthorized`}),` через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`, если `,c.jsx(t.code,{children:`token`}),` пуст или не является строкой, и `,c.jsx(t.code,{children:`cms-auth:cryptoUnavailable`}),`, если Web Crypto API недоступен.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`token: string`}),` — непустая исходная строка непрозрачного токена.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — 64-символьный SHA-256 хэш в шестнадцатеричном формате в нижнем регистре.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const rawToken = CmsAuthToken.generate()
const tokenHash = await CmsAuthToken.hash(rawToken)
// Сохраняйте \`tokenHash\` в БД; передавайте \`rawToken\` только в HttpOnly cookie
`})}),`
`,c.jsx(t.h3,{id:`cmsauthtokenisequal`,children:c.jsx(t.code,{children:`CmsAuthToken.isEqual`})}),`
`,c.jsxs(t.p,{children:[`Сравнивает два значения за константное время по их UTF-8 байтовым представлениям для защиты от атак по времени (timing side-channel). Безопасно возвращает `,c.jsx(t.code,{children:`false`}),`, если любое из значений не передано, равно `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` или не является строкой.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`left?: unknown`}),` — первое сравниваемое значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`right?: unknown`}),` — второе сравниваемое значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если оба значения являются полностью совпадающими строками, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const isMatch = CmsAuthToken.isEqual(receivedHash, storedHash)
// Безопасно обрабатывает опциональные/nullish значения из запроса без лишних проверок
const isSafe = CmsAuthToken.isEqual(headerToken, expectedToken)
`})}),`
`,c.jsx(t.h2,{id:`безопасность-и-маршрутизация-ошибок`,children:`Безопасность и маршрутизация ошибок`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Хранение непрозрачных токенов`}),` — сохраняйте в таблицах БД (например, `,c.jsx(t.code,{children:`CmsSessionItem`}),`) исключительно `,c.jsx(t.code,{children:`await CmsAuthToken.hash(rawToken)`}),`, а исходный `,c.jsx(t.code,{children:`rawToken`}),` передавайте клиенту только через `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies или заголовок `,c.jsx(t.code,{children:`Authorization: Bearer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Коды ошибок (`,c.jsx(t.code,{children:`CMS_AUTH_ERROR_GROUP = 'cms-auth'`}),`)`]}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unauthorized`}),` — выбрасывается методом `,c.jsx(t.code,{children:`hash()`}),`, если `,c.jsx(t.code,{children:`token`}),` пуст или не является строкой (исходный токен никогда не попадает в `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cryptoUnavailable`}),` — выбрасывается методами `,c.jsx(t.code,{children:`generate()`}),` и `,c.jsx(t.code,{children:`hash()`}),`, если в окружении недоступны `,c.jsx(t.code,{children:`globalThis.crypto`}),`, `,c.jsx(t.code,{children:`crypto.subtle.digest`}),` или `,c.jsx(t.code,{children:`crypto.getRandomValues`}),`.`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};