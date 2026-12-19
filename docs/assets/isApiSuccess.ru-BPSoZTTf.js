import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isApiSuccess - Проверка успешности ответа API`}),`
`,c.jsx(n.h1,{id:`isapisuccess`,children:c.jsx(n.code,{children:`isApiSuccess`})}),`
`,c.jsx(n.p,{children:`Проверяет, является ли ответ API успешным.`}),`
`,c.jsx(n.p,{children:`Проверка выполняется по следующим правилам с учетом строгого приоритета:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Если данные являются массивом, это считается успехом (`,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Если данные не переданы (`,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`) или не являются объектом, возвращается `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритет явных ошибок:`}),` Если присутствуют флаги `,c.jsx(n.code,{children:`success === false`}),`, `,c.jsx(n.code,{children:`status === 'error'`}),`, `,c.jsx(n.code,{children:`status === 'warning'`}),` или объект `,c.jsx(n.code,{children:`errorObject`}),`, функция возвращает `,c.jsx(n.code,{children:`false`}),` (даже если HTTP-статус равен 200).`]}),`
`,c.jsxs(n.li,{children:[`Если указаны явные флаги успеха `,c.jsx(n.code,{children:`status === 'success'`}),` или `,c.jsx(n.code,{children:`success === true`}),`, возвращается `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если присутствует объект `,c.jsx(n.code,{children:`statusObject`}),`, успех определяется кодом HTTP-статуса (диапазон 2xx: от 200 до 299).`]}),`
`,c.jsxs(n.li,{children:[`Если ни одно из статусных полей не присутствует в объекте, успех определяется глобальным статусом API (`,c.jsx(n.code,{children:`Api.getStatus().getStatus()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | ApiData<T> (T = unknown)`}),` — проверяемое значение или обёртка ответа API.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если ответ успешен, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isApiSuccess } from '@dxtmisha/functional-basic'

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
`,c.jsxs(n.p,{children:[`Числовые строки HTTP-статуса преобразуются через `,c.jsx(n.code,{children:`Number()`}),`. Наличие ключа `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`success`}),` или `,c.jsx(n.code,{children:`statusObject`}),`, даже со значением `,c.jsx(n.code,{children:`undefined`}),`, отключает fallback к текущему статусу `,c.jsx(n.code,{children:`Api`}),`. Локальный `,c.jsx(n.code,{children:`statusObject.status`}),` проверяется независимо от этого глобального статуса. Массивы считаются успешными по отдельному контракту этой функции.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};