import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthToken - Непрозрачные токены и SHA-256 (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmsauthtoken`,children:`Класс CmsAuthToken`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsAuthToken`}),` — это `,c.jsx(n.strong,{children:`статический вспомогательный класс безопасности`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для генерации криптостойких непрозрачных токенов сессий, их хэширования алгоритмом SHA-256 через стандартный `,c.jsx(n.strong,{children:`Web Crypto API`}),` (`,c.jsx(n.code,{children:`globalThis.crypto`}),`) и сравнения строк или дайджестов за константное время. Класс не зависит от специфичных модулей Node.js и одинаково работает в Node.js, Bun, Deno, Nitro, Cloudflare Workers, Edge-окружениях и браузерах.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Криптостойкие непрозрачные токены`}),` — генерирует URL-безопасные токены Base64URL по RFC 4648 Section 5 без символов выравнивания `,c.jsx(n.code,{children:`=`}),` через `,c.jsx(n.code,{children:`crypto.getRandomValues()`}),` с автоматическим ограничением длины (`,c.jsx(n.code,{children:`16`}),`–`,c.jsx(n.code,{children:`128`}),` байт, по умолчанию `,c.jsx(n.code,{children:`32`}),` байта / 256 бит).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное хэширование для БД`}),` — вычисляет детерминированный 64-символьный SHA-256 хэш в нижнем регистре через `,c.jsx(n.code,{children:`crypto.subtle.digest('SHA-256', ...)`}),`, чтобы не хранить исходные токены сессий в базе данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сравнение UTF-8 за константное время`}),` — побайтово сравнивает UTF-8 представления строк в `,c.jsx(n.code,{children:`isEqual()`}),` без раннего выхода для защиты от атак по времени и безопасно обрабатывает отсутствующие, `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` и нестроковые значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Изоморфность для SSR и интеграция с `,c.jsx(n.code,{children:`ErrorCenter`})]}),` — не содержит мутабельного состояния и браузерных глобалов, маршрутизирует ошибки через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` в группе `,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-auth'`}),`) без утечки содержимого токенов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`cmsauthtokengenerate`,children:c.jsx(n.code,{children:`CmsAuthToken.generate`})}),`
`,c.jsxs(n.p,{children:[`Генерирует криптостойкий непрозрачный токен в формате Base64URL без символов `,c.jsx(n.code,{children:`=`}),` с помощью Web Crypto `,c.jsx(n.code,{children:`getRandomValues()`}),`. Положительные целые значения вне диапазона `,c.jsx(n.code,{children:`[16, 128]`}),` ограничиваются ближайшей границей; неположительные, дробные, `,c.jsx(n.code,{children:`NaN`}),` или бесконечные значения приводятся к значению по умолчанию — `,c.jsx(n.code,{children:`32`}),` байта (`,c.jsx(n.code,{children:`43`}),` символа).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`byteLength: number = 32`}),` — количество генерируемых случайных байтов (ограничивается диапазоном от `,c.jsx(n.code,{children:`16`}),` до `,c.jsx(n.code,{children:`128`}),`, по умолчанию `,c.jsx(n.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — непрозрачный токен в кодировке Base64URL (`,c.jsx(n.code,{children:`[A-Za-z0-9_-]`}),`) без символов выравнивания.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

// По умолчанию 32 байта (256 бит) -> 43 символа Base64URL
const sessionToken = CmsAuthToken.generate()

// Произвольная длина 64 байта (512 бит) -> 86 символов Base64URL
const longToken = CmsAuthToken.generate(64)
`})}),`
`,c.jsx(n.h3,{id:`cmsauthtokenhash`,children:c.jsx(n.code,{children:`CmsAuthToken.hash`})}),`
`,c.jsxs(n.p,{children:[`Вычисляет детерминированный 64-символьный шестнадцатеричный SHA-256 хэш непрозрачного токена в нижнем регистре для безопасного хранения в БД. Сохраняет точные UTF-8 байты без обрезки пробелов. Выбрасывает `,c.jsx(n.code,{children:`cms-auth:unauthorized`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`, если `,c.jsx(n.code,{children:`token`}),` пуст или не является строкой, и `,c.jsx(n.code,{children:`cms-auth:cryptoUnavailable`}),`, если Web Crypto API недоступен.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token: string`}),` — непустая исходная строка непрозрачного токена.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — 64-символьный SHA-256 хэш в шестнадцатеричном формате в нижнем регистре.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const rawToken = CmsAuthToken.generate()
const tokenHash = await CmsAuthToken.hash(rawToken)
// Сохраняйте \`tokenHash\` в БД; передавайте \`rawToken\` только в HttpOnly cookie
`})}),`
`,c.jsx(n.h3,{id:`cmsauthtokenisequal`,children:c.jsx(n.code,{children:`CmsAuthToken.isEqual`})}),`
`,c.jsxs(n.p,{children:[`Сравнивает два значения за константное время по их UTF-8 байтовым представлениям для защиты от атак по времени (timing side-channel). Безопасно возвращает `,c.jsx(n.code,{children:`false`}),`, если любое из значений не передано, равно `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` или не является строкой.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`left?: unknown`}),` — первое сравниваемое значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`right?: unknown`}),` — второе сравниваемое значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если оба значения являются полностью совпадающими строками, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const isMatch = CmsAuthToken.isEqual(receivedHash, storedHash)
// Безопасно обрабатывает опциональные/nullish значения из запроса без лишних проверок
const isSafe = CmsAuthToken.isEqual(headerToken, expectedToken)
`})}),`
`,c.jsx(n.h2,{id:`безопасность-и-маршрутизация-ошибок`,children:`Безопасность и маршрутизация ошибок`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Хранение непрозрачных токенов`}),` — сохраняйте в таблицах БД (например, `,c.jsx(n.code,{children:`CmsSessionItem`}),`) исключительно `,c.jsx(n.code,{children:`await CmsAuthToken.hash(rawToken)`}),`, а исходный `,c.jsx(n.code,{children:`rawToken`}),` передавайте клиенту только через `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookies или заголовок `,c.jsx(n.code,{children:`Authorization: Bearer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Коды ошибок (`,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP = 'cms-auth'`}),`)`]}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unauthorized`}),` — выбрасывается методом `,c.jsx(n.code,{children:`hash()`}),`, если `,c.jsx(n.code,{children:`token`}),` пуст или не является строкой (исходный токен никогда не попадает в `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cryptoUnavailable`}),` — выбрасывается методами `,c.jsx(n.code,{children:`generate()`}),` и `,c.jsx(n.code,{children:`hash()`}),`, если в окружении недоступны `,c.jsx(n.code,{children:`globalThis.crypto`}),`, `,c.jsx(n.code,{children:`crypto.subtle.digest`}),` или `,c.jsx(n.code,{children:`crypto.getRandomValues`}),`.`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};