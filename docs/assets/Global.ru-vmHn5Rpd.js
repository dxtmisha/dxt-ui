import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Global - Глобальные данные`}),`
`,c.jsx(n.h1,{id:`класс-global`,children:`Класс Global`}),`
`,c.jsxs(n.p,{children:[`Статический служебный класс для хранения и получения глобальных данных приложения. Первая непустая конфигурация задаёт ключи верхнего уровня. Отдельные значения доступны через `,c.jsx(n.code,{children:`get()`}),`, вложенные объекты возвращаются по ссылке.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация один раз`}),` — `,c.jsx(n.code,{children:`add()`}),` сохраняет первый непустой набор безопасных свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоляция`}),` — данные хранятся через `,c.jsx(n.code,{children:`ServerStorage`}),`, что обеспечивает изоляцию между запросами на сервере.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Без управления состоянием`}),` — предназначен исключительно для статической конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический доступ`}),` — все методы класса статические, что исключает необходимость создания экземпляров (`,c.jsx(n.code,{children:`new Global()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.p,{children:`Поскольку класс статический, его методы можно вызывать напрямую.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Global } from '@dxtmisha/functional-basic'

// Устанавливается один раз (например, при загрузке приложения)
Global.add({
  apiUrl: 'https://api.myapp.com',
  appName: 'My Application'
})

// Получаем значение по ключу
console.log(Global.get('apiUrl')) // 'https://api.myapp.com'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Возвращает собственное значение по ключу или `,c.jsx(n.code,{children:`defaultValue`}),` (по умолчанию `,c.jsx(n.code,{children:`undefined`}),`), если ключ отсутствует или равен `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data: Record<string, unknown>): void`}),` — Сохраняет первый непустой набор собственных перечисляемых свойств, пропуская `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` и `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Global } from '@dxtmisha/functional-basic'

const apiUrl = Global.get<string>('apiUrl')
console.log(apiUrl) // 'https://api.myapp.com'

const flags = Global.get<Record<string, boolean>>('featureFlags')
console.log(flags?.darkMode ?? false)
`})}),`
`,c.jsx(n.h3,{id:`инициализация-при-старте-приложения`,children:`Инициализация при старте приложения`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// main.ts (выполняется один раз перед монтированием приложения)
Global.add(window.__SERVER_DATA__ ?? {})

// В любом другом месте кода
const serverId = Global.get('serverId')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};