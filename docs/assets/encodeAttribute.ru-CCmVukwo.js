import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/encodeAttribute - Кодирование символов для атрибутов`}),`
`,c.jsx(n.h1,{id:`encodeattribute`,children:c.jsx(n.code,{children:`encodeAttribute`})}),`
`,c.jsxs(n.p,{children:[`Кодирует специальные символы в строке (`,c.jsx(n.code,{children:`&`}),`, `,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`"`}),`, `,c.jsx(n.code,{children:`'`}),`) в соответствующие HTML-сущности (`,c.jsx(n.code,{children:`&amp;`}),`, `,c.jsx(n.code,{children:`&lt;`}),`, `,c.jsx(n.code,{children:`&gt;`}),`, `,c.jsx(n.code,{children:`&quot;`}),`, `,c.jsx(n.code,{children:`&#39;`}),`). Это необходимо для безопасной вставки динамических значений или пользовательского ввода в HTML-атрибуты для предотвращения XSS-атак и инъекций с выходом из контекста кавычек (attribute breakout).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Совет:`}),` Если требуется экранировать только базовые символы HTML (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`), сохраняя кавычки без изменений (например, внутри тегов `,c.jsx(n.code,{children:`<title>`}),` или текстового содержимого элементов), используйте `,c.jsx(n.code,{children:`encodeLiteAttribute`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная защита атрибутов`}),`: Экранирует как двойные (`,c.jsx(n.code,{children:`"`}),`), так и одинарные (`,c.jsx(n.code,{children:`'`}),`) кавычки, амперсанд (`,c.jsx(n.code,{children:`&`}),`) и угловые скобки (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Высокая производительность (Fast-Path)`}),`: Использует моментальную предварительную проверку перед заменой подстрок, возвращая исходную строку без лишних аллокаций памяти, если спецсимволы отсутствуют.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное приведение типов`}),`: Корректно обрабатывает строки, числа (включая `,c.jsx(n.code,{children:`0`}),` и отрицательные числа), `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),` без выброса исключений в рантайме.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение пробелов`}),`: Не выполняет принудительный trimming, полностью сохраняя пробелы, табуляции и переносы строк.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — Значение, преобразуемое в строку. Пропущенный аргумент, `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),` дают пустую строку.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Закодированная строка, либо пустая строка `,c.jsx(n.code,{children:`''`}),` для `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { encodeAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};