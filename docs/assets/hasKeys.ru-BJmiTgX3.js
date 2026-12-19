import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/hasKeys - Проверка наличия собственных свойств в объекте`}),`
`,l.jsx(n.h1,{id:`haskeys`,children:l.jsx(n.code,{children:`hasKeys`})}),`
`,l.jsx(n.p,{children:`Утилита-предикат типа (type guard), проверяющая, содержит ли объект или функция хотя бы одно собственное перечисляемое строковое свойство. Символьные, неперечисляемые и унаследованные свойства не учитываются.`}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Ранний выход (Short-circuit)`}),` — Прекращает итерацию при нахождении первого собственного перечисляемого строкового свойства, избегая создания промежуточного массива `,l.jsx(n.code,{children:`Object.keys()`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Только собственные свойства`}),` — Проверяет свойства через `,l.jsx(n.code,{children:`Object.hasOwn`}),`, исключая унаследованные. Перечисляемое собственное свойство с именем `,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),` или `,l.jsx(n.code,{children:`constructor`}),` учитывается на общих основаниях.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка словарей без прототипа`}),` — Корректно и безопасно работает с объектами `,l.jsx(n.code,{children:`Object.create(null)`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность для примитивов`}),` — Возвращает `,l.jsx(n.code,{children:`false`}),` при передаче `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, чисел, строк или других примитивов без выбрасывания исключений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Сужение типов в TypeScript`}),` — Выступает предикатом типа `,l.jsx(n.code,{children:`object is T`}),`, сужая тип `,l.jsx(n.code,{children:`unknown`}),` до непустого объекта.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность для SSR`}),` — Чистая функция без зависимостей от DOM и глобальных объектов браузера.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`object: unknown`}),` — Проверяемый объект или значение любого типа.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`boolean`}),` (`,l.jsx(n.code,{children:`object is T`}),`) — Возвращает `,l.jsx(n.code,{children:`true`}),`, если у объекта или функции есть хотя бы одно собственное перечисляемое строковое свойство, иначе `,l.jsx(n.code,{children:`false`}),`. Функция без пользовательских перечисляемых свойств и пустой массив возвращают `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { hasKeys } from '@dxtmisha/functional-basic'

// 1. Базовые объекты
hasKeys({ name: 'Alice' }) // true
hasKeys({})                // false

// 2. Свойства с falsy-значениями
hasKeys({ count: 0 })      // true
hasKeys({ flag: false })   // true
hasKeys({ text: '' })      // true

// 3. Защита от свойств прототипа
hasKeys({})                // false (toString, valueOf не учитываются)

// 4. Безопасность примитивов и nullish-значений
hasKeys(null)              // false
hasKeys(undefined)         // false
hasKeys('hello')           // false
hasKeys(123)               // false
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};