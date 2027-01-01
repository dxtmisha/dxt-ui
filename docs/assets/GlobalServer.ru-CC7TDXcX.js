import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GlobalServer - Общие глобальные данные процесса`}),`
`,c.jsx(t.h1,{id:`класс-globalserver`,children:`Класс GlobalServer`}),`
`,c.jsxs(t.p,{children:[`Статический служебный класс, наследующий `,c.jsx(t.code,{children:`Global`}),`, для хранения и получения глобальных данных уровня процесса, общих для всех SSR-запросов. В отличие от `,c.jsx(t.code,{children:`Global`}),`, использует единое общее хранилище на весь процесс вместо изоляции по запросам через `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единое общее хранилище при SSR`}),` — хранит одну общую конфигурацию на весь серверный процесс, доступную всем SSR-запросам (независимо от `,c.jsx(t.code,{children:`ServerStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация один раз`}),` — наследует `,c.jsx(t.code,{children:`Global.add()`}),`, сохраняет первый непустой набор собственных безопасных свойств и игнорирует повторные вызовы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Без публичного сброса`}),` — хранилище скрыто в приватном статическом поле (`,c.jsx(t.code,{children:`#item`}),`) и не имеет метода `,c.jsx(t.code,{children:`reset()`}),`, что исключает случайную очистку в runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический доступ`}),` — все методы класса статические, создавать экземпляры (`,c.jsx(t.code,{children:`new GlobalServer()`}),`) не требуется.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.p,{children:`Поскольку класс статический, его методы можно вызывать напрямую.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// Устанавливается один раз при старте сервера
GlobalServer.add({
  appVersion: '1.0.0',
  apiBaseUrl: 'https://api.myapp.com'
})

// Доступно во всех SSR-запросах
console.log(GlobalServer.get<string>('appVersion')) // '1.0.0'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Возвращает собственное значение по ключу из общего хранилища или `,c.jsx(t.code,{children:`defaultValue`}),` (по умолчанию `,c.jsx(t.code,{children:`undefined`}),`), если ключ отсутствует или равен `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data: Record<string, unknown>): void`}),` — Сохраняет первый непустой набор собственных перечисляемых свойств, пропуская `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`общая-область-видимости-при-ssr`,children:`Общая область видимости при SSR`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`GlobalServer`}),` намеренно не использует `,c.jsx(t.code,{children:`ServerStorage`}),`, чтобы статическая конфигурация уровня сервера, заданная один раз при запуске, была доступна в каждом запросе без повторной инициализации.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Важно по безопасности:`}),` Поскольку хранилище общее для всех SSR-запросов и пользователей, храните в нём только публичную, не зависящую от пользователя конфигурацию (версию приложения, публичные URL, метаданные сборки). Никогда не сохраняйте в `,c.jsx(t.code,{children:`GlobalServer`}),` пользовательские данные, токены, cookies или PII — для изолированных по запросу данных используйте `,c.jsx(t.code,{children:`Global`}),` или `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`инициализация-при-старте-сервера`,children:`Инициализация при старте сервера`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// server.ts (выполняется один раз при запуске процесса)
GlobalServer.add({
  environment: 'production',
  publicApiUrl: 'https://api.example.com'
})

// В любом обработчике SSR-запроса
const publicApiUrl = GlobalServer.get<string>('publicApiUrl')
`})}),`
`,c.jsxs(t.h3,{id:`совместное-использование-с-global`,children:[`Совместное использование с `,c.jsx(t.code,{children:`Global`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Global, GlobalServer } from '@dxtmisha/functional-basic'

// Общие данные процесса (для всех запросов)
GlobalServer.add({ buildId: '2026.12.27' })

// Данные конкретного запроса (изолированы в SSR через ServerStorage)
Global.add({ tenantId: 'tenant-a' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};