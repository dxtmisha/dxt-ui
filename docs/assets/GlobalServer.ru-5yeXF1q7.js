import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GlobalServer - Общие глобальные данные процесса`}),`
`,c.jsx(n.h1,{id:`класс-globalserver`,children:`Класс GlobalServer`}),`
`,c.jsxs(n.p,{children:[`Статический служебный класс, наследующий `,c.jsx(n.code,{children:`Global`}),`, для хранения и получения глобальных данных уровня процесса, общих для всех SSR-запросов. В отличие от `,c.jsx(n.code,{children:`Global`}),`, использует единое общее хранилище на весь процесс вместо изоляции по запросам через `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единое общее хранилище при SSR`}),` — хранит одну общую конфигурацию на весь серверный процесс, доступную всем SSR-запросам (независимо от `,c.jsx(n.code,{children:`ServerStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация один раз`}),` — наследует `,c.jsx(n.code,{children:`Global.add()`}),`, сохраняет первый непустой набор собственных безопасных свойств и игнорирует повторные вызовы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Без публичного сброса`}),` — хранилище скрыто в приватном статическом поле (`,c.jsx(n.code,{children:`#item`}),`) и не имеет метода `,c.jsx(n.code,{children:`reset()`}),`, что исключает случайную очистку в runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический доступ`}),` — все методы класса статические, создавать экземпляры (`,c.jsx(n.code,{children:`new GlobalServer()`}),`) не требуется.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.p,{children:`Поскольку класс статический, его методы можно вызывать напрямую.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// Устанавливается один раз при старте сервера
GlobalServer.add({
  appVersion: '1.0.0',
  apiBaseUrl: 'https://api.myapp.com'
})

// Доступно во всех SSR-запросах
console.log(GlobalServer.get<string>('appVersion')) // '1.0.0'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Возвращает собственное значение по ключу из общего хранилища или `,c.jsx(n.code,{children:`defaultValue`}),` (по умолчанию `,c.jsx(n.code,{children:`undefined`}),`), если ключ отсутствует или равен `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data: Record<string, unknown>): void`}),` — Сохраняет первый непустой набор собственных перечисляемых свойств, пропуская `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`общая-область-видимости-при-ssr`,children:`Общая область видимости при SSR`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`GlobalServer`}),` намеренно не использует `,c.jsx(n.code,{children:`ServerStorage`}),`, чтобы статическая конфигурация уровня сервера, заданная один раз при запуске, была доступна в каждом запросе без повторной инициализации.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Важно по безопасности:`}),` Поскольку хранилище общее для всех SSR-запросов и пользователей, храните в нём только публичную, не зависящую от пользователя конфигурацию (версию приложения, публичные URL, метаданные сборки). Никогда не сохраняйте в `,c.jsx(n.code,{children:`GlobalServer`}),` пользовательские данные, токены, cookies или PII — для изолированных по запросу данных используйте `,c.jsx(n.code,{children:`Global`}),` или `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`инициализация-при-старте-сервера`,children:`Инициализация при старте сервера`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// server.ts (выполняется один раз при запуске процесса)
GlobalServer.add({
  environment: 'production',
  publicApiUrl: 'https://api.example.com'
})

// В любом обработчике SSR-запроса
const publicApiUrl = GlobalServer.get<string>('publicApiUrl')
`})}),`
`,c.jsxs(n.h3,{id:`совместное-использование-с-global`,children:[`Совместное использование с `,c.jsx(n.code,{children:`Global`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Global, GlobalServer } from '@dxtmisha/functional-basic'

// Общие данные процесса (для всех запросов)
GlobalServer.add({ buildId: '2026.12.27' })

// Данные конкретного запроса (изолированы в SSR через ServerStorage)
Global.add({ tenantId: 'tenant-a' })
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};