import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderOpenAi - Фабрика провайдера OpenAI`}),`
`,c.jsx(t.h1,{id:`aiprovideropenai`,children:c.jsx(t.code,{children:`aiProviderOpenAi`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(t.strong,{children:`OpenAI (ChatGPT)`}),` через `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`. Динамически импортирует `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` во время выполнения и инициализирует `,c.jsx(t.code,{children:`createOpenAI`}),` с настройками, извлечёнными через `,c.jsx(t.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Лениво загружает `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` с помощью динамического `,c.jsx(t.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(t.li,{children:[`Извлекает `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` и `,c.jsx(t.code,{children:`headers`}),` из `,c.jsx(t.code,{children:`options`}),` с помощью `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Инициализирует и возвращает фабрику `,c.jsx(t.code,{children:`AiProviderFactory`}),`, созданную вызовом `,c.jsx(t.code,{children:`createOpenAI(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(t.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — API-ключ OpenAI (если не указан, используется `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL OpenAI-совместимого API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера OpenAI.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderOpenAi } from '@dxtmisha/ai'

const factory = await aiProviderOpenAi({
  key: process.env.OPENAI_API_KEY,
  baseURL: 'https://api.openai.com/v1'
})

const model = factory('gpt-4o')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};