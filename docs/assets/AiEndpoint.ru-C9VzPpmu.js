import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiEndpoint - HTTP и SSE прокси-провайдер`}),`
`,c.jsx(t.h1,{id:`класс-aiendpoint`,children:`Класс AiEndpoint`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiEndpoint`}),` — это безопасный для браузера и SSR HTTP/SSE прокси-провайдер, реализующий контракт `,c.jsx(t.code,{children:`LanguageModel`}),` Vercel AI SDK v4. Он направляет непотоковые (`,c.jsx(t.code,{children:`generateText()`}),`) и потоковые (`,c.jsx(t.code,{children:`streamText()`}),`) запросы через собственный бэкенд-эндпоинт приложения (например, `,c.jsx(t.code,{children:`/api/chat`}),`), чтобы API-ключи провайдеров и закрытые промпты не попадали в клиентский бандл.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность для браузера и SSR`}),` — использует только стандартные Web API (`,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`ReadableStream`}),`, `,c.jsx(t.code,{children:`TextDecoder`}),`) без зависимостей от Node.js и DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полный контракт Vercel AI SDK v4`}),` — создаёт модели `,c.jsx(t.code,{children:`LanguageModel`}),`, поддерживающие `,c.jsx(t.code,{children:`doGenerate()`}),` (JSON / `,c.jsx(t.code,{children:`+json`}),` / обычный текст) и `,c.jsx(t.code,{children:`doStream()`}),` (SSE / потоковый текст / JSON-резерв).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Надёжное объединение опций и заголовков`}),` — неразрушающе разрешает `,c.jsx(t.code,{children:`endpoint`}),` / `,c.jsx(t.code,{children:`providerOptions.endpoint`}),` / `,c.jsx(t.code,{children:`baseURL`}),`, дедуплицирует HTTP-заголовки без учёта регистра и фильтрует запрещённые ключи прототипа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Корректная отмена потоков`}),` — помечает `,c.jsx(t.code,{children:`AiStreamWriter`}),` закрытым и отменяет/освобождает `,c.jsx(t.code,{children:`reader`}),` ответа при отмене потребителем без ошибок `,c.jsx(t.code,{children:`ERR_INVALID_STATE`}),` и разбора обрезанных SSE-фреймов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие хуки протокола`}),` — поддерживает пользовательские `,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`buildBody`}),`, `,c.jsx(t.code,{children:`parseResponse`}),` и `,c.jsx(t.code,{children:`parseSseEvent`}),` через `,c.jsx(t.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiEndpoint(config?: AiConfigOptions & AiEndpointOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfigOptions & AiEndpointOptions = {}`}),` — конфигурация клиента и переопределения эндпоинта (поддерживает вложенные `,c.jsx(t.code,{children:`options.providerOptions.endpoint`}),` и резервный `,c.jsx(t.code,{children:`baseURL`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`парсер-и-фабрика-моделей`,children:`Парсер и фабрика моделей`}),`
`,c.jsx(t.h4,{id:`getparser`,children:c.jsx(t.code,{children:`getParser`})}),`
`,c.jsxs(t.p,{children:[`Лениво инициализирует и возвращает экземпляр `,c.jsx(t.code,{children:`AiEndpointParser`}),`, связанный с хуками `,c.jsx(t.code,{children:`parseResponse`}),` и `,c.jsx(t.code,{children:`parseSseEvent`}),` данного эндпоинта.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiEndpointParser`}),` — кэшированный экземпляр парсера ответов и SSE-событий.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({ endpoint: '/api/chat' })
const parser = endpoint.getParser()
`})}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Возвращает функцию-фабрику провайдера Vercel AI SDK (`,c.jsx(t.code,{children:`AiProviderFactory`}),`), создающую экземпляры `,c.jsx(t.code,{children:`LanguageModel`}),` для данного эндпоинта.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiProviderFactory`}),` — вызываемая фабрика провайдера `,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  credentials: 'include'
})
const provider = endpoint.createFactory()
const model = provider('support-bot')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Создаёт совместимую с Vercel AI SDK v4 языковую модель (`,c.jsx(t.code,{children:`AiCliLanguageModel`}),`), привязанную к указанному идентификатору модели (по умолчанию `,c.jsx(t.code,{children:`'default'`}),`, если идентификатор пустой или состоит из пробелов).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string = ''`}),` — целевой идентификатор модели (по умолчанию `,c.jsx(t.code,{children:`'default'`}),`, если пуст).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — языковая модель Vercel AI SDK v4 с методами `,c.jsx(t.code,{children:`doGenerate()`}),` и `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  headers: { 'x-csrf': 'token-1' }
})
const model = endpoint.createModel('chat-v1')
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiendpointoptions`,children:c.jsx(t.code,{children:`AiEndpointOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endpoint?: string`}),` — URL бэкенд-эндпоинта (по умолчанию берётся из `,c.jsx(t.code,{children:`options.providerOptions.endpoint.endpoint`}),`, затем из `,c.jsx(t.code,{children:`AiConfigOptions.baseURL`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — HTTP-метод (по умолчанию `,c.jsx(t.code,{children:`'POST'`}),`; для `,c.jsx(t.code,{children:`'GET'`}),` и `,c.jsx(t.code,{children:`'HEAD'`}),` тело запроса не отправляется).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`credentials?: RequestCredentials`}),` — режим передачи credentials в `,c.jsx(t.code,{children:`fetch`}),` (например, `,c.jsx(t.code,{children:`'include'`}),` для cookie сессии).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — дополнительные HTTP-заголовки, объединяемые без учёта регистра с базовыми и заголовками вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fetch?: typeof fetch`}),` — пользовательская реализация `,c.jsx(t.code,{children:`fetch`}),` для SSR, middleware или юнит-тестов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — пользовательский преобразователь тела запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — пользовательский парсер непотокового ответа и JSON-резерва.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — пользовательский парсер SSE-событий.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiendpointrequestpayload`,children:c.jsx(t.code,{children:`AiEndpointRequestPayload`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — итоговый идентификатор модели (`,c.jsx(t.code,{children:`'default'`}),`, если не указан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stream: boolean`}),` — `,c.jsx(t.code,{children:`true`}),` для `,c.jsx(t.code,{children:`doStream()`}),`, `,c.jsx(t.code,{children:`false`}),` для `,c.jsx(t.code,{children:`doGenerate()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: unknown[]`}),` — сериализованные сообщения prompt в формате Vercel AI SDK v4.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Record<string, unknown>`}),` — определённые параметры генерации вызова (за исключением `,c.jsx(t.code,{children:`abortSignal`}),` и `,c.jsx(t.code,{children:`headers`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};