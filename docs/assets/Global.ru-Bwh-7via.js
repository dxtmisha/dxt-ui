import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Global - Глобальные данные`}),`
`,c.jsx(t.h1,{id:`класс-global`,children:`Класс Global`}),`
`,c.jsxs(t.p,{children:[`Статический служебный класс для хранения и получения глобальных данных приложения. Первая непустая конфигурация задаёт ключи верхнего уровня. Отдельные значения доступны через `,c.jsx(t.code,{children:`get()`}),`, вложенные объекты возвращаются по ссылке.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация один раз`}),` — `,c.jsx(t.code,{children:`add()`}),` сохраняет первый непустой набор безопасных свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоляция`}),` — данные хранятся через `,c.jsx(t.code,{children:`ServerStorage`}),`, что обеспечивает изоляцию между запросами на сервере.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Без управления состоянием`}),` — предназначен исключительно для статической конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический доступ`}),` — все методы класса статические, что исключает необходимость создания экземпляров (`,c.jsx(t.code,{children:`new Global()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.p,{children:`Поскольку класс статический, его методы можно вызывать напрямую.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Global } from '@dxtmisha/functional-basic'

// Устанавливается один раз (например, при загрузке приложения)
Global.add({
  apiUrl: 'https://api.myapp.com',
  appName: 'My Application'
})

// Получаем значение по ключу
console.log(Global.get('apiUrl')) // 'https://api.myapp.com'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Возвращает собственное значение по ключу или `,c.jsx(t.code,{children:`defaultValue`}),` (по умолчанию `,c.jsx(t.code,{children:`undefined`}),`), если ключ отсутствует или равен `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data: Record<string, unknown>): void`}),` — Сохраняет первый непустой набор собственных перечисляемых свойств, пропуская `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` и `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Global } from '@dxtmisha/functional-basic'

const apiUrl = Global.get<string>('apiUrl')
console.log(apiUrl) // 'https://api.myapp.com'

const flags = Global.get<Record<string, boolean>>('featureFlags')
console.log(flags?.darkMode ?? false)
`})}),`
`,c.jsx(t.h3,{id:`инициализация-при-старте-приложения`,children:`Инициализация при старте приложения`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// main.ts (выполняется один раз перед монтированием приложения)
Global.add(window.__SERVER_DATA__ ?? {})

// В любом другом месте кода
const serverId = Global.get('serverId')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};