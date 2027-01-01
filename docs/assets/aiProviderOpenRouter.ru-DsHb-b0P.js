import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderOpenRouter - Фабрика провайдера OpenRouter`}),`
`,c.jsx(n.h1,{id:`aiprovideropenrouter`,children:c.jsx(n.code,{children:`aiProviderOpenRouter`})}),`
`,c.jsxs(n.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(n.strong,{children:`OpenRouter`}),` через Chat Completions API из `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`. Динамически импортирует `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` во время выполнения, инициализирует `,c.jsx(n.code,{children:`createOpenAI`}),` с `,c.jsx(n.code,{children:`name: 'openrouter'`}),` и базовым URL OpenRouter, строго изолирует получение API-ключа переменной `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),` и возвращает фабрику `,c.jsx(n.code,{children:`LanguageModel`}),` через `,c.jsx(n.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Лениво загружает `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` с помощью динамического `,c.jsx(n.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(n.li,{children:[`Извлекает `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` и клонированные `,c.jsx(n.code,{children:`headers`}),` из `,c.jsx(n.code,{children:`options`}),` с помощью `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Передаёт в `,c.jsx(n.code,{children:`createOpenAI(...)`}),` имя `,c.jsx(n.code,{children:`name: 'openrouter'`}),` и подставляет `,c.jsx(n.code,{children:`baseURL: 'https://openrouter.ai/api/v1'`}),`, если базовый URL не указан или пуст.`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`options.key`}),` не указан или пуст, передаёт SSR-безопасный ленивый резолвер `,c.jsx(n.code,{children:`apiKey`}),`, который читает и очищает от пробелов `,c.jsx(n.code,{children:`process.env.OPENROUTER_API_KEY`}),` и выбрасывает понятную ошибку при его отсутствии — `,c.jsxs(n.strong,{children:[`без отката к `,c.jsx(n.code,{children:`OPENAI_API_KEY`})]}),`.`]}),`
`,c.jsxs(n.li,{children:[`Возвращает `,c.jsx(n.code,{children:`(modelId: string) => provider.chat(modelId)`}),`, направляя запросы на эндпоинт Chat Completions OpenRouter.`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(n.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — API-ключ OpenRouter (если не указан, лениво читается из `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL OpenRouter-совместимого API (по умолчанию `,c.jsx(n.code,{children:`'https://openrouter.ai/api/v1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки (например, `,c.jsx(n.code,{children:`HTTP-Referer`}),`, `,c.jsx(n.code,{children:`X-Title`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера OpenRouter.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderOpenRouter } from '@dxtmisha/ai'

const factory = await aiProviderOpenRouter({
  key: process.env.OPENROUTER_API_KEY,
  headers: {
    'HTTP-Referer': 'https://example.com',
    'X-Title': 'My App'
  }
})

const model = factory('anthropic/claude-sonnet-4')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};