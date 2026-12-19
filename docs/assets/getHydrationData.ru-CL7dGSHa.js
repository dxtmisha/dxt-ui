import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getHydrationData - Извлечение данных гидратации из тега скрипта`}),`
`,l.jsx(n.h1,{id:`gethydrationdata`,children:l.jsx(n.code,{children:`getHydrationData`})}),`
`,l.jsxs(n.p,{children:[`Читает и разбирает JSON из DOM-элемента `,l.jsx(n.code,{children:`<script type="application/json">`}),`. Ожидаемый тип результата задаёт вызывающий код.`]}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность для SSR и изоморфизм`}),` — Защищена вызовом `,l.jsx(n.code,{children:`isDomRuntime()`}),`, что гарантирует безопасное выполнение в среде Server-Side Rendering (Node.js, Nitro, Bun, Cloudflare Workers): функция сразу возвращает `,l.jsx(n.code,{children:`defaultValue`}),` без обращения к глобальному объекту `,l.jsx(n.code,{children:`document`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Строгая проверка тега DOM`}),` — Проверяет имя тега найденного элемента (`,l.jsx(n.code,{children:`script.tagName === 'SCRIPT'`}),`), предотвращая случайное считывание данных из чужих элементов интерфейса (например, `,l.jsx(n.code,{children:`<div>`}),`, `,l.jsx(n.code,{children:`<input>`}),` с совпадающим ID).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Автоматическая очистка DOM (Lifecycle Cleanup)`}),` — По умолчанию (`,l.jsx(n.code,{children:`remove = true`}),`) удаляет тег `,l.jsx(n.code,{children:`<script>`}),` из DOM-дерева в блоке `,l.jsx(n.code,{children:`finally`}),` сразу после считывания, освобождая память браузера и исключая повторное чтение устаревших данных.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Централизованная диспетчеризация ошибок`}),` — Ошибки парсинга поврежденного JSON перехватываются и регистрируются в `,l.jsx(n.code,{children:`ErrorCenter`}),` под кодом `,l.jsx(n.code,{children:`group: 'hydration'`}),`, `,l.jsx(n.code,{children:`code: 'error'`}),`, предотвращая необработанные сбои (unhandled exceptions) приложения.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка строковых и числовых ID`}),` — Принимает идентификаторы типов `,l.jsx(n.code,{children:`string | number`}),`, сохраняя полную симметрию с серверной утилитой `,l.jsx(n.code,{children:`getElementSafeScript`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Гарантированный типобезопасный контракт`}),` — Всегда возвращает значение типа `,l.jsx(n.code,{children:`T`}),` (распарсенные данные либо значение по умолчанию `,l.jsx(n.code,{children:`defaultValue`}),`), исключая непредвиденные `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string | number`}),` — Уникальный атрибут ID целевого тега `,l.jsx(n.code,{children:`<script>`}),` в DOM.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`defaultValue: T`}),` — Значение по умолчанию, возвращаемое при отсутствии тега, несоответствии типа тега, выполнении на сервере или ошибке парсинга JSON.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`remove: boolean = true`}),` — Удалять ли элемент `,l.jsx(n.code,{children:`<script>`}),` из DOM после чтения.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`T`}),` — Десериализованный объект состояния или `,l.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};