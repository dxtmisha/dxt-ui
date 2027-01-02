import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsPassword - Хэширование и проверка паролей (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmspassword`,children:`Класс CmsPassword`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsPassword`}),` — это `,c.jsx(t.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для хэширования и проверки паролей с возможностью подключения внешних провайдеров (например, Argon2 или bcrypt). По умолчанию использует встроенный беззависимый алгоритм `,c.jsx(t.strong,{children:`Web Crypto API PBKDF2-HMAC-SHA256`}),` (`,c.jsx(t.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`) со случайной 16-байтной солью и сравнением дайджеста за константное время.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенная криптография без зависимостей`}),` — из коробки использует `,c.jsx(t.code,{children:`globalThis.crypto`}),` PBKDF2-HMAC-SHA256 (`,c.jsx(t.code,{children:`100 000`}),` итераций, соль 16 байт, ключ 32 байта) в Node.js, Edge-окружениях и браузерах.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Подключаемые внешние обработчики (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — позволяет независимо переопределять хэширование и/или проверку через `,c.jsx(t.code,{children:`CmsPassword.init(hashListener, verifyListener)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка за константное время`}),` — побайтово сравнивает производные ключи в `,c.jsx(t.code,{children:`isEqualBytes`}),` для защиты от атак по времени и безопасно возвращает `,c.jsx(t.code,{children:`false`}),` при `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, нестроковых значениях и повреждённых хэшах.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сохранение пробелов и интеграция с `,c.jsx(t.code,{children:`ErrorCenter`})]}),` — не обрезает пробелы в паролях и маршрутизирует ошибки через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` в группе `,c.jsx(t.code,{children:`CMS_PASSWORD_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-password'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(t.h4,{id:`cmspasswordinit`,children:c.jsx(t.code,{children:`CmsPassword.init`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует необязательные внешние обработчики хэширования и проверки паролей. Передача `,c.jsx(t.code,{children:`undefined`}),` для любого из параметров оставляет соответствующую операцию на встроенной реализации Web Crypto PBKDF2.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hashListener?: CmsPasswordHashListener`}),` — пользовательская синхронная или асинхронная функция хэширования пароля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`verifyListener?: CmsPasswordVerifyListener`}),` — пользовательская синхронная или асинхронная функция проверки пароля.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`typeof CmsPassword`}),` — ссылку на класс `,c.jsx(t.code,{children:`CmsPassword`}),` для удобной цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  password => argon2.hash(password),
  (password, hash) => argon2.verify(hash, password)
)
`})}),`
`,c.jsx(t.h4,{id:`cmspasswordreset`,children:c.jsx(t.code,{children:`CmsPassword.reset`})}),`
`,c.jsx(t.p,{children:`Сбрасывает пользовательские обработчики хэширования и проверки паролей обратно на встроенную реализацию Web Crypto PBKDF2 по умолчанию.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.reset()
`})}),`
`,c.jsx(t.h3,{id:`хэширование-и-проверка`,children:`Хэширование и проверка`}),`
`,c.jsx(t.h4,{id:`cmspasswordhash`,children:c.jsx(t.code,{children:`CmsPassword.hash`})}),`
`,c.jsxs(t.p,{children:[`Хэширует пароль с помощью подключённого внешнего `,c.jsx(t.code,{children:`hashListener`}),` или встроенного форматтера Web Crypto PBKDF2-HMAC-SHA256 (`,c.jsx(t.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`). Выбрасывает ошибку `,c.jsx(t.code,{children:`cms-password:invalidPassword`}),` через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`, если пароль пуст или не является строкой.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — непустой исходный пароль для хэширования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — закодированная строка хэша пароля.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const passwordHash = await CmsPassword.hash('SecretPass123!')
// 'pbkdf2$sha256$100000$...'
`})}),`
`,c.jsx(t.h4,{id:`cmspasswordverify`,children:c.jsx(t.code,{children:`CmsPassword.verify`})}),`
`,c.jsxs(t.p,{children:[`Проверяет соответствие пароля сохранённому хэшу с помощью подключённого `,c.jsx(t.code,{children:`verifyListener`}),` или встроенной проверки Web Crypto PBKDF2 за константное время. Безопасно возвращает `,c.jsx(t.code,{children:`false`}),`, если `,c.jsx(t.code,{children:`password`}),` или `,c.jsx(t.code,{children:`hash`}),` не переданы, равны `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`, пусты, не являются строкой или имеют некорректный формат.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: unknown`}),` — проверяемый пароль.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: unknown`}),` — сохранённый хэш пароля (например, `,c.jsx(t.code,{children:`user?.passwordHash`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если пароль соответствует сохранённому хэшу, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const isValid = await CmsPassword.verify('SecretPass123!', user?.passwordHash)
// true | false
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmspasswordhashlistener`,children:c.jsx(t.code,{children:`CmsPasswordHashListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(password: string) => Promise<string> | string`}),` — сигнатура пользовательской функции хэширования пароля.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmspasswordverifylistener`,children:c.jsx(t.code,{children:`CmsPasswordVerifyListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(password: string, hash: string) => Promise<boolean> | boolean`}),` — сигнатура пользовательской функции проверки пароля.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};