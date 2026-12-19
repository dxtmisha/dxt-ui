import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/aiProviderEndpoint - Фабрика HTTP/SSE провайдера эндпоинта`}),`
`,c.jsx(n.h1,{id:`aiproviderendpoint`,children:c.jsx(n.code,{children:`aiProviderEndpoint`})}),`
`,c.jsxs(n.p,{children:[`Безопасная для браузера и SSR функция-обёртка провайдера для собственных `,c.jsx(n.strong,{children:`HTTP/SSE бэкенд-эндпоинтов`}),` (например, `,c.jsx(n.code,{children:`/api/chat`}),`). Создаёт экземпляр `,c.jsx(n.code,{children:`AiEndpoint`}),` с `,c.jsx(n.code,{children:`AiConfigOptions & AiEndpointOptions`}),` и синхронно возвращает фабрику провайдера `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`), позволяя хранить API-ключи и приватные системные промпты строго на сервере при сохранении полного API `,c.jsx(n.code,{children:`AiSingle`}),` и `,c.jsx(n.code,{children:`AiChat`}),` на клиенте.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Создаёт изолированный экземпляр `,c.jsx(n.code,{children:`AiEndpoint(options)`}),` на каждый вызов и делегирует инициализацию методу `,c.jsx(n.code,{children:`createFactory()`}),`, исключая общее изменяемое состояние между вызовами и параллельными SSR-запросами.`]}),`
`,c.jsxs(n.li,{children:[`Работает исключительно на стандартных Web API (`,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`ReadableStream`}),`, `,c.jsx(n.code,{children:`TextDecoder`}),`) без зависимостей от Node.js, DOM или опциональных peer-пакетов SDK.`]}),`
`,c.jsxs(n.li,{children:[`Разрешает целевой URL в порядке приоритета: `,c.jsx(n.code,{children:`options.endpoint`}),` -> `,c.jsx(n.code,{children:`options.options.providerOptions.endpoint.endpoint`}),` -> `,c.jsx(n.code,{children:`options.baseURL`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Поддерживает непотоковую генерацию `,c.jsx(n.code,{children:`doGenerate()`}),` (JSON, `,c.jsx(n.code,{children:`+json`}),`, обычный текст) и потоковую `,c.jsx(n.code,{children:`doStream()`}),` (Server-Sent Events, потоковый текст или JSON-резерв), дедуплицирует заголовки без учёта регистра и фильтрует опасные для прототипа ключи заголовков.`]}),`
`,c.jsxs(n.li,{children:[`Соответствует контракту `,c.jsx(n.code,{children:`AiProviderWrapper`}),`, поэтому может вызываться напрямую или регистрироваться в `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions & AiEndpointOptions`}),` — Опциональные параметры конфигурации клиента и эндпоинта:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endpoint?: string`}),` — URL бэкенд-эндпоинта (по умолчанию берётся из `,c.jsx(n.code,{children:`options.providerOptions.endpoint.endpoint`}),`, затем из `,c.jsx(n.code,{children:`baseURL`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Резервный URL эндпоинта, если `,c.jsx(n.code,{children:`endpoint`}),` не задан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — HTTP-метод (по умолчанию `,c.jsx(n.code,{children:`'POST'`}),`; для `,c.jsx(n.code,{children:`'GET'`}),` и `,c.jsx(n.code,{children:`'HEAD'`}),` тело запроса и заголовок `,c.jsx(n.code,{children:`content-type`}),` не отправляются).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`credentials?: RequestCredentials`}),` — Режим передачи credentials в `,c.jsx(n.code,{children:`fetch`}),` (например, `,c.jsx(n.code,{children:`'include'`}),` для cookie сессии).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Пользовательские HTTP-заголовки, объединяемые без учёта регистра с базовыми и заголовками вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fetch?: typeof fetch`}),` — Пользовательская реализация `,c.jsx(n.code,{children:`fetch`}),` (удобна для SSR, middleware или юнит-тестов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — Пользовательский построитель тела запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — Пользовательский парсер непотокового JSON/текстового ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — Пользовательский парсер SSE-событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Опциональные параметры вызова, включая вложенные переопределения `,c.jsx(n.code,{children:`providerOptions.endpoint`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiProviderFactory`}),` — Синхронная фабрика провайдера `,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),`, создающая модели Vercel AI SDK v4 для настроенного эндпоинта.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};