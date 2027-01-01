import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isApiSuccess - Проверка успешности ответа API`}),`
`,c.jsx(t.h1,{id:`isapisuccess`,children:c.jsx(t.code,{children:`isApiSuccess`})}),`
`,c.jsx(t.p,{children:`Проверяет, является ли ответ API успешным.`}),`
`,c.jsx(t.p,{children:`Проверка выполняется по следующим правилам с учетом строгого приоритета:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Если данные являются массивом, это считается успехом (`,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Если данные не переданы (`,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`) или не являются объектом, возвращается `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритет явных ошибок:`}),` Если присутствуют флаги `,c.jsx(t.code,{children:`success === false`}),`, `,c.jsx(t.code,{children:`status === 'error'`}),`, `,c.jsx(t.code,{children:`status === 'warning'`}),` или объект `,c.jsx(t.code,{children:`errorObject`}),`, функция возвращает `,c.jsx(t.code,{children:`false`}),` (даже если HTTP-статус равен 200).`]}),`
`,c.jsxs(t.li,{children:[`Если указаны явные флаги успеха `,c.jsx(t.code,{children:`status === 'success'`}),` или `,c.jsx(t.code,{children:`success === true`}),`, возвращается `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если присутствует объект `,c.jsx(t.code,{children:`statusObject`}),`, успех определяется кодом HTTP-статуса (диапазон 2xx: от 200 до 299).`]}),`
`,c.jsxs(t.li,{children:[`Если ни одно из статусных полей не присутствует в объекте, успех определяется глобальным статусом API (`,c.jsx(t.code,{children:`Api.getStatus().getStatus()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | ApiData<T> (T = unknown)`}),` — проверяемое значение или обёртка ответа API.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если ответ успешен, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isApiSuccess } from '@dxtmisha/functional-basic'

// Массивы и явный успех
console.log(isApiSuccess([])) // true
console.log(isApiSuccess({ status: 'success' })) // true
console.log(isApiSuccess({ success: true })) // true

// Успешный HTTP-статус 2xx в statusObject
console.log(isApiSuccess({ statusObject: { status: 200 } })) // true

// Приоритет ошибки над кодом HTTP 200
console.log(isApiSuccess({ success: false, statusObject: { status: 200 } })) // false
console.log(isApiSuccess({ status: 'error', statusObject: { status: 200 } })) // false

// Некорректные значения
console.log(isApiSuccess(null)) // false
console.log(isApiSuccess(undefined)) // false
`})}),`
`,c.jsxs(t.p,{children:[`Числовые строки HTTP-статуса преобразуются через `,c.jsx(t.code,{children:`Number()`}),`. Наличие ключа `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`success`}),` или `,c.jsx(t.code,{children:`statusObject`}),`, даже со значением `,c.jsx(t.code,{children:`undefined`}),`, отключает fallback к текущему статусу `,c.jsx(t.code,{children:`Api`}),`. Локальный `,c.jsx(t.code,{children:`statusObject.status`}),` проверяется независимо от этого глобального статуса. Массивы считаются успешными по отдельному контракту этой функции.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};