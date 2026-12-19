import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiEndpoint - HTTP и SSE прокси-провайдер`}),`
`,c.jsx(n.h1,{id:`класс-aiendpoint`,children:`Класс AiEndpoint`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiEndpoint`}),` — это безопасный для браузера и SSR HTTP/SSE прокси-провайдер, реализующий контракт `,c.jsx(n.code,{children:`LanguageModel`}),` Vercel AI SDK v4. Он направляет непотоковые (`,c.jsx(n.code,{children:`generateText()`}),`) и потоковые (`,c.jsx(n.code,{children:`streamText()`}),`) запросы через собственный бэкенд-эндпоинт приложения (например, `,c.jsx(n.code,{children:`/api/chat`}),`), чтобы API-ключи провайдеров и закрытые промпты не попадали в клиентский бандл.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность для браузера и SSR`}),` — использует только стандартные Web API (`,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`ReadableStream`}),`, `,c.jsx(n.code,{children:`TextDecoder`}),`) без зависимостей от Node.js и DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полный контракт Vercel AI SDK v4`}),` — создаёт модели `,c.jsx(n.code,{children:`LanguageModel`}),`, поддерживающие `,c.jsx(n.code,{children:`doGenerate()`}),` (JSON / `,c.jsx(n.code,{children:`+json`}),` / обычный текст) и `,c.jsx(n.code,{children:`doStream()`}),` (SSE / потоковый текст / JSON-резерв).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Надёжное объединение опций и заголовков`}),` — неразрушающе разрешает `,c.jsx(n.code,{children:`endpoint`}),` / `,c.jsx(n.code,{children:`providerOptions.endpoint`}),` / `,c.jsx(n.code,{children:`baseURL`}),`, дедуплицирует HTTP-заголовки без учёта регистра и фильтрует запрещённые ключи прототипа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Корректная отмена потоков`}),` — помечает `,c.jsx(n.code,{children:`AiStreamWriter`}),` закрытым и отменяет/освобождает `,c.jsx(n.code,{children:`reader`}),` ответа при отмене потребителем без ошибок `,c.jsx(n.code,{children:`ERR_INVALID_STATE`}),` и разбора обрезанных SSE-фреймов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие хуки протокола`}),` — поддерживает пользовательские `,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`buildBody`}),`, `,c.jsx(n.code,{children:`parseResponse`}),` и `,c.jsx(n.code,{children:`parseSseEvent`}),` через `,c.jsx(n.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiEndpoint(config?: AiConfigOptions & AiEndpointOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfigOptions & AiEndpointOptions = {}`}),` — конфигурация клиента и переопределения эндпоинта (поддерживает вложенные `,c.jsx(n.code,{children:`options.providerOptions.endpoint`}),` и резервный `,c.jsx(n.code,{children:`baseURL`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`парсер-и-фабрика-моделей`,children:`Парсер и фабрика моделей`}),`
`,c.jsx(n.h4,{id:`getparser`,children:c.jsx(n.code,{children:`getParser`})}),`
`,c.jsxs(n.p,{children:[`Лениво инициализирует и возвращает экземпляр `,c.jsx(n.code,{children:`AiEndpointParser`}),`, связанный с хуками `,c.jsx(n.code,{children:`parseResponse`}),` и `,c.jsx(n.code,{children:`parseSseEvent`}),` данного эндпоинта.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiEndpointParser`}),` — кэшированный экземпляр парсера ответов и SSE-событий.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({ endpoint: '/api/chat' })
const parser = endpoint.getParser()
`})}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Возвращает функцию-фабрику провайдера Vercel AI SDK (`,c.jsx(n.code,{children:`AiProviderFactory`}),`), создающую экземпляры `,c.jsx(n.code,{children:`LanguageModel`}),` для данного эндпоинта.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiProviderFactory`}),` — вызываемая фабрика провайдера `,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  credentials: 'include'
})
const provider = endpoint.createFactory()
const model = provider('support-bot')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Создаёт совместимую с Vercel AI SDK v4 языковую модель (`,c.jsx(n.code,{children:`AiCliLanguageModel`}),`), привязанную к указанному идентификатору модели (по умолчанию `,c.jsx(n.code,{children:`'default'`}),`, если идентификатор пустой или состоит из пробелов).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string = ''`}),` — целевой идентификатор модели (по умолчанию `,c.jsx(n.code,{children:`'default'`}),`, если пуст).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — языковая модель Vercel AI SDK v4 с методами `,c.jsx(n.code,{children:`doGenerate()`}),` и `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  headers: { 'x-csrf': 'token-1' }
})
const model = endpoint.createModel('chat-v1')
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiendpointoptions`,children:c.jsx(n.code,{children:`AiEndpointOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endpoint?: string`}),` — URL бэкенд-эндпоинта (по умолчанию берётся из `,c.jsx(n.code,{children:`options.providerOptions.endpoint.endpoint`}),`, затем из `,c.jsx(n.code,{children:`AiConfigOptions.baseURL`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — HTTP-метод (по умолчанию `,c.jsx(n.code,{children:`'POST'`}),`; для `,c.jsx(n.code,{children:`'GET'`}),` и `,c.jsx(n.code,{children:`'HEAD'`}),` тело запроса не отправляется).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`credentials?: RequestCredentials`}),` — режим передачи credentials в `,c.jsx(n.code,{children:`fetch`}),` (например, `,c.jsx(n.code,{children:`'include'`}),` для cookie сессии).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — дополнительные HTTP-заголовки, объединяемые без учёта регистра с базовыми и заголовками вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fetch?: typeof fetch`}),` — пользовательская реализация `,c.jsx(n.code,{children:`fetch`}),` для SSR, middleware или юнит-тестов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — пользовательский преобразователь тела запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — пользовательский парсер непотокового ответа и JSON-резерва.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — пользовательский парсер SSE-событий.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiendpointrequestpayload`,children:c.jsx(n.code,{children:`AiEndpointRequestPayload`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — итоговый идентификатор модели (`,c.jsx(n.code,{children:`'default'`}),`, если не указан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stream: boolean`}),` — `,c.jsx(n.code,{children:`true`}),` для `,c.jsx(n.code,{children:`doStream()`}),`, `,c.jsx(n.code,{children:`false`}),` для `,c.jsx(n.code,{children:`doGenerate()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: unknown[]`}),` — сериализованные сообщения prompt в формате Vercel AI SDK v4.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Record<string, unknown>`}),` — определённые параметры генерации вызова (за исключением `,c.jsx(n.code,{children:`abortSignal`}),` и `,c.jsx(n.code,{children:`headers`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};