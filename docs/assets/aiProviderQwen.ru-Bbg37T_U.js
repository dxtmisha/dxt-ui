import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderQwen - Фабрика провайдера Qwen`}),`
`,c.jsx(t.h1,{id:`aiproviderqwen`,children:c.jsx(t.code,{children:`aiProviderQwen`})}),`
`,c.jsxs(t.p,{children:[`Ленивая функция-обёртка провайдера `,c.jsx(t.strong,{children:`Qwen (Alibaba Cloud DashScope)`}),` через Chat Completions API из `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`. Динамически импортирует `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` во время выполнения, настраивает `,c.jsx(t.code,{children:`createOpenAI`}),` с именем `,c.jsx(t.code,{children:`name: 'qwen'`}),` и базовым URL OpenAI-совместимого API DashScope, изолирует чтение ключа переменными `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` (без отката к `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`) и возвращает фабрику `,c.jsx(t.code,{children:`LanguageModel`}),`, маршрутизирующую вызовы через `,c.jsx(t.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Лениво загружает `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` с помощью динамического `,c.jsx(t.code,{children:`import()`}),`, оставляя пакет опциональной peer-зависимостью до момента фактического вызова.`]}),`
`,c.jsxs(t.li,{children:[`Извлекает `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` и `,c.jsx(t.code,{children:`headers`}),` из `,c.jsx(t.code,{children:`options`}),` с помощью `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Инициализирует `,c.jsx(t.code,{children:`createOpenAI(...)`}),` с `,c.jsx(t.code,{children:`name: 'qwen'`}),` и значением `,c.jsx(t.code,{children:`baseURL`}),` по умолчанию `,c.jsx(t.code,{children:`'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Использует `,c.jsx(t.code,{children:`options.key`}),`, если ключ передан; в противном случае передаёт SSR-безопасную ленивую функцию, которая читает и обрезает `,c.jsx(t.code,{children:`process.env.DASHSCOPE_API_KEY`}),` (с резервным чтением `,c.jsx(t.code,{children:`process.env.QWEN_API_KEY`}),`) и выбрасывает понятную ошибку при отсутствии ключа, полностью исключая случайную утечку `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Возвращает `,c.jsx(t.code,{children:`AiProviderFactory`}),`, делегирующую каждый `,c.jsx(t.code,{children:`modelId`}),` в `,c.jsx(t.code,{children:`provider.chat(modelId)`}),` (Chat Completions API).`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` не удаётся загрузить, регистрирует сбой через `,c.jsx(t.code,{children:`ErrorCenter`}),` и выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) с подсказкой по установке, сохраняя исходную ошибку в `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Опциональные параметры конфигурации клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — API-ключ Qwen (DashScope) (если не указан или пуст, используется `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),`, затем `,c.jsx(t.code,{children:`QWEN_API_KEY`}),`; при отсутствии обоих выбрасывается ошибка).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Опциональный пользовательский базовый URL DashScope/Qwen-совместимого API (по умолчанию `,c.jsx(t.code,{children:`'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Опциональные пользовательские HTTP-заголовки.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Промис с инициализированной фабрикой провайдера Qwen.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderQwen } from '@dxtmisha/ai'

// Явный ключ с международным базовым URL DashScope по умолчанию
const factory = await aiProviderQwen({
  key: process.env.DASHSCOPE_API_KEY
})

const plusModel = factory('qwen-plus')
const maxModel = factory('qwen-max')

// Или автоматическое чтение DASHSCOPE_API_KEY / QWEN_API_KEY из окружения
const envFactory = await aiProviderQwen()

// Переопределение на региональный endpoint DashScope для материкового Китая
const cnFactory = await aiProviderQwen({
  baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};