import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/executeFunction - Выполнить функцию или вернуть значение`}),`
`,l.jsx(t.h1,{id:`executefunction`,children:l.jsx(t.code,{children:`executeFunction`})}),`
`,l.jsx(t.p,{children:`Базовая изоморфная утилита, которая вызывает переданное значение, если оно является функцией, либо возвращает его без изменений, если передан статический литерал или объект.`}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Разрешение полиморфных значений`}),` — Позволяет единообразно работать со значениями, которые могут быть заданы как статически, так и динамически через функцию (`,l.jsx(t.code,{children:`T | (() => T)`}),`), избавляя от ручных проверок `,l.jsx(t.code,{children:`typeof value === 'function'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Проброс произвольных аргументов`}),` — Поддерживает передачу любого количества типизированных аргументов (`,l.jsx(t.code,{children:`...args: Args`}),`) в функцию обратного вызова со строгим выводом типов TypeScript без явных приведений.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Сохранение невызываемых типов`}),` — Гарантированно возвращает примитивы (включая `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`""`}),`, `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`), объекты, массивы, Map, Set и экземпляры классов по исходной ссылке, если они не являются вызываемыми функциями.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Одноуровневое выполнение`}),` — Если функция возвращает другую функцию, выполняется только внешняя функция, что гарантирует детерминированное поведение без неконтролируемой рекурсии.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и безопасность для SSR`}),` — Чистая функция с накладными расходами $O(1)$, не имеющая внешних зависимостей и работающая одинаково стабильно в Node.js, Nitro, Bun, Cloudflare Workers и браузере.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: T | ((...args: Args) => T)`}),` — Значение для обработки. Может быть литералом, объектом или вызываемой функцией, возвращающей тип `,l.jsx(t.code,{children:`T`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`...args: Args`}),` — Аргументы, передаваемые в функцию, если переданный `,l.jsx(t.code,{children:`callback`}),` является функцией.`]}),`
`]}),`
`,l.jsx(t.p,{children:`Для колбэка с типизированными параметрами дайте TypeScript вывести оба параметра типа или явно укажите тип результата и кортеж аргументов.`}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`T`}),` — Результат выполнения функции или само исходное значение.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};