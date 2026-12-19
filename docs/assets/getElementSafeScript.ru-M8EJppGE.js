import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementSafeScript - Генерация безопасного скрипта для гидратации`}),`
`,l.jsx(n.h1,{id:`getelementsafescript`,children:l.jsx(n.code,{children:`getElementSafeScript`})}),`
`,l.jsxs(n.p,{children:[`Генерирует безопасную строку HTML-элемента `,l.jsx(n.code,{children:`<script type="application/json">`}),`, предназначенную для гидратации данных (SSR-to-client), межпроцессной синхронизации состояния и безопасного встраивания сериализованных данных в DOM.`]}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Начало HTML-комментария`}),` — Экранирует `,l.jsx(n.code,{children:`<!--`}),` как `,l.jsx(n.code,{children:`\\u003c!--`}),`, чтобы сохранённый HTML-фрагмент не поглощал разметку после скрипта гидратации. Чтение JSON восстанавливает исходный текст.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Защита от XSS и инъекций закрывающего тега`}),` — Нейтрализует атаки на преждевременное закрытие скрипта, экранируя все варианты тега `,l.jsx(n.code,{children:`<\/script>`}),` в последовательность `,l.jsx(n.code,{children:`<\\\\/script>`}),` (включая разный регистр `,l.jsx(n.code,{children:`<\/Script>`}),`, хвостовые пробелы `,l.jsx(n.code,{children:`<\/script >`}),`, слеши `,l.jsx(n.code,{children:`<\/script/>`}),` и теги с атрибутами `,l.jsx(n.code,{children:`<\/script attr="...">`}),`), предотвращая переключение парсера HTML в режим обычного скрипта.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsxs(n.strong,{children:[`Надежное экранирование атрибута `,l.jsx(n.code,{children:`id`})]}),` — Использует утилиту `,l.jsx(n.code,{children:`encodeAttribute`}),` для полного экранирования специальных символов (`,l.jsx(n.code,{children:`"`}),`, `,l.jsx(n.code,{children:`<`}),`, `,l.jsx(n.code,{children:`>`}),`, `,l.jsx(n.code,{children:`&`}),`, `,l.jsx(n.code,{children:`'`}),`) в идентификаторе, исключая выход из атрибута и внедрение тегов.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Безопасная сериализация JSON`}),` — Корректно обрабатывает значения `,l.jsx(n.code,{children:`undefined`}),`, функции, символы и `,l.jsx(n.code,{children:`null`}),`, безопасно преобразуя их в `,l.jsx(n.code,{children:`'null'`}),` при сериализации в JSON.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Поддержка Юникода и эмодзи`}),` — Прозрачно сохраняет кириллицу, вьетнамскую диакритику, символы CJK и символы астральной плоскости Юникода (многобайтовые эмодзи и суррогатные пары) без искажений.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsxs(n.strong,{children:[`Симметричная интеграция с `,l.jsx(n.code,{children:`getHydrationData`})]}),` — Разработана как парная серверная часть к клиентской функции `,l.jsx(n.code,{children:`getHydrationData`}),`, обеспечивая целостное восстановление сложных структур состояния.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Изоморфность и производительность`}),` — Чистая функция со сложностью сериализации $O(n)$, не зависящая от наличия DOM и готовая к работе в Node.js, Nitro, Bun, Cloudflare Workers и браузере.`]}),`
`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string | number`}),` — Уникальный DOM-идентификатор тега скрипта. Специальные HTML-символы автоматически экранируются.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`data?: T`}),` — Данные для сериализации в JSON (`,l.jsx(n.code,{children:`<T = unknown>`}),`). Если данные опущены или равны `,l.jsx(n.code,{children:`undefined`}),`, записывается `,l.jsx(n.code,{children:`'null'`}),`.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`string`}),` — Готовая строка безопасного HTML-тега `,l.jsx(n.code,{children:`<script>`}),` для встраивания в SSR-разметку.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getElementSafeScript, getHydrationData } from '@dxtmisha/functional-basic'

// 1. Базовая гидратация состояния при SSR
const appState = {
theme: 'dark',
user: { id: 42, role: 'admin' },
counts: [10, 20, 30]
}
const htmlScript = getElementSafeScript('app-state', appState)
console.log(htmlScript)
// <script id="app-state" type="application/json">{"theme":"dark","user":{"id":42,"role":"admin"},"counts":[10,20,30]}<\/script>

// 2. Нейтрализация XSS-инъекций (экранирование закрывающего тега скрипта)
const untrustedPayload = {
comment: '<\/script><script>alert("XSS")<\/script>'
}
console.log(getElementSafeScript('safe-comment', untrustedPayload))
// <script id="safe-comment" type="application/json">{"comment":"<\\/script><script>alert(\\"XSS\\")<\\/script>"}<\/script>

// 3. Экранирование атрибута ID
console.log(getElementSafeScript('user" onfocus="alert(1)', { ok: true }))
// <script id="user&quot; onfocus=&quot;alert(1)" type="application/json">{"ok":true}<\/script>

// 4. Симметричный раунд-трип восстановления данных на клиенте
document.body.innerHTML = getElementSafeScript('sync-data', { counter: 100 })
const restored = getHydrationData<{ counter: number }>('sync-data', { counter: 0 })
console.log(restored.counter) // 100
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};