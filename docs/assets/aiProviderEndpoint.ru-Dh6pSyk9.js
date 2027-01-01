import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/aiProviderEndpoint - Фабрика HTTP/SSE провайдера эндпоинта`}),`
`,c.jsx(t.h1,{id:`aiproviderendpoint`,children:c.jsx(t.code,{children:`aiProviderEndpoint`})}),`
`,c.jsxs(t.p,{children:[`Безопасная для браузера и SSR функция-обёртка провайдера для собственных `,c.jsx(t.strong,{children:`HTTP/SSE бэкенд-эндпоинтов`}),` (например, `,c.jsx(t.code,{children:`/api/chat`}),`). Создаёт экземпляр `,c.jsx(t.code,{children:`AiEndpoint`}),` с `,c.jsx(t.code,{children:`AiConfigOptions & AiEndpointOptions`}),` и синхронно возвращает фабрику провайдера `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`), позволяя хранить API-ключи и приватные системные промпты строго на сервере при сохранении полного API `,c.jsx(t.code,{children:`AiSingle`}),` и `,c.jsx(t.code,{children:`AiChat`}),` на клиенте.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Создаёт изолированный экземпляр `,c.jsx(t.code,{children:`AiEndpoint(options)`}),` на каждый вызов и делегирует инициализацию методу `,c.jsx(t.code,{children:`createFactory()`}),`, исключая общее изменяемое состояние между вызовами и параллельными SSR-запросами.`]}),`
`,c.jsxs(t.li,{children:[`Работает исключительно на стандартных Web API (`,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`ReadableStream`}),`, `,c.jsx(t.code,{children:`TextDecoder`}),`) без зависимостей от Node.js, DOM или опциональных peer-пакетов SDK.`]}),`
`,c.jsxs(t.li,{children:[`Разрешает целевой URL в порядке приоритета: `,c.jsx(t.code,{children:`options.endpoint`}),` -> `,c.jsx(t.code,{children:`options.options.providerOptions.endpoint.endpoint`}),` -> `,c.jsx(t.code,{children:`options.baseURL`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Поддерживает непотоковую генерацию `,c.jsx(t.code,{children:`doGenerate()`}),` (JSON, `,c.jsx(t.code,{children:`+json`}),`, обычный текст) и потоковую `,c.jsx(t.code,{children:`doStream()`}),` (Server-Sent Events, потоковый текст или JSON-резерв), дедуплицирует заголовки без учёта регистра и фильтрует опасные для прототипа ключи заголовков.`]}),`
`,c.jsxs(t.li,{children:[`Соответствует контракту `,c.jsx(t.code,{children:`AiProviderWrapper`}),`, поэтому может вызываться напрямую или регистрироваться в `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions & AiEndpointOptions`}),` — Опциональные параметры конфигурации клиента и эндпоинта:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endpoint?: string`}),` — URL бэкенд-эндпоинта (по умолчанию берётся из `,c.jsx(t.code,{children:`options.providerOptions.endpoint.endpoint`}),`, затем из `,c.jsx(t.code,{children:`baseURL`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Резервный URL эндпоинта, если `,c.jsx(t.code,{children:`endpoint`}),` не задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — HTTP-метод (по умолчанию `,c.jsx(t.code,{children:`'POST'`}),`; для `,c.jsx(t.code,{children:`'GET'`}),` и `,c.jsx(t.code,{children:`'HEAD'`}),` тело запроса и заголовок `,c.jsx(t.code,{children:`content-type`}),` не отправляются).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`credentials?: RequestCredentials`}),` — Режим передачи credentials в `,c.jsx(t.code,{children:`fetch`}),` (например, `,c.jsx(t.code,{children:`'include'`}),` для cookie сессии).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Пользовательские HTTP-заголовки, объединяемые без учёта регистра с базовыми и заголовками вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fetch?: typeof fetch`}),` — Пользовательская реализация `,c.jsx(t.code,{children:`fetch`}),` (удобна для SSR, middleware или юнит-тестов).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — Пользовательский построитель тела запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — Пользовательский парсер непотокового JSON/текстового ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — Пользовательский парсер SSE-событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Опциональные параметры вызова, включая вложенные переопределения `,c.jsx(t.code,{children:`providerOptions.endpoint`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiProviderFactory`}),` — Синхронная фабрика провайдера `,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),`, создающая модели Vercel AI SDK v4 для настроенного эндпоинта.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

// Прямое использование фабрики
const factory = aiProviderEndpoint({
  endpoint: '/api/chat',
  credentials: 'include',
  headers: { 'x-csrf-token': 'token-123' }
})

const model = factory('support-bot')

// Регистрация в AiProviders для работы с Ai / AiChat
AiProviders.add('endpoint', aiProviderEndpoint)

const ai = new AiSingle({
  provider: 'endpoint',
  baseURL: '/api/chat',
  model: 'support-bot',
  headers: { 'x-csrf-token': 'token-123' }
})

const reply = await ai.generate('Привет из браузера!')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};