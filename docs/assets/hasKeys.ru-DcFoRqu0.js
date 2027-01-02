import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/hasKeys - Проверка наличия собственных свойств в объекте`}),`
`,l.jsx(t.h1,{id:`haskeys`,children:l.jsx(t.code,{children:`hasKeys`})}),`
`,l.jsx(t.p,{children:`Утилита-предикат типа (type guard), проверяющая, содержит ли объект или функция хотя бы одно собственное перечисляемое строковое свойство. Символьные, неперечисляемые и унаследованные свойства не учитываются.`}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Ранний выход (Short-circuit)`}),` — Прекращает итерацию при нахождении первого собственного перечисляемого строкового свойства, избегая создания промежуточного массива `,l.jsx(t.code,{children:`Object.keys()`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Только собственные свойства`}),` — Проверяет свойства через `,l.jsx(t.code,{children:`Object.hasOwn`}),`, исключая унаследованные. Перечисляемое собственное свойство с именем `,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),` или `,l.jsx(t.code,{children:`constructor`}),` учитывается на общих основаниях.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка словарей без прототипа`}),` — Корректно и безопасно работает с объектами `,l.jsx(t.code,{children:`Object.create(null)`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасность для примитивов`}),` — Возвращает `,l.jsx(t.code,{children:`false`}),` при передаче `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, чисел, строк или других примитивов без выбрасывания исключений.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Сужение типов в TypeScript`}),` — Выступает предикатом типа `,l.jsx(t.code,{children:`object is T`}),`, сужая тип `,l.jsx(t.code,{children:`unknown`}),` до непустого объекта.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность для SSR`}),` — Чистая функция без зависимостей от DOM и глобальных объектов браузера.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`object: unknown`}),` — Проверяемый объект или значение любого типа.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`boolean`}),` (`,l.jsx(t.code,{children:`object is T`}),`) — Возвращает `,l.jsx(t.code,{children:`true`}),`, если у объекта или функции есть хотя бы одно собственное перечисляемое строковое свойство, иначе `,l.jsx(t.code,{children:`false`}),`. Функция без пользовательских перечисляемых свойств и пустой массив возвращают `,l.jsx(t.code,{children:`false`}),`.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};