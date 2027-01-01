import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/encodeAttribute - Кодирование символов для атрибутов`}),`
`,c.jsx(t.h1,{id:`encodeattribute`,children:c.jsx(t.code,{children:`encodeAttribute`})}),`
`,c.jsxs(t.p,{children:[`Кодирует специальные символы в строке (`,c.jsx(t.code,{children:`&`}),`, `,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`"`}),`, `,c.jsx(t.code,{children:`'`}),`) в соответствующие HTML-сущности (`,c.jsx(t.code,{children:`&amp;`}),`, `,c.jsx(t.code,{children:`&lt;`}),`, `,c.jsx(t.code,{children:`&gt;`}),`, `,c.jsx(t.code,{children:`&quot;`}),`, `,c.jsx(t.code,{children:`&#39;`}),`). Это необходимо для безопасной вставки динамических значений или пользовательского ввода в HTML-атрибуты для предотвращения XSS-атак и инъекций с выходом из контекста кавычек (attribute breakout).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Совет:`}),` Если требуется экранировать только базовые символы HTML (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`), сохраняя кавычки без изменений (например, внутри тегов `,c.jsx(t.code,{children:`<title>`}),` или текстового содержимого элементов), используйте `,c.jsx(t.code,{children:`encodeLiteAttribute`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная защита атрибутов`}),`: Экранирует как двойные (`,c.jsx(t.code,{children:`"`}),`), так и одинарные (`,c.jsx(t.code,{children:`'`}),`) кавычки, амперсанд (`,c.jsx(t.code,{children:`&`}),`) и угловые скобки (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Высокая производительность (Fast-Path)`}),`: Использует моментальную предварительную проверку перед заменой подстрок, возвращая исходную строку без лишних аллокаций памяти, если спецсимволы отсутствуют.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное приведение типов`}),`: Корректно обрабатывает строки, числа (включая `,c.jsx(t.code,{children:`0`}),` и отрицательные числа), `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),` без выброса исключений в рантайме.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение пробелов`}),`: Не выполняет принудительный trimming, полностью сохраняя пробелы, табуляции и переносы строк.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: unknown`}),` — Значение, преобразуемое в строку. Пропущенный аргумент, `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),` дают пустую строку.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Закодированная строка, либо пустая строка `,c.jsx(t.code,{children:`''`}),` для `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { encodeAttribute } from '@dxtmisha/functional-basic'

// 1. Предотвращение XSS и инъекций с выходом из кавычек
const unsafeInput = '<script>alert("XSS")<\/script>'
const safeAttr = encodeAttribute(unsafeInput)
console.log(safeAttr)
// '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'

// Безопасная интерполяция в HTML-атрибуты
const userInput = '"><img src=x onerror=alert(1)>'
const html = \`<input type="text" name="query" value="\${encodeAttribute(userInput)}">\`
// '<input type="text" name="query" value="&quot;&gt;&lt;img src=x onerror=alert(1)&gt;">'

// 2. Безопасная обработка чисел и nullish-значений
encodeAttribute(0)         // '0'
encodeAttribute(123)       // '123'
encodeAttribute(null)      // ''
encodeAttribute(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};