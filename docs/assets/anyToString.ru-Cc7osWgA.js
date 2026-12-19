import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/anyToString - Преобразование значения в строку`}),`
`,l.jsx(n.h1,{id:`anytostring`,children:l.jsx(n.code,{children:`anyToString`})}),`
`,l.jsx(n.p,{children:`Утилита для безопасного приведения любого входного значения к строковому типу в соответствии с детерминированными правилами преобразования.`}),`
`,l.jsx(n.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность и отказоустойчивость`}),`: Никогда не выбрасывает ошибок при `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, циклических ссылках в объектах, `,l.jsx(n.code,{children:`Symbol`}),` или `,l.jsx(n.code,{children:`BigInt`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Настраиваемая сериализация Boolean`}),`: По умолчанию преобразует `,l.jsx(n.code,{children:`true`}),` в `,l.jsx(n.code,{children:`'1'`}),`, а `,l.jsx(n.code,{children:`false`}),` — в `,l.jsx(n.code,{children:`'0'`}),` для атрибутов HTML-форм и query-параметров, либо возвращает `,l.jsx(n.code,{children:`'true'`}),` и `,l.jsx(n.code,{children:`'false'`}),` при `,l.jsx(n.code,{children:`isBooleanString: true`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Гибкая сериализация массивов`}),`: По умолчанию объединяет плоские массивы примитивов через запятую, либо сериализует в JSON при наличии вложенных объектов или при отключении `,l.jsx(n.code,{children:`isArrayString`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Защита от циклических ссылок`}),`: Безопасно переключается на `,l.jsx(n.code,{children:`String()`}),` или `,l.jsx(n.code,{children:`Object.prototype.toString`}),`, если `,l.jsx(n.code,{children:`JSON.stringify`}),` падает из-за циклических ссылок.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и безопасность для SSR`}),`: Чистая функциональная реализация без зависимостей от глобальных объектов браузера и DOM API.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: V`}),` — (Опционально) Значение для преобразования.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`options: AnyToStringOptions = {}`}),` — (Опционально) Объект опций:`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isArrayString?: boolean`}),` — Если `,l.jsx(n.code,{children:`true`}),`, плоские массивы без объектов склеиваются через запятую; если `,l.jsx(n.code,{children:`false`}),`, сериализуются в JSON-строку (по умолчанию `,l.jsx(n.code,{children:`true`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isBooleanString?: boolean`}),` — Если `,l.jsx(n.code,{children:`true`}),`, логические значения возвращают `,l.jsx(n.code,{children:`'true'`}),` или `,l.jsx(n.code,{children:`'false'`}),`; если `,l.jsx(n.code,{children:`false`}),` — `,l.jsx(n.code,{children:`'1'`}),` или `,l.jsx(n.code,{children:`'0'`}),` (по умолчанию `,l.jsx(n.code,{children:`false`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`trim?: boolean`}),` — Если `,l.jsx(n.code,{children:`true`}),`, результирующая строка будет обрезана от пробельных символов (применяется к строковым значениям, по умолчанию `,l.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Правила преобразования:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Строки`}),`: Возвращаются как есть (с обрезкой пробелов, если `,l.jsx(n.code,{children:`trim = true`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Пустые значения`}),`: `,l.jsx(n.code,{children:`null`}),` и `,l.jsx(n.code,{children:`undefined`}),` возвращают пустую строку `,l.jsx(n.code,{children:`''`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Массивы`}),`: Если `,l.jsx(n.code,{children:`isArrayString = true`}),` и массив не содержит объектов, элементы объединяются через запятую. В остальных случаях сериализуются в JSON.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Объекты`}),`: Преобразуются в JSON через `,l.jsx(n.code,{children:`JSON.stringify`}),`. При циклических ссылках или ошибках сериализации возвращается `,l.jsx(n.code,{children:`String()`}),` или `,l.jsx(n.code,{children:`Object.prototype.toString`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Логические значения`}),`: По умолчанию (`,l.jsx(n.code,{children:`isBooleanString = false`}),`) `,l.jsx(n.code,{children:`true`}),` преобразуется в `,l.jsx(n.code,{children:`'1'`}),`, `,l.jsx(n.code,{children:`false`}),` — в `,l.jsx(n.code,{children:`'0'`}),`. Если `,l.jsx(n.code,{children:`isBooleanString = true`}),`, возвращается `,l.jsx(n.code,{children:`'true'`}),` или `,l.jsx(n.code,{children:`'false'`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Прочие типы`}),`: Числа, BigInt, Symbol, функции и др. преобразуются через `,l.jsx(n.code,{children:`.toString()`}),`.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`string`}),` — Строковое представление переданного значения.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { anyToString } from '@dxtmisha/functional-basic'

// 1. Строки и обрезка пробелов
anyToString('  Hello  ')                          // 'Hello'
anyToString('  Hello  ', { trim: false })         // '  Hello  '
anyToString('')                                   // ''

// 2. Пустые и опущенные значения
anyToString(null)                                 // ''
anyToString(undefined)                            // ''
anyToString()                                     // ''

// 3. Логические значения (1/0 по умолчанию или true/false)
anyToString(true)                                 // '1'
anyToString(false)                                // '0'
anyToString(true, { isBooleanString: true })      // 'true'
anyToString(false, { isBooleanString: true })     // 'false'

// 4. Массивы
anyToString([1, 2, 3])                            // '1,2,3'
anyToString([1, 2, 3], { isArrayString: false })  // '[1,2,3]'
anyToString([{ a: 1 }, 2])                        // '[{"a":1},2]'
anyToString([])                                   // ''

// 5. Объекты и устойчивость к циклическим ссылкам
anyToString({ a: 1 })                             // '{"a":1}'

const circular: Record<string, unknown> = { id: 1 }
circular.self = circular
anyToString(circular)                             // '[object Object]'

// 6. Числа, BigInt и специальные типы
anyToString(123)                                  // '123'
anyToString(0)                                    // '0'
anyToString(BigInt(42))                           // '42'
anyToString(Symbol('test'))                       // 'Symbol(test)'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};