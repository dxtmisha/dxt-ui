import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/escapeExp - Экранирование специальных символов RegExp`}),`
`,c.jsx(n.h1,{id:`escapeexp`,children:c.jsx(n.code,{children:`escapeExp`})}),`
`,c.jsxs(n.p,{children:[`Дефис кодируется как `,c.jsx(n.code,{children:`\\x2d`}),`: эта последовательность допустима с Unicode-флагами `,c.jsx(n.code,{children:`u`}),` и `,c.jsx(n.code,{children:`v`}),`, а также внутри символьных классов. Например, `,c.jsx(n.code,{children:`new RegExp(escapeExp('Ho-Chi-Minh'), 'u')`}),` корректно сопоставляет исходный текст. Строковый вид результата изменился: для дефиса используется hex вместо обратного слеша перед `,c.jsx(n.code,{children:`-`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Утилита, экранирующая все специальные символы регулярных выражений в строке (`,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{`}),` `,c.jsx(n.code,{children:`}`}),` `,c.jsx(n.code,{children:`(`}),` `,c.jsx(n.code,{children:`)`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[`}),` `,c.jsx(n.code,{children:`]`}),` `,c.jsx(n.code,{children:`\\`}),` `,c.jsx(n.code,{children:`/`}),` `,c.jsx(n.code,{children:`-`}),`), чтобы её можно было безопасно использовать внутри `,c.jsx(n.code,{children:`RegExp`}),` (как в основном теле шаблона, так и внутри символьных классов `,c.jsx(n.code,{children:`[...]`}),`).`]}),`
`,c.jsx(n.p,{children:`Используется, когда поисковый запрос, токен или строка поступает от пользователя или из внешнего источника и может содержать символы, имеющие специальное синтаксическое значение в регулярных выражениях.`}),`
`,c.jsx(n.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полное экранирование 16 метасимволов`}),`: Экранирует все синтаксические метасимволы (`,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{}`}),` `,c.jsx(n.code,{children:`()`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[]`}),` `,c.jsx(n.code,{children:`\\`}),`), а также прямой слэш (`,c.jsx(n.code,{children:`/`}),`) и дефис (`,c.jsx(n.code,{children:`-`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасность внутри символьных классов (`,c.jsx(n.code,{children:`[...]`}),`)`]}),`: Экранирует дефис как `,c.jsx(n.code,{children:`\\x2d`}),`, предотвращая непреднамеренное создание диапазонов (например, `,c.jsx(n.code,{children:`[0-9]`}),`) или падение с фатальной ошибкой `,c.jsx(n.code,{children:`SyntaxError: Range out of order in character class`}),` при подстановке строк с обратным порядком символов (например, `,c.jsx(n.code,{children:`[z-a]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная обработка типов`}),`: Принимает строки, числа (включая `,c.jsx(n.code,{children:`0`}),` и отрицательные значения), `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),`, корректно преобразуя их без выброса исключений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от ReDoS`}),`: Работает с гарантированной линейной сложностью $O(N)$ без вложенных квантификаторов и катастрофического отката (backtracking).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфность и SSR`}),`: Чистая функция без побочных эффектов, не зависящая от глобальных объектов браузера (`,c.jsx(n.code,{children:`window`}),` или `,c.jsx(n.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Значение для экранирования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Строка с экранированными специальными символами, безопасная для использования в `,c.jsx(n.code,{children:`RegExp`}),`. Возвращает пустую строку `,c.jsx(n.code,{children:`''`}),`, если передано `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { escapeExp } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};