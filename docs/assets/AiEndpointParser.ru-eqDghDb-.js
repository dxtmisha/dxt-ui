import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiEndpointParser - Парсер HTTP и SSE ответов`}),`
`,c.jsx(t.h1,{id:`класс-aiendpointparser`,children:`Класс AiEndpointParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiEndpointParser`}),` парсит непотоковые JSON- и текстовые ответы, сырые фреймы Server-Sent Events (SSE), полезные нагрузки `,c.jsx(t.code,{children:`data:`}),` и упрощённую статистику токенов от бэкенда `,c.jsx(t.code,{children:`AiEndpoint`}),` в нормализованные структуры, совместимые с Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкий парсинг непотоковых ответов`}),` — извлекает текст ответа из полей `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`content`}),` или `,c.jsx(t.code,{children:`message`}),` (либо обычной строки), а также валидированный `,c.jsx(t.code,{children:`finishReason`}),`, опциональный `,c.jsx(t.code,{children:`reasoning`}),` и `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Соответствие спецификации WHATWG SSE`}),` — разбирает строки `,c.jsx(t.code,{children:`event:`}),` и `,c.jsx(t.code,{children:`data:`}),` с окончаниями LF/CRLF, объединяет многострочные блоки `,c.jsx(t.code,{children:`data:`}),` через `,c.jsx(t.code,{children:`\\n`}),` и удаляет не более одного пробела после `,c.jsx(t.code,{children:`data:`}),`, сохраняя ведущие пробелы текстовых токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка всех форматов SSE`}),` — обрабатывает `,c.jsx(t.code,{children:`[DONE]`}),`, `,c.jsx(t.code,{children:`finish`}),` / `,c.jsx(t.code,{children:`done`}),`, `,c.jsx(t.code,{children:`reasoning`}),` / `,c.jsx(t.code,{children:`reasoning-delta`}),`, `,c.jsx(t.code,{children:`error`}),`, текстовые дельты (`,c.jsx(t.code,{children:`delta`}),` / `,c.jsx(t.code,{children:`text`}),` / `,c.jsx(t.code,{children:`content`}),`), JSON-строки и обычный текст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пользовательские хуки`}),` — поддерживает опциональные функции `,c.jsx(t.code,{children:`parseResponse`}),` и `,c.jsx(t.code,{children:`parseSseEvent`}),` с защитным клонированием опций в конструкторе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфность для браузера и SSR`}),` — чистая TypeScript-логика без зависимостей от DOM и Node.js.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiEndpointParser(
  options?: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {}`}),` — опциональные пользовательские хуки парсинга из `,c.jsx(t.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`парсинг-и-нормализация`,children:`Парсинг и нормализация`}),`
`,c.jsx(t.h4,{id:`parsegeneratepayload`,children:c.jsx(t.code,{children:`parseGeneratePayload`})}),`
`,c.jsxs(t.p,{children:[`Парсит тело непотокового JSON- или текстового ответа в нормализованный объект `,c.jsx(t.code,{children:`AiEndpointResponsePayload`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: unknown`}),` — распарсенный JSON-объект или текстовая строка от бэкенда.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiEndpointResponsePayload`}),` — нормализованный ответ с полем `,c.jsx(t.code,{children:`text`}),` и опциональными `,c.jsx(t.code,{children:`reasoning`}),`, валидированным `,c.jsx(t.code,{children:`finishReason`}),` и `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const parser = new AiEndpointParser()
const payload = parser.parseGeneratePayload({
  text: 'Заказ подтверждён',
  finishReason: 'stop',
  usage: { inputTokens: 15, outputTokens: 6 }
})
`})}),`
`,c.jsx(t.h4,{id:`parsessechunk`,children:c.jsx(t.code,{children:`parseSseChunk`})}),`
`,c.jsxs(t.p,{children:[`Парсит строку полезной нагрузки одного SSE-события `,c.jsx(t.code,{children:`data:`}),` в нормализованный `,c.jsx(t.code,{children:`AiEndpointStreamChunk`}),` (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`finish`}),` или `,c.jsx(t.code,{children:`error`}),`), либо возвращает `,c.jsx(t.code,{children:`undefined`}),` для пустых/игнорируемых данных.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string`}),` — сырая строка данных SSE.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: string`}),` — опциональное имя SSE-события `,c.jsx(t.code,{children:`event:`}),`, используемое как резервный тип при отсутствии `,c.jsx(t.code,{children:`type`}),` в JSON.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiEndpointStreamChunk | undefined`}),` — нормализованный фрагмент потока или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const chunk = parser.parseSseChunk('{"type":"reasoning-delta","delta":"Думаю..."}')
// { type: 'reasoning', text: 'Думаю...' }
`})}),`
`,c.jsx(t.h4,{id:`parsesseframe`,children:c.jsx(t.code,{children:`parseSseFrame`})}),`
`,c.jsxs(t.p,{children:[`Парсит сырой SSE-фрейм со строками `,c.jsx(t.code,{children:`event:`}),` и `,c.jsx(t.code,{children:`data:`}),` в нормализованный `,c.jsx(t.code,{children:`AiEndpointStreamChunk`}),`. Игнорирует пустые фреймы и комментарии без строк `,c.jsx(t.code,{children:`data:`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`frame: string`}),` — сырой текст SSE-фрейма, разделённого пустыми строками.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiEndpointStreamChunk | undefined`}),` — нормализованный фрагмент потока или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const chunk = parser.parseSseFrame('event: finish\\ndata: {"finishReason":"stop"}')
// { type: 'finish', finishReason: 'stop' }
`})}),`
`,c.jsx(t.h4,{id:`tosdkusage`,children:c.jsx(t.code,{children:`toSdkUsage`})}),`
`,c.jsxs(t.p,{children:[`Преобразует опциональные упрощённые счётчики токенов (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`) в нормализованный объект `,c.jsx(t.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(t.code,{children:`AiCliUsage`}),`) Vercel AI SDK v4 через `,c.jsx(t.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiEndpointResponsePayload['usage']`}),` — опциональные счётчики токенов эндпоинта.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiCliUsage`}),` — нормализованные метрики токенов Vercel AI SDK v4.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const usage = parser.toSdkUsage({ inputTokens: 10, outputTokens: 4 })
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiendpointresponsepayload`,children:c.jsx(t.code,{children:`AiEndpointResponsePayload`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — текст ответа ассистента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning?: string`}),` — опциональный текст рассуждений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'`}),` — опциональная валидированная причина завершения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: { inputTokens?: number; outputTokens?: number; totalTokens?: number }`}),` — опциональные счётчики токенов.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};