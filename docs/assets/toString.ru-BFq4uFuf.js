import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toString - Преобразование значения в строку`}),`
`,l.jsx(n.h1,{id:`tostring`,children:l.jsx(n.code,{children:`toString`})}),`
`,l.jsxs(n.p,{children:[`Утилита для безопасного преобразования любого значения в строку. Возвращает пустую строку `,l.jsx(n.code,{children:`''`}),`, если переданное значение равно `,l.jsx(n.code,{children:`null`}),` или `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`,l.jsxs(n.p,{children:[`В отличие от наивных подходов (например, `,l.jsx(n.code,{children:`value || ''`}),` или шаблонных строк `,l.jsx(n.code,{children:"${value}"}),`):`]}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`Falsy-значения (`,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`-0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`0n`}),`) корректно сохраняются и превращаются в `,l.jsx(n.code,{children:`'0'`}),`, `,l.jsx(n.code,{children:`'false'`}),`, а не заменяются на пустую строку.`]}),`
`,l.jsxs(n.li,{children:[`Символы (`,l.jsx(n.code,{children:`Symbol(...)`}),`) безопасно преобразуются в `,l.jsx(n.code,{children:`'Symbol(...)'`}),` без выбрасывания исключения `,l.jsx(n.code,{children:`TypeError`}),` (в отличие от конкатенации `,l.jsx(n.code,{children:`value + ''`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`null`}),` и `,l.jsx(n.code,{children:`undefined`}),` безопасно превращаются в `,l.jsx(n.code,{children:`''`}),` без ошибок.`]}),`
`,l.jsxs(n.li,{children:[`Поддерживает пользовательские методы `,l.jsx(n.code,{children:`toString()`}),` и `,l.jsx(n.code,{children:`Symbol.toPrimitive`}),` у объектов.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: T`}),` — Значение для преобразования.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`string`}),` — Строковое представление значения либо пустая строка для `,l.jsx(n.code,{children:`null`}),` / `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};