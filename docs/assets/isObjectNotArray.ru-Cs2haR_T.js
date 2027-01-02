import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isObjectNotArray - Проверка на строгий объект`}),`
`,l.jsx(t.h1,{id:`isobjectnotarray`,children:l.jsx(t.code,{children:`isObjectNotArray`})}),`
`,l.jsx(t.p,{children:`Высокопроизводительная утилита-защитник типа (type guard), определяющая, является ли переданное значение объектом, строго исключая при этом массивы JavaScript.`}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Строгое исключение массивов`}),` — Комбинирует `,l.jsx(t.code,{children:`isObject(value)`}),` с `,l.jsx(t.code,{children:`!isArray(value)`}),`, устраняя специфику JavaScript, при которой оператор `,l.jsx(t.code,{children:`typeof []`}),` возвращает `,l.jsx(t.code,{children:`'object'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Широкая поддержка объектов`}),` — Точно распознает простые объекты (`,l.jsx(t.code,{children:`{}`}),`), словари без прототипа (`,l.jsx(t.code,{children:`Object.create(null)`}),`), экземпляры классов и встроенные объекты (`,l.jsx(t.code,{children:`Date`}),`, `,l.jsx(t.code,{children:`RegExp`}),`, `,l.jsx(t.code,{children:`Map`}),`, `,l.jsx(t.code,{children:`Set`}),`, `,l.jsx(t.code,{children:`Error`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Обработка массивоподобных структур и TypedArray`}),` — Корректно определяет массивоподобные объекты (такие как `,l.jsx(t.code,{children:`arguments`}),` или `,l.jsx(t.code,{children:`{ length: 2 }`}),`) и типизированные массивы (`,l.jsx(t.code,{children:`Uint8Array`}),`) как объекты, поскольку они не являются экземплярами нативного `,l.jsx(t.code,{children:`Array`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Корректность при работе с Proxy`}),` — В соответствии со спецификацией ECMAScript Proxy возвращает `,l.jsx(t.code,{children:`true`}),` для `,l.jsx(t.code,{children:`Proxy`}),` над объектами и `,l.jsx(t.code,{children:`false`}),` для `,l.jsx(t.code,{children:`Proxy`}),` над массивами.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Сужение типов в TypeScript`}),` — Сужает `,l.jsx(t.code,{children:`unknown`}),` до `,l.jsx(t.code,{children:`Record<string, unknown>`}),` и исключает изменяемые и `,l.jsx(t.code,{children:`readonly`}),`-массивы из известных объединений.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасность к ложным и примитивным значениям`}),` — Возвращает `,l.jsx(t.code,{children:`false`}),` для `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`NaN`}),`, пустых строк, чисел, булевых значений, символов и функций.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и SSR`}),` — Чистая функция без побочных эффектов, не зависящая от окружения браузера или DOM.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Проверяемое значение.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Возвращает `,l.jsx(t.code,{children:`true`}),` для объектов за исключением массивов и `,l.jsx(t.code,{children:`null`}),`. Предикат сохраняет известные типы объектов.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { isObjectNotArray } from '@dxtmisha/functional-basic'

// 1. Простые объекты и словари без прототипа
isObjectNotArray({ id: 1, name: 'Алексей' }) // true
isObjectNotArray(Object.create(null))        // true

// 2. Экземпляры классов и встроенные объекты
class User {}
isObjectNotArray(new User())                 // true
isObjectNotArray(new Date())                 // true
isObjectNotArray(new Map())                  // true
isObjectNotArray(/regex/)                    // true

// 3. Строгое исключение массивов (массивы возвращают false)
isObjectNotArray([])                         // false
isObjectNotArray([1, 2, 3])                  // false
isObjectNotArray(new Array(5))               // false

// 4. Примитивы, nullish и ложные значения
isObjectNotArray(null)                       // false
isObjectNotArray(undefined)                  // false
isObjectNotArray(0)                          // false
isObjectNotArray(false)                      // false
isObjectNotArray('')                         // false
isObjectNotArray('строка')                   // false
isObjectNotArray(123)                        // false

// 5. Функции исключаются
isObjectNotArray(() => {})                   // false
isObjectNotArray(function named() {})        // false
isObjectNotArray(User)                       // false

// 6. Сужение типов в TypeScript (Type Guard)
function processItem(item: string | number[] | { title: string }) {
if (isObjectNotArray(item)) {
  // TypeScript сужает item до { title: string }
  console.log(item.title)
}
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};