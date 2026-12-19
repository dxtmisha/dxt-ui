import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/hasKey - Проверка наличия собственного ключа в объекте`}),`
`,l.jsx(n.h1,{id:`haskey`,children:l.jsx(n.code,{children:`hasKey`})}),`
`,l.jsx(n.p,{children:`Высокопроизводительная утилита-защитник типа (type guard), определяющая, является ли указанное свойство собственным свойством объекта или функции.`}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Защита от Prototype Pollution`}),` — Строго проверяет собственные свойства через нативный `,l.jsx(n.code,{children:`Object.hasOwn`}),`, исключая ложные срабатывания на свойства прототипа (`,l.jsx(n.code,{children:`toString`}),`, `,l.jsx(n.code,{children:`valueOf`}),`, `,l.jsx(n.code,{children:`constructor`}),`, `,l.jsx(n.code,{children:`__proto__`}),`, `,l.jsx(n.code,{children:`hasOwnProperty`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка словарей без прототипа`}),` — Полностью безопасна для объектов, созданных через `,l.jsx(n.code,{children:`Object.create(null)`}),`, у которых отсутствует метод `,l.jsx(n.code,{children:`hasOwnProperty`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность при работе с примитивами`}),` — Никогда не выбрасывает исключений в рантайме при передаче `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, чисел, строк, булевых значений, символов или BigInt, корректно возвращая `,l.jsx(n.code,{children:`false`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка всех типов ключей`}),` — Работает со строковыми ключами, числовыми индексами, `,l.jsx(n.code,{children:`Symbol`}),`, а также Unicode/мультиязычными именами свойств.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Сужение типов в TypeScript`}),` — Служит предикатом типа `,l.jsx(n.code,{children:`object is T & Record<K, unknown>`}),`, позволяя безопасно обращаться к свойству без принудительного приведения типов.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Функции и сложные структуры`}),` — Корректно определяет пользовательские свойства на функциях, экземплярах классов, замороженных объектах (`,l.jsx(n.code,{children:`Object.freeze`}),`) и неперечислимых свойствах.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и безопасность для SSR`}),` — Чистая функция без побочных эффектов и зависимостей от глобальных объектов браузера или DOM.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`object: unknown`}),` — Проверяемый объект, функция или значение любого типа.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`key: K`}),` (`,l.jsx(n.code,{children:`K extends PropertyKey = PropertyKey`}),`) — Ключ свойства (`,l.jsx(n.code,{children:`string | number | symbol`}),`).`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`boolean`}),` (`,l.jsx(n.code,{children:`object is T & Record<K, unknown>`}),`) — Возвращает `,l.jsx(n.code,{children:`true`}),`, если свойство существует и принадлежит непосредственно данному объекту (собственное свойство), иначе `,l.jsx(n.code,{children:`false`}),`. Выступает в роли TypeScript type guard.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};