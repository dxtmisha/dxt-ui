import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/anyToString - Преобразование значения в строку`}),`
`,l.jsx(t.h1,{id:`anytostring`,children:l.jsx(t.code,{children:`anyToString`})}),`
`,l.jsx(t.p,{children:`Утилита для безопасного приведения любого входного значения к строковому типу в соответствии с детерминированными правилами преобразования.`}),`
`,l.jsx(t.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасность и отказоустойчивость`}),`: Никогда не выбрасывает ошибок при `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, циклических ссылках в объектах, `,l.jsx(t.code,{children:`Symbol`}),` или `,l.jsx(t.code,{children:`BigInt`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Настраиваемая сериализация Boolean`}),`: По умолчанию преобразует `,l.jsx(t.code,{children:`true`}),` в `,l.jsx(t.code,{children:`'1'`}),`, а `,l.jsx(t.code,{children:`false`}),` — в `,l.jsx(t.code,{children:`'0'`}),` для атрибутов HTML-форм и query-параметров, либо возвращает `,l.jsx(t.code,{children:`'true'`}),` и `,l.jsx(t.code,{children:`'false'`}),` при `,l.jsx(t.code,{children:`isBooleanString: true`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Гибкая сериализация массивов`}),`: По умолчанию объединяет плоские массивы примитивов через запятую, либо сериализует в JSON при наличии вложенных объектов или при отключении `,l.jsx(t.code,{children:`isArrayString`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Защита от циклических ссылок`}),`: Безопасно переключается на `,l.jsx(t.code,{children:`String()`}),` или `,l.jsx(t.code,{children:`Object.prototype.toString`}),`, если `,l.jsx(t.code,{children:`JSON.stringify`}),` падает из-за циклических ссылок.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и безопасность для SSR`}),`: Чистая функциональная реализация без зависимостей от глобальных объектов браузера и DOM API.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: V`}),` — (Опционально) Значение для преобразования.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options: AnyToStringOptions = {}`}),` — (Опционально) Объект опций:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isArrayString?: boolean`}),` — Если `,l.jsx(t.code,{children:`true`}),`, плоские массивы без объектов склеиваются через запятую; если `,l.jsx(t.code,{children:`false`}),`, сериализуются в JSON-строку (по умолчанию `,l.jsx(t.code,{children:`true`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isBooleanString?: boolean`}),` — Если `,l.jsx(t.code,{children:`true`}),`, логические значения возвращают `,l.jsx(t.code,{children:`'true'`}),` или `,l.jsx(t.code,{children:`'false'`}),`; если `,l.jsx(t.code,{children:`false`}),` — `,l.jsx(t.code,{children:`'1'`}),` или `,l.jsx(t.code,{children:`'0'`}),` (по умолчанию `,l.jsx(t.code,{children:`false`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`trim?: boolean`}),` — Если `,l.jsx(t.code,{children:`true`}),`, результирующая строка будет обрезана от пробельных символов (применяется к строковым значениям, по умолчанию `,l.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Правила преобразования:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Строки`}),`: Возвращаются как есть (с обрезкой пробелов, если `,l.jsx(t.code,{children:`trim = true`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Пустые значения`}),`: `,l.jsx(t.code,{children:`null`}),` и `,l.jsx(t.code,{children:`undefined`}),` возвращают пустую строку `,l.jsx(t.code,{children:`''`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Массивы`}),`: Если `,l.jsx(t.code,{children:`isArrayString = true`}),` и массив не содержит объектов, элементы объединяются через запятую. В остальных случаях сериализуются в JSON.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Объекты`}),`: Преобразуются в JSON через `,l.jsx(t.code,{children:`JSON.stringify`}),`. При циклических ссылках или ошибках сериализации возвращается `,l.jsx(t.code,{children:`String()`}),` или `,l.jsx(t.code,{children:`Object.prototype.toString`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Логические значения`}),`: По умолчанию (`,l.jsx(t.code,{children:`isBooleanString = false`}),`) `,l.jsx(t.code,{children:`true`}),` преобразуется в `,l.jsx(t.code,{children:`'1'`}),`, `,l.jsx(t.code,{children:`false`}),` — в `,l.jsx(t.code,{children:`'0'`}),`. Если `,l.jsx(t.code,{children:`isBooleanString = true`}),`, возвращается `,l.jsx(t.code,{children:`'true'`}),` или `,l.jsx(t.code,{children:`'false'`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Прочие типы`}),`: Числа, BigInt, Symbol, функции и др. преобразуются через `,l.jsx(t.code,{children:`.toString()`}),`.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`string`}),` — Строковое представление переданного значения.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};