import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Functions/isUrlPrefix - Проверка соответствия шаблону префикса URL`}),`
`,c.jsx(t.h1,{id:`isurlprefix`,children:c.jsx(t.code,{children:`isUrlPrefix`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`isUrlPrefix`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/media`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Вспомогательная функция, проверяющая, соответствует ли строка или URL указанному шаблону регулярного выражения префикса URL. Безопасно обрабатывает опциональные или неопределённые шаблоны, возвращая строго булево значение.`}),`
`,c.jsx(t.h2,{id:`обзор`,children:`Обзор`}),`
`,c.jsxs(t.p,{children:[`Функция `,c.jsx(t.code,{children:`isUrlPrefix`}),` применяется при разрешении ссылок социальных сетей и обработке полей ввода, позволяя определить, начинается ли переданный никнейм, ссылка или пользовательский ввод с распознанного префикса домена или схемы перед дальнейшей нормализацией.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная обработка непереданного шаблона:`}),` возвращает `,c.jsx(t.code,{children:`false`}),`, если параметр `,c.jsx(t.code,{children:`prefix`}),` не передан (`,c.jsx(t.code,{children:`undefined`}),`), не вызывая исключений в рантайме.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка регулярным выражением:`}),` использует стандартное сопоставление (`,c.jsx(t.code,{children:`RegExp.test`}),`) для проверки префиксов доменов и схем.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистота и детерминированность:`}),` не мутирует входные параметры и не производит побочных эффектов, гарантируя время работы $O(1)$.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Проверяемая строка или URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: RegExp`}),` — Опциональный шаблон регулярного выражения префикса URL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если строка соответствует шаблону префикса, и `,c.jsx(t.code,{children:`false`}),` в противном случае.`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Проверка шаблонов доменных префиксов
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};