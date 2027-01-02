import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getHydrationData - Извлечение данных гидратации из тега скрипта`}),`
`,l.jsx(t.h1,{id:`gethydrationdata`,children:l.jsx(t.code,{children:`getHydrationData`})}),`
`,l.jsxs(t.p,{children:[`Читает и разбирает JSON из DOM-элемента `,l.jsx(t.code,{children:`<script type="application/json">`}),`. Ожидаемый тип результата задаёт вызывающий код.`]}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасность для SSR и изоморфизм`}),` — Защищена вызовом `,l.jsx(t.code,{children:`isDomRuntime()`}),`, что гарантирует безопасное выполнение в среде Server-Side Rendering (Node.js, Nitro, Bun, Cloudflare Workers): функция сразу возвращает `,l.jsx(t.code,{children:`defaultValue`}),` без обращения к глобальному объекту `,l.jsx(t.code,{children:`document`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Строгая проверка тега DOM`}),` — Проверяет имя тега найденного элемента (`,l.jsx(t.code,{children:`script.tagName === 'SCRIPT'`}),`), предотвращая случайное считывание данных из чужих элементов интерфейса (например, `,l.jsx(t.code,{children:`<div>`}),`, `,l.jsx(t.code,{children:`<input>`}),` с совпадающим ID).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Автоматическая очистка DOM (Lifecycle Cleanup)`}),` — По умолчанию (`,l.jsx(t.code,{children:`remove = true`}),`) удаляет тег `,l.jsx(t.code,{children:`<script>`}),` из DOM-дерева в блоке `,l.jsx(t.code,{children:`finally`}),` сразу после считывания, освобождая память браузера и исключая повторное чтение устаревших данных.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Централизованная диспетчеризация ошибок`}),` — Ошибки парсинга поврежденного JSON перехватываются и регистрируются в `,l.jsx(t.code,{children:`ErrorCenter`}),` под кодом `,l.jsx(t.code,{children:`group: 'hydration'`}),`, `,l.jsx(t.code,{children:`code: 'error'`}),`, предотвращая необработанные сбои (unhandled exceptions) приложения.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка строковых и числовых ID`}),` — Принимает идентификаторы типов `,l.jsx(t.code,{children:`string | number`}),`, сохраняя полную симметрию с серверной утилитой `,l.jsx(t.code,{children:`getElementSafeScript`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Гарантированный типобезопасный контракт`}),` — Всегда возвращает значение типа `,l.jsx(t.code,{children:`T`}),` (распарсенные данные либо значение по умолчанию `,l.jsx(t.code,{children:`defaultValue`}),`), исключая непредвиденные `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string | number`}),` — Уникальный атрибут ID целевого тега `,l.jsx(t.code,{children:`<script>`}),` в DOM.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue: T`}),` — Значение по умолчанию, возвращаемое при отсутствии тега, несоответствии типа тега, выполнении на сервере или ошибке парсинга JSON.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`remove: boolean = true`}),` — Удалять ли элемент `,l.jsx(t.code,{children:`<script>`}),` из DOM после чтения.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`T`}),` — Десериализованный объект состояния или `,l.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getHydrationData, getElementSafeScript } from '@dxtmisha/functional-basic'

// 1. Базовая клиентская гидратация
// Предположим, сервер встроил разметку:
// <script id="app-config" type="application/json">{"theme":"dark","version":2}<\/script>

interface AppConfig {
theme: string
version: number
}

const config = getHydrationData<AppConfig>('app-config', {
theme: 'light',
version: 1
})
console.log(config.theme) // 'dark'
// Элемент <script id="app-config"> теперь автоматически удален из DOM

// 2. Сохранение тега в DOM (remove = false)
const preserved = getHydrationData('static-data', { active: false }, false)
console.log(preserved)
// Тег <script id="static-data"> остается в DOM

// 3. Безопасный возврат значения по умолчанию при отсутствии тега
const fallback = getHydrationData('missing-id', { status: 'idle' })
console.log(fallback) // { status: 'idle' }

// 4. Симметричный раунд-трип с getElementSafeScript
document.body.innerHTML = getElementSafeScript('sync-token', { token: 'xyz123' })
const credentials = getHydrationData('sync-token', { token: '' })
console.log(credentials.token) // 'xyz123'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};