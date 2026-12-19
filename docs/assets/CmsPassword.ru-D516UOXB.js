import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsPassword - Хэширование и проверка паролей (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmspassword`,children:`Класс CmsPassword`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsPassword`}),` — это `,c.jsx(n.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для хэширования и проверки паролей с возможностью подключения внешних провайдеров (например, Argon2 или bcrypt). По умолчанию использует встроенный беззависимый алгоритм `,c.jsx(n.strong,{children:`Web Crypto API PBKDF2-HMAC-SHA256`}),` (`,c.jsx(n.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`) со случайной 16-байтной солью и сравнением дайджеста за константное время.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенная криптография без зависимостей`}),` — из коробки использует `,c.jsx(n.code,{children:`globalThis.crypto`}),` PBKDF2-HMAC-SHA256 (`,c.jsx(n.code,{children:`100 000`}),` итераций, соль 16 байт, ключ 32 байта) в Node.js, Edge-окружениях и браузерах.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Подключаемые внешние обработчики (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — позволяет независимо переопределять хэширование и/или проверку через `,c.jsx(n.code,{children:`CmsPassword.init(hashListener, verifyListener)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка за константное время`}),` — побайтово сравнивает производные ключи в `,c.jsx(n.code,{children:`isEqualBytes`}),` для защиты от атак по времени и безопасно возвращает `,c.jsx(n.code,{children:`false`}),` при `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, нестроковых значениях и повреждённых хэшах.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сохранение пробелов и интеграция с `,c.jsx(n.code,{children:`ErrorCenter`})]}),` — не обрезает пробелы в паролях и маршрутизирует ошибки через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` в группе `,c.jsx(n.code,{children:`CMS_PASSWORD_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-password'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(n.h4,{id:`cmspasswordinit`,children:c.jsx(n.code,{children:`CmsPassword.init`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует необязательные внешние обработчики хэширования и проверки паролей. Передача `,c.jsx(n.code,{children:`undefined`}),` для любого из параметров оставляет соответствующую операцию на встроенной реализации Web Crypto PBKDF2.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hashListener?: CmsPasswordHashListener`}),` — пользовательская синхронная или асинхронная функция хэширования пароля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`verifyListener?: CmsPasswordVerifyListener`}),` — пользовательская синхронная или асинхронная функция проверки пароля.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`typeof CmsPassword`}),` — ссылку на класс `,c.jsx(n.code,{children:`CmsPassword`}),` для удобной цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  password => argon2.hash(password),
  (password, hash) => argon2.verify(hash, password)
)
`})}),`
`,c.jsx(n.h4,{id:`cmspasswordreset`,children:c.jsx(n.code,{children:`CmsPassword.reset`})}),`
`,c.jsx(n.p,{children:`Сбрасывает пользовательские обработчики хэширования и проверки паролей обратно на встроенную реализацию Web Crypto PBKDF2 по умолчанию.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.reset()
`})}),`
`,c.jsx(n.h3,{id:`хэширование-и-проверка`,children:`Хэширование и проверка`}),`
`,c.jsx(n.h4,{id:`cmspasswordhash`,children:c.jsx(n.code,{children:`CmsPassword.hash`})}),`
`,c.jsxs(n.p,{children:[`Хэширует пароль с помощью подключённого внешнего `,c.jsx(n.code,{children:`hashListener`}),` или встроенного форматтера Web Crypto PBKDF2-HMAC-SHA256 (`,c.jsx(n.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`). Выбрасывает ошибку `,c.jsx(n.code,{children:`cms-password:invalidPassword`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`, если пароль пуст или не является строкой.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — непустой исходный пароль для хэширования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — закодированная строка хэша пароля.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const passwordHash = await CmsPassword.hash('SecretPass123!')
// 'pbkdf2$sha256$100000$...'
`})}),`
`,c.jsx(n.h4,{id:`cmspasswordverify`,children:c.jsx(n.code,{children:`CmsPassword.verify`})}),`
`,c.jsxs(n.p,{children:[`Проверяет соответствие пароля сохранённому хэшу с помощью подключённого `,c.jsx(n.code,{children:`verifyListener`}),` или встроенной проверки Web Crypto PBKDF2 за константное время. Безопасно возвращает `,c.jsx(n.code,{children:`false`}),`, если `,c.jsx(n.code,{children:`password`}),` или `,c.jsx(n.code,{children:`hash`}),` не переданы, равны `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`, пусты, не являются строкой или имеют некорректный формат.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: unknown`}),` — проверяемый пароль.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: unknown`}),` — сохранённый хэш пароля (например, `,c.jsx(n.code,{children:`user?.passwordHash`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если пароль соответствует сохранённому хэшу, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const isValid = await CmsPassword.verify('SecretPass123!', user?.passwordHash)
// true | false
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmspasswordhashlistener`,children:c.jsx(n.code,{children:`CmsPasswordHashListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(password: string) => Promise<string> | string`}),` — сигнатура пользовательской функции хэширования пароля.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmspasswordverifylistener`,children:c.jsx(n.code,{children:`CmsPasswordVerifyListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(password: string, hash: string) => Promise<boolean> | boolean`}),` — сигнатура пользовательской функции проверки пароля.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};