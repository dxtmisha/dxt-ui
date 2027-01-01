import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toString - Преобразование значения в строку`}),`
`,l.jsx(t.h1,{id:`tostring`,children:l.jsx(t.code,{children:`toString`})}),`
`,l.jsxs(t.p,{children:[`Утилита для безопасного преобразования любого значения в строку. Возвращает пустую строку `,l.jsx(t.code,{children:`''`}),`, если переданное значение равно `,l.jsx(t.code,{children:`null`}),` или `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsxs(t.p,{children:[`В отличие от наивных подходов (например, `,l.jsx(t.code,{children:`value || ''`}),` или шаблонных строк `,l.jsx(t.code,{children:"${value}"}),`):`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Falsy-значения (`,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`-0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`0n`}),`) корректно сохраняются и превращаются в `,l.jsx(t.code,{children:`'0'`}),`, `,l.jsx(t.code,{children:`'false'`}),`, а не заменяются на пустую строку.`]}),`
`,l.jsxs(t.li,{children:[`Символы (`,l.jsx(t.code,{children:`Symbol(...)`}),`) безопасно преобразуются в `,l.jsx(t.code,{children:`'Symbol(...)'`}),` без выбрасывания исключения `,l.jsx(t.code,{children:`TypeError`}),` (в отличие от конкатенации `,l.jsx(t.code,{children:`value + ''`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`null`}),` и `,l.jsx(t.code,{children:`undefined`}),` безопасно превращаются в `,l.jsx(t.code,{children:`''`}),` без ошибок.`]}),`
`,l.jsxs(t.li,{children:[`Поддерживает пользовательские методы `,l.jsx(t.code,{children:`toString()`}),` и `,l.jsx(t.code,{children:`Symbol.toPrimitive`}),` у объектов.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: T`}),` — Значение для преобразования.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`string`}),` — Строковое представление значения либо пустая строка для `,l.jsx(t.code,{children:`null`}),` / `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toString } from '@dxtmisha/functional-basic'

// Базовые строки и примитивы
toString('Привет')             // 'Привет'
toString(123)                  // '123'
toString(true)                 // 'true'

// Корректная обработка falsy-значений (не заменяются на пустую строку)
toString(0)                    // '0'
toString(-0)                   // '0'
toString(false)                // 'false'
toString(0n)                   // '0'

// Nullish-значения
toString(null)                 // ''
toString(undefined)            // ''

// Символы (не вызывают TypeError)
toString(Symbol('id'))         // 'Symbol(id)'

// Массивы и объекты
toString([1, 2, 3])            // '1,2,3'
toString([])                   // ''
toString({ a: 1 })             // '[object Object]'
toString({ toString: () => 'custom' }) // 'custom'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};