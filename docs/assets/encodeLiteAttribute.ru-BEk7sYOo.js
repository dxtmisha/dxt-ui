import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/encodeLiteAttribute - Базовое кодирование символов HTML`}),`
`,c.jsx(n.h1,{id:`encodeliteattribute`,children:c.jsx(n.code,{children:`encodeLiteAttribute`})}),`
`,c.jsxs(n.p,{children:[`Кодирует базовые специальные символы HTML в строке (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) в соответствующие HTML-сущности (`,c.jsx(n.code,{children:`&lt;`}),`, `,c.jsx(n.code,{children:`&gt;`}),`, `,c.jsx(n.code,{children:`&amp;`}),`), сохраняя кавычки (`,c.jsx(n.code,{children:`"`}),` и `,c.jsx(n.code,{children:`'`}),`) без изменений. Обычно используется для тегов заголовков HTML (`,c.jsx(n.code,{children:`<title>`}),`), мета-описаний и облегченного форматирования текста.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Примечание:`}),` Эта функция намеренно НЕ экранирует кавычки (`,c.jsx(n.code,{children:`"`}),` и `,c.jsx(n.code,{children:`'`}),`). Для экранирования пользовательского ввода внутри HTML-атрибутов используйте `,c.jsx(n.code,{children:`encodeAttribute`}),` во избежание уязвимостей инъекции атрибутов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение кавычек`}),`: Сохраняет одинарные (`,c.jsx(n.code,{children:`'`}),`), двойные (`,c.jsx(n.code,{children:`"`}),`) и обратные (`,c.jsx(n.code,{children:"`"}),`) кавычки нетронутыми, что идеально подходит для заголовков страниц и естественного отображения текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Высокая производительность (Fast-Path)`}),`: Использует предварительную быструю проверку на наличие спецсимволов, мгновенно возвращая исходную строку при их отсутствии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное приведение типов и null-safety`}),`: Корректно обрабатывает строки, числа (включая `,c.jsx(n.code,{children:`0`}),` и отрицательные значения), `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),` без выброса исключений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка Unicode и диакритики`}),`: Корректно сохраняет кириллицу, вьетнамские диакритические знаки, CJK-символы и эмодзи.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — Значение для кодирования. Перед экранированием преобразуется в строку через `,c.jsx(n.code,{children:`String`}),`; `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),` дают пустую строку.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Закодированная строка, либо пустая строка `,c.jsx(n.code,{children:`''`}),`, если передано `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { encodeLiteAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};