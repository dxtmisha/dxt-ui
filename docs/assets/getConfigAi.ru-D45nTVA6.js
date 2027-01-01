import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/getConfigAi - Получение конфигурации ИИ`}),`
`,c.jsx(r.h1,{id:`getconfigai`,children:c.jsx(r.code,{children:`getConfigAi`})}),`
`,c.jsxs(r.blockquote,{children:[`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Внутренний API.`}),` `,c.jsx(r.code,{children:`getConfigAi`}),` используется внутри `,c.jsx(r.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(r.p,{children:`Функция возвращает конфигурацию ИИ, включая API ключ и модель.`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`[string, string]`}),` — кортеж с API ключом и названием модели.`]}),`
`,c.jsx(r.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(r.p,{children:[`Функция извлекает значения конфигурации из класса `,c.jsx(r.code,{children:`PropertiesConfig`}),`, который управляет настройками уровня проекта.`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:"const [apiKey, model] = getConfigAi()\nconsole.log(`API Key: ${apiKey}, Model: ${model}`)\n"})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};