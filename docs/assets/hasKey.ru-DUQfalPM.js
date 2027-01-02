import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/hasKey - Проверка наличия собственного ключа в объекте`}),`
`,l.jsx(t.h1,{id:`haskey`,children:l.jsx(t.code,{children:`hasKey`})}),`
`,l.jsx(t.p,{children:`Высокопроизводительная утилита-защитник типа (type guard), определяющая, является ли указанное свойство собственным свойством объекта или функции.`}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Защита от Prototype Pollution`}),` — Строго проверяет собственные свойства через нативный `,l.jsx(t.code,{children:`Object.hasOwn`}),`, исключая ложные срабатывания на свойства прототипа (`,l.jsx(t.code,{children:`toString`}),`, `,l.jsx(t.code,{children:`valueOf`}),`, `,l.jsx(t.code,{children:`constructor`}),`, `,l.jsx(t.code,{children:`__proto__`}),`, `,l.jsx(t.code,{children:`hasOwnProperty`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка словарей без прототипа`}),` — Полностью безопасна для объектов, созданных через `,l.jsx(t.code,{children:`Object.create(null)`}),`, у которых отсутствует метод `,l.jsx(t.code,{children:`hasOwnProperty`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасность при работе с примитивами`}),` — Никогда не выбрасывает исключений в рантайме при передаче `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, чисел, строк, булевых значений, символов или BigInt, корректно возвращая `,l.jsx(t.code,{children:`false`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка всех типов ключей`}),` — Работает со строковыми ключами, числовыми индексами, `,l.jsx(t.code,{children:`Symbol`}),`, а также Unicode/мультиязычными именами свойств.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Сужение типов в TypeScript`}),` — Служит предикатом типа `,l.jsx(t.code,{children:`object is T & Record<K, unknown>`}),`, позволяя безопасно обращаться к свойству без принудительного приведения типов.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Функции и сложные структуры`}),` — Корректно определяет пользовательские свойства на функциях, экземплярах классов, замороженных объектах (`,l.jsx(t.code,{children:`Object.freeze`}),`) и неперечислимых свойствах.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и безопасность для SSR`}),` — Чистая функция без побочных эффектов и зависимостей от глобальных объектов браузера или DOM.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`object: unknown`}),` — Проверяемый объект, функция или значение любого типа.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`key: K`}),` (`,l.jsx(t.code,{children:`K extends PropertyKey = PropertyKey`}),`) — Ключ свойства (`,l.jsx(t.code,{children:`string | number | symbol`}),`).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`boolean`}),` (`,l.jsx(t.code,{children:`object is T & Record<K, unknown>`}),`) — Возвращает `,l.jsx(t.code,{children:`true`}),`, если свойство существует и принадлежит непосредственно данному объекту (собственное свойство), иначе `,l.jsx(t.code,{children:`false`}),`. Выступает в роли TypeScript type guard.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { hasKey } from '@dxtmisha/functional-basic'

// 1. Базовая проверка свойств объекта
const user = { name: 'Алексей', age: 30 }
hasKey(user, 'name')                   // true
hasKey(user, 'email')                  // false

// 2. Защита от Prototype Pollution (унаследованные свойства возвращают false)
hasKey({}, 'toString')                 // false
hasKey({}, 'valueOf')                  // false
hasKey({}, 'constructor')              // false
hasKey({}, '__proto__')                // false

// Явно переопределенные собственные свойства возвращают true
hasKey({ toString: 'custom' }, 'toString') // true

// 3. Словари без прототипа (Object.create(null))
const dict = Object.create(null)
dict.item = 'значение'
hasKey(dict, 'item')                   // true
hasKey(dict, 'missing')                // false
hasKey(dict, 'toString')               // false

// 4. Безопасность при работе с null, undefined и примитивами
hasKey(null, 'foo')                    // false
hasKey(undefined, 'foo')               // false
hasKey(123, 'toString')                // false
hasKey('строка', 0)                    // false
hasKey(false, 'valueOf')               // false

// 5. Символьные ключи и числовые индексы массивов
const sym = Symbol('secret')
hasKey({ [sym]: 42 }, sym)             // true
hasKey(['a', 'b', 'c'], 0)             // true
hasKey(['a', 'b', 'c'], 10)            // false
hasKey(['a', 'b', 'c'], 'length')      // true

// 6. Неперечислимые свойства и замороженные объекты
const target = Object.freeze({ key: 'val' })
hasKey(target, 'key')                  // true

// 7. Сужение типов в TypeScript (Type Guard)
function processData(data: unknown) {
if (hasKey(data, 'title')) {
  // TypeScript автоматически сужает data, разрешая доступ к title
  console.log(data.title)
}
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};