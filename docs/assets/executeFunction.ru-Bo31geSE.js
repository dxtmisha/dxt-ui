import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/executeFunction - Выполнить функцию или вернуть значение`}),`
`,l.jsx(n.h1,{id:`executefunction`,children:l.jsx(n.code,{children:`executeFunction`})}),`
`,l.jsx(n.p,{children:`Базовая изоморфная утилита, которая вызывает переданное значение, если оно является функцией, либо возвращает его без изменений, если передан статический литерал или объект.`}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Разрешение полиморфных значений`}),` — Позволяет единообразно работать со значениями, которые могут быть заданы как статически, так и динамически через функцию (`,l.jsx(n.code,{children:`T | (() => T)`}),`), избавляя от ручных проверок `,l.jsx(n.code,{children:`typeof value === 'function'`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Проброс произвольных аргументов`}),` — Поддерживает передачу любого количества типизированных аргументов (`,l.jsx(n.code,{children:`...args: Args`}),`) в функцию обратного вызова со строгим выводом типов TypeScript без явных приведений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Сохранение невызываемых типов`}),` — Гарантированно возвращает примитивы (включая `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`""`}),`, `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`), объекты, массивы, Map, Set и экземпляры классов по исходной ссылке, если они не являются вызываемыми функциями.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Одноуровневое выполнение`}),` — Если функция возвращает другую функцию, выполняется только внешняя функция, что гарантирует детерминированное поведение без неконтролируемой рекурсии.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и безопасность для SSR`}),` — Чистая функция с накладными расходами $O(1)$, не имеющая внешних зависимостей и работающая одинаково стабильно в Node.js, Nitro, Bun, Cloudflare Workers и браузере.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: T | ((...args: Args) => T)`}),` — Значение для обработки. Может быть литералом, объектом или вызываемой функцией, возвращающей тип `,l.jsx(n.code,{children:`T`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`...args: Args`}),` — Аргументы, передаваемые в функцию, если переданный `,l.jsx(n.code,{children:`callback`}),` является функцией.`]}),`
`]}),`
`,l.jsx(n.p,{children:`Для колбэка с типизированными параметрами дайте TypeScript вывести оба параметра типа или явно укажите тип результата и кортеж аргументов.`}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`T`}),` — Результат выполнения функции или само исходное значение.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { executeFunction } from '@dxtmisha/functional-basic'

// 1. Статические значения и примитивы
console.log(executeFunction('Привет')) // 'Привет'
console.log(executeFunction(42))       // 42
console.log(executeFunction(false))    // false

const config = { theme: 'dark' }
console.log(executeFunction(config) === config) // true (та же ссылка)

// 2. Функция без аргументов (ленивое вычисление)
const computeExpensiveDefault = () => 100 * 2
console.log(executeFunction(computeExpensiveDefault)) // 200

// 3. Функция с пробросом параметров
const formatGreeting = (name: string, role: string) => \`\${role} \${name}\`
console.log(executeFunction(formatGreeting, 'Алиса', 'Инженер')) // 'Инженер Алиса'

// 4. Унификация полиморфных пропсов компонентов (значение или геттер)
function resolveProp<T>(prop: T | (() => T)): T {
return executeFunction(prop)
}
console.log(resolveProp('статический заголовок')) // 'статический заголовок'
console.log(resolveProp(() => 'динамический заголовок')) // 'динамический заголовок'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};