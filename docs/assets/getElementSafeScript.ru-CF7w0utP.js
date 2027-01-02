import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementSafeScript - Генерация безопасного скрипта для гидратации`}),`
`,l.jsx(t.h1,{id:`getelementsafescript`,children:l.jsx(t.code,{children:`getElementSafeScript`})}),`
`,l.jsxs(t.p,{children:[`Генерирует безопасную строку HTML-элемента `,l.jsx(t.code,{children:`<script type="application/json">`}),`, предназначенную для гидратации данных (SSR-to-client), межпроцессной синхронизации состояния и безопасного встраивания сериализованных данных в DOM.`]}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Начало HTML-комментария`}),` — Экранирует `,l.jsx(t.code,{children:`<!--`}),` как `,l.jsx(t.code,{children:`\\u003c!--`}),`, чтобы сохранённый HTML-фрагмент не поглощал разметку после скрипта гидратации. Чтение JSON восстанавливает исходный текст.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Защита от XSS и инъекций закрывающего тега`}),` — Нейтрализует атаки на преждевременное закрытие скрипта, экранируя все варианты тега `,l.jsx(t.code,{children:`<\/script>`}),` в последовательность `,l.jsx(t.code,{children:`<\\\\/script>`}),` (включая разный регистр `,l.jsx(t.code,{children:`<\/Script>`}),`, хвостовые пробелы `,l.jsx(t.code,{children:`<\/script >`}),`, слеши `,l.jsx(t.code,{children:`<\/script/>`}),` и теги с атрибутами `,l.jsx(t.code,{children:`<\/script attr="...">`}),`), предотвращая переключение парсера HTML в режим обычного скрипта.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsxs(t.strong,{children:[`Надежное экранирование атрибута `,l.jsx(t.code,{children:`id`})]}),` — Использует утилиту `,l.jsx(t.code,{children:`encodeAttribute`}),` для полного экранирования специальных символов (`,l.jsx(t.code,{children:`"`}),`, `,l.jsx(t.code,{children:`<`}),`, `,l.jsx(t.code,{children:`>`}),`, `,l.jsx(t.code,{children:`&`}),`, `,l.jsx(t.code,{children:`'`}),`) в идентификаторе, исключая выход из атрибута и внедрение тегов.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Безопасная сериализация JSON`}),` — Корректно обрабатывает значения `,l.jsx(t.code,{children:`undefined`}),`, функции, символы и `,l.jsx(t.code,{children:`null`}),`, безопасно преобразуя их в `,l.jsx(t.code,{children:`'null'`}),` при сериализации в JSON.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Поддержка Юникода и эмодзи`}),` — Прозрачно сохраняет кириллицу, вьетнамскую диакритику, символы CJK и символы астральной плоскости Юникода (многобайтовые эмодзи и суррогатные пары) без искажений.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsxs(t.strong,{children:[`Симметричная интеграция с `,l.jsx(t.code,{children:`getHydrationData`})]}),` — Разработана как парная серверная часть к клиентской функции `,l.jsx(t.code,{children:`getHydrationData`}),`, обеспечивая целостное восстановление сложных структур состояния.`]}),`
`]}),`
`,l.jsxs(t.li,{children:[`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Изоморфность и производительность`}),` — Чистая функция со сложностью сериализации $O(n)$, не зависящая от наличия DOM и готовая к работе в Node.js, Nitro, Bun, Cloudflare Workers и браузере.`]}),`
`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string | number`}),` — Уникальный DOM-идентификатор тега скрипта. Специальные HTML-символы автоматически экранируются.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`data?: T`}),` — Данные для сериализации в JSON (`,l.jsx(t.code,{children:`<T = unknown>`}),`). Если данные опущены или равны `,l.jsx(t.code,{children:`undefined`}),`, записывается `,l.jsx(t.code,{children:`'null'`}),`.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`string`}),` — Готовая строка безопасного HTML-тега `,l.jsx(t.code,{children:`<script>`}),` для встраивания в SSR-разметку.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};