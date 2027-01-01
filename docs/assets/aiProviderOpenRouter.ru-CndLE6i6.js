import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderOpenRouter - Фабрика провайдера OpenRouter`}),`
`,c.jsx(t.h1,{id:`aiprovideropenrouter`,children:c.jsx(t.code,{children:`aiProviderOpenRouter`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(t.strong,{children:`OpenRouter`}),` через Chat Completions API из `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`. Динамически импортирует `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` во время выполнения, инициализирует `,c.jsx(t.code,{children:`createOpenAI`}),` с `,c.jsx(t.code,{children:`name: 'openrouter'`}),` и базовым URL OpenRouter, строго изолирует получение API-ключа переменной `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),` и возвращает фабрику `,c.jsx(t.code,{children:`LanguageModel`}),` через `,c.jsx(t.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Лениво загружает `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` с помощью динамического `,c.jsx(t.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(t.li,{children:[`Извлекает `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` и клонированные `,c.jsx(t.code,{children:`headers`}),` из `,c.jsx(t.code,{children:`options`}),` с помощью `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Передаёт в `,c.jsx(t.code,{children:`createOpenAI(...)`}),` имя `,c.jsx(t.code,{children:`name: 'openrouter'`}),` и подставляет `,c.jsx(t.code,{children:`baseURL: 'https://openrouter.ai/api/v1'`}),`, если базовый URL не указан или пуст.`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`options.key`}),` не указан или пуст, передаёт SSR-безопасный ленивый резолвер `,c.jsx(t.code,{children:`apiKey`}),`, который читает и очищает от пробелов `,c.jsx(t.code,{children:`process.env.OPENROUTER_API_KEY`}),` и выбрасывает понятную ошибку при его отсутствии — `,c.jsxs(t.strong,{children:[`без отката к `,c.jsx(t.code,{children:`OPENAI_API_KEY`})]}),`.`]}),`
`,c.jsxs(t.li,{children:[`Возвращает `,c.jsx(t.code,{children:`(modelId: string) => provider.chat(modelId)`}),`, направляя запросы на эндпоинт Chat Completions OpenRouter.`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(t.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — API-ключ OpenRouter (если не указан, лениво читается из `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL OpenRouter-совместимого API (по умолчанию `,c.jsx(t.code,{children:`'https://openrouter.ai/api/v1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки (например, `,c.jsx(t.code,{children:`HTTP-Referer`}),`, `,c.jsx(t.code,{children:`X-Title`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера OpenRouter.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderOpenRouter } from '@dxtmisha/ai'

const factory = await aiProviderOpenRouter({
  key: process.env.OPENROUTER_API_KEY,
  headers: {
    'HTTP-Referer': 'https://example.com',
    'X-Title': 'My App'
  }
})

const model = factory('anthropic/claude-sonnet-4')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};