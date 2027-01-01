import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/encodeLiteAttribute - Базовое кодирование символов HTML`}),`
`,c.jsx(t.h1,{id:`encodeliteattribute`,children:c.jsx(t.code,{children:`encodeLiteAttribute`})}),`
`,c.jsxs(t.p,{children:[`Кодирует базовые специальные символы HTML в строке (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) в соответствующие HTML-сущности (`,c.jsx(t.code,{children:`&lt;`}),`, `,c.jsx(t.code,{children:`&gt;`}),`, `,c.jsx(t.code,{children:`&amp;`}),`), сохраняя кавычки (`,c.jsx(t.code,{children:`"`}),` и `,c.jsx(t.code,{children:`'`}),`) без изменений. Обычно используется для тегов заголовков HTML (`,c.jsx(t.code,{children:`<title>`}),`), мета-описаний и облегченного форматирования текста.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Примечание:`}),` Эта функция намеренно НЕ экранирует кавычки (`,c.jsx(t.code,{children:`"`}),` и `,c.jsx(t.code,{children:`'`}),`). Для экранирования пользовательского ввода внутри HTML-атрибутов используйте `,c.jsx(t.code,{children:`encodeAttribute`}),` во избежание уязвимостей инъекции атрибутов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение кавычек`}),`: Сохраняет одинарные (`,c.jsx(t.code,{children:`'`}),`), двойные (`,c.jsx(t.code,{children:`"`}),`) и обратные (`,c.jsx(t.code,{children:"`"}),`) кавычки нетронутыми, что идеально подходит для заголовков страниц и естественного отображения текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Высокая производительность (Fast-Path)`}),`: Использует предварительную быструю проверку на наличие спецсимволов, мгновенно возвращая исходную строку при их отсутствии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное приведение типов и null-safety`}),`: Корректно обрабатывает строки, числа (включая `,c.jsx(t.code,{children:`0`}),` и отрицательные значения), `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),` без выброса исключений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка Unicode и диакритики`}),`: Корректно сохраняет кириллицу, вьетнамские диакритические знаки, CJK-символы и эмодзи.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: unknown`}),` — Значение для кодирования. Перед экранированием преобразуется в строку через `,c.jsx(t.code,{children:`String`}),`; `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),` дают пустую строку.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Закодированная строка, либо пустая строка `,c.jsx(t.code,{children:`''`}),`, если передано `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { encodeLiteAttribute } from '@dxtmisha/functional-basic'

// 1. Сохранение кавычек в заголовках страниц при экранировании HTML-символов
const title = 'Книга "Война & Мир" <Том 1>'
const encodedTitle = encodeLiteAttribute(title)
console.log(encodedTitle)
// 'Книга "Война &amp; Мир" &lt;Том 1&gt;'

// 2. Безопасная обработка чисел и пустых значений
encodeLiteAttribute(0)         // '0'
encodeLiteAttribute(123)       // '123'
encodeLiteAttribute(null)      // ''
encodeLiteAttribute(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};