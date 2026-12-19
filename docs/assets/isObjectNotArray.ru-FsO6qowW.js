import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isObjectNotArray - Проверка на строгий объект`}),`
`,l.jsx(n.h1,{id:`isobjectnotarray`,children:l.jsx(n.code,{children:`isObjectNotArray`})}),`
`,l.jsx(n.p,{children:`Высокопроизводительная утилита-защитник типа (type guard), определяющая, является ли переданное значение объектом, строго исключая при этом массивы JavaScript.`}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Строгое исключение массивов`}),` — Комбинирует `,l.jsx(n.code,{children:`isObject(value)`}),` с `,l.jsx(n.code,{children:`!isArray(value)`}),`, устраняя специфику JavaScript, при которой оператор `,l.jsx(n.code,{children:`typeof []`}),` возвращает `,l.jsx(n.code,{children:`'object'`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Широкая поддержка объектов`}),` — Точно распознает простые объекты (`,l.jsx(n.code,{children:`{}`}),`), словари без прототипа (`,l.jsx(n.code,{children:`Object.create(null)`}),`), экземпляры классов и встроенные объекты (`,l.jsx(n.code,{children:`Date`}),`, `,l.jsx(n.code,{children:`RegExp`}),`, `,l.jsx(n.code,{children:`Map`}),`, `,l.jsx(n.code,{children:`Set`}),`, `,l.jsx(n.code,{children:`Error`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Обработка массивоподобных структур и TypedArray`}),` — Корректно определяет массивоподобные объекты (такие как `,l.jsx(n.code,{children:`arguments`}),` или `,l.jsx(n.code,{children:`{ length: 2 }`}),`) и типизированные массивы (`,l.jsx(n.code,{children:`Uint8Array`}),`) как объекты, поскольку они не являются экземплярами нативного `,l.jsx(n.code,{children:`Array`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Корректность при работе с Proxy`}),` — В соответствии со спецификацией ECMAScript Proxy возвращает `,l.jsx(n.code,{children:`true`}),` для `,l.jsx(n.code,{children:`Proxy`}),` над объектами и `,l.jsx(n.code,{children:`false`}),` для `,l.jsx(n.code,{children:`Proxy`}),` над массивами.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Сужение типов в TypeScript`}),` — Сужает `,l.jsx(n.code,{children:`unknown`}),` до `,l.jsx(n.code,{children:`Record<string, unknown>`}),` и исключает изменяемые и `,l.jsx(n.code,{children:`readonly`}),`-массивы из известных объединений.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность к ложным и примитивным значениям`}),` — Возвращает `,l.jsx(n.code,{children:`false`}),` для `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`NaN`}),`, пустых строк, чисел, булевых значений, символов и функций.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и SSR`}),` — Чистая функция без побочных эффектов, не зависящая от окружения браузера или DOM.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — Проверяемое значение.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Возвращает `,l.jsx(n.code,{children:`true`}),` для объектов за исключением массивов и `,l.jsx(n.code,{children:`null`}),`. Предикат сохраняет известные типы объектов.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};