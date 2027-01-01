import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/escapeExp - Экранирование специальных символов RegExp`}),`
`,c.jsx(t.h1,{id:`escapeexp`,children:c.jsx(t.code,{children:`escapeExp`})}),`
`,c.jsxs(t.p,{children:[`Дефис кодируется как `,c.jsx(t.code,{children:`\\x2d`}),`: эта последовательность допустима с Unicode-флагами `,c.jsx(t.code,{children:`u`}),` и `,c.jsx(t.code,{children:`v`}),`, а также внутри символьных классов. Например, `,c.jsx(t.code,{children:`new RegExp(escapeExp('Ho-Chi-Minh'), 'u')`}),` корректно сопоставляет исходный текст. Строковый вид результата изменился: для дефиса используется hex вместо обратного слеша перед `,c.jsx(t.code,{children:`-`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Утилита, экранирующая все специальные символы регулярных выражений в строке (`,c.jsx(t.code,{children:`.`}),` `,c.jsx(t.code,{children:`*`}),` `,c.jsx(t.code,{children:`+`}),` `,c.jsx(t.code,{children:`?`}),` `,c.jsx(t.code,{children:`^`}),` `,c.jsx(t.code,{children:`$`}),` `,c.jsx(t.code,{children:`{`}),` `,c.jsx(t.code,{children:`}`}),` `,c.jsx(t.code,{children:`(`}),` `,c.jsx(t.code,{children:`)`}),` `,c.jsx(t.code,{children:`|`}),` `,c.jsx(t.code,{children:`[`}),` `,c.jsx(t.code,{children:`]`}),` `,c.jsx(t.code,{children:`\\`}),` `,c.jsx(t.code,{children:`/`}),` `,c.jsx(t.code,{children:`-`}),`), чтобы её можно было безопасно использовать внутри `,c.jsx(t.code,{children:`RegExp`}),` (как в основном теле шаблона, так и внутри символьных классов `,c.jsx(t.code,{children:`[...]`}),`).`]}),`
`,c.jsx(t.p,{children:`Используется, когда поисковый запрос, токен или строка поступает от пользователя или из внешнего источника и может содержать символы, имеющие специальное синтаксическое значение в регулярных выражениях.`}),`
`,c.jsx(t.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полное экранирование 16 метасимволов`}),`: Экранирует все синтаксические метасимволы (`,c.jsx(t.code,{children:`.`}),` `,c.jsx(t.code,{children:`*`}),` `,c.jsx(t.code,{children:`+`}),` `,c.jsx(t.code,{children:`?`}),` `,c.jsx(t.code,{children:`^`}),` `,c.jsx(t.code,{children:`$`}),` `,c.jsx(t.code,{children:`{}`}),` `,c.jsx(t.code,{children:`()`}),` `,c.jsx(t.code,{children:`|`}),` `,c.jsx(t.code,{children:`[]`}),` `,c.jsx(t.code,{children:`\\`}),`), а также прямой слэш (`,c.jsx(t.code,{children:`/`}),`) и дефис (`,c.jsx(t.code,{children:`-`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасность внутри символьных классов (`,c.jsx(t.code,{children:`[...]`}),`)`]}),`: Экранирует дефис как `,c.jsx(t.code,{children:`\\x2d`}),`, предотвращая непреднамеренное создание диапазонов (например, `,c.jsx(t.code,{children:`[0-9]`}),`) или падение с фатальной ошибкой `,c.jsx(t.code,{children:`SyntaxError: Range out of order in character class`}),` при подстановке строк с обратным порядком символов (например, `,c.jsx(t.code,{children:`[z-a]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная обработка типов`}),`: Принимает строки, числа (включая `,c.jsx(t.code,{children:`0`}),` и отрицательные значения), `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`, корректно преобразуя их без выброса исключений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от ReDoS`}),`: Работает с гарантированной линейной сложностью $O(N)$ без вложенных квантификаторов и катастрофического отката (backtracking).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфность и SSR`}),`: Чистая функция без побочных эффектов, не зависящая от глобальных объектов браузера (`,c.jsx(t.code,{children:`window`}),` или `,c.jsx(t.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Значение для экранирования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строка с экранированными специальными символами, безопасная для использования в `,c.jsx(t.code,{children:`RegExp`}),`. Возвращает пустую строку `,c.jsx(t.code,{children:`''`}),`, если передано `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { escapeExp } from '@dxtmisha/functional-basic'

// 1. Экранирование специальных символов регулярных выражений
console.log(escapeExp('user.name[0]')) // 'user\\\\.name\\\\[0\\\\]'
console.log(escapeExp('price $10.00')) // 'price \\\\$10\\\\.00'
console.log(escapeExp('C++ & C#'))     // 'C\\\\+\\\\+ & C#'
console.log(escapeExp('path/to/*.log')) // 'path\\\\/to\\\\/\\\\*\\\\.log'

// 2. Безопасное использование в конструкторе RegExp
const userInput = '[VIP] (Special) *promo*'
const regex = new RegExp(\`^\${escapeExp(userInput)}$\`, 'i')
regex.test('[VIP] (Special) *promo*') // true
regex.test('VIP Special promo')       // false

// 3. Безопасность в контексте символьных классов ([...])
// Экранирование дефиса защищает от Range out of order
const reversedRange = 'z-a'
const safeBracketRegex = new RegExp(\`[\${escapeExp(reversedRange)}]\`)
safeBracketRegex.test('z') // true
safeBracketRegex.test('-') // true
safeBracketRegex.test('a') // true

// 4. Безопасная обработка чисел и nullish-значений
escapeExp(0)         // '0'
escapeExp(12345)     // '12345'
escapeExp(-42)       // '\\\\x2d42'
escapeExp(null)      // ''
escapeExp(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};