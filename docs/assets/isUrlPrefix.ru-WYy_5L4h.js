import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/isUrlPrefix - Проверка соответствия шаблону префикса URL`}),`
`,c.jsx(n.h1,{id:`isurlprefix`,children:c.jsx(n.code,{children:`isUrlPrefix`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`isUrlPrefix`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Вспомогательная функция, проверяющая, соответствует ли строка или URL указанному шаблону регулярного выражения префикса URL. Безопасно обрабатывает опциональные или неопределённые шаблоны, возвращая строго булево значение.`}),`
`,c.jsx(n.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(n.p,{children:[`Функция `,c.jsx(n.code,{children:`isUrlPrefix`}),` применяется при разрешении ссылок социальных сетей и обработке полей ввода, позволяя определить, начинается ли переданный никнейм, ссылка или пользовательский ввод с распознанного префикса домена или схемы перед дальнейшей нормализацией.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная обработка непереданного шаблона:`}),` возвращает `,c.jsx(n.code,{children:`false`}),`, если параметр `,c.jsx(n.code,{children:`prefix`}),` не передан (`,c.jsx(n.code,{children:`undefined`}),`), не вызывая исключений в рантайме.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка регулярным выражением:`}),` использует стандартное сопоставление (`,c.jsx(n.code,{children:`RegExp.test`}),`) для проверки префиксов доменов и схем.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистота и детерминированность:`}),` не мутирует входные параметры и не производит побочных эффектов, гарантируя время работы $O(1)$.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Проверяемая строка или URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: RegExp`}),` — Опциональный шаблон регулярного выражения префикса URL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если строка соответствует шаблону префикса, и `,c.jsx(n.code,{children:`false`}),` в противном случае.`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Проверка шаблонов доменных префиксов
const githubPrefix = /^github\\.com(?:\\/|$)/i
isUrlPrefix('github.com/dxtmisha', githubPrefix) // true
isUrlPrefix('github.com', githubPrefix) // true
isUrlPrefix('github.com/dxtmisha/dxt-ui', githubPrefix) // true
isUrlPrefix('gitlab.com/dxtmisha', githubPrefix) // false
isUrlPrefix('mygithub.com', githubPrefix) // false

// Проверка префиксов с протоколом
const telegramPrefix = /^https?:\\/\\/t\\.me(?:\\/|$)/i
isUrlPrefix('https://t.me/channel', telegramPrefix) // true
isUrlPrefix('http://t.me/channel', telegramPrefix) // true
isUrlPrefix('tg://resolve?domain=channel', telegramPrefix) // false

// Неопределённый шаблон префикса
isUrlPrefix('github.com', undefined) // false

// Поддержка Unicode и диакритических знаков
const zaloPrefix = /^zalo\\.me(?:\\/|$)/i
isUrlPrefix('zalo.me/tiếngviệt', zaloPrefix) // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};