import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiEndpointParser - Парсер HTTP и SSE ответов`}),`
`,c.jsx(n.h1,{id:`класс-aiendpointparser`,children:`Класс AiEndpointParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiEndpointParser`}),` парсит непотоковые JSON- и текстовые ответы, сырые фреймы Server-Sent Events (SSE), полезные нагрузки `,c.jsx(n.code,{children:`data:`}),` и упрощённую статистику токенов от бэкенда `,c.jsx(n.code,{children:`AiEndpoint`}),` в нормализованные структуры, совместимые с Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкий парсинг непотоковых ответов`}),` — извлекает текст ответа из полей `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`content`}),` или `,c.jsx(n.code,{children:`message`}),` (либо обычной строки), а также валидированный `,c.jsx(n.code,{children:`finishReason`}),`, опциональный `,c.jsx(n.code,{children:`reasoning`}),` и `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Соответствие спецификации WHATWG SSE`}),` — разбирает строки `,c.jsx(n.code,{children:`event:`}),` и `,c.jsx(n.code,{children:`data:`}),` с окончаниями LF/CRLF, объединяет многострочные блоки `,c.jsx(n.code,{children:`data:`}),` через `,c.jsx(n.code,{children:`\\n`}),` и удаляет не более одного пробела после `,c.jsx(n.code,{children:`data:`}),`, сохраняя ведущие пробелы текстовых токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка всех форматов SSE`}),` — обрабатывает `,c.jsx(n.code,{children:`[DONE]`}),`, `,c.jsx(n.code,{children:`finish`}),` / `,c.jsx(n.code,{children:`done`}),`, `,c.jsx(n.code,{children:`reasoning`}),` / `,c.jsx(n.code,{children:`reasoning-delta`}),`, `,c.jsx(n.code,{children:`error`}),`, текстовые дельты (`,c.jsx(n.code,{children:`delta`}),` / `,c.jsx(n.code,{children:`text`}),` / `,c.jsx(n.code,{children:`content`}),`), JSON-строки и обычный текст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пользовательские хуки`}),` — поддерживает опциональные функции `,c.jsx(n.code,{children:`parseResponse`}),` и `,c.jsx(n.code,{children:`parseSseEvent`}),` с защитным клонированием опций в конструкторе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфность для браузера и SSR`}),` — чистая TypeScript-логика без зависимостей от DOM и Node.js.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiEndpointParser(
  options?: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {}`}),` — опциональные пользовательские хуки парсинга из `,c.jsx(n.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`парсинг-и-нормализация`,children:`Парсинг и нормализация`}),`
`,c.jsx(n.h4,{id:`parsegeneratepayload`,children:c.jsx(n.code,{children:`parseGeneratePayload`})}),`
`,c.jsxs(n.p,{children:[`Парсит тело непотокового JSON- или текстового ответа в нормализованный объект `,c.jsx(n.code,{children:`AiEndpointResponsePayload`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: unknown`}),` — распарсенный JSON-объект или текстовая строка от бэкенда.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiEndpointResponsePayload`}),` — нормализованный ответ с полем `,c.jsx(n.code,{children:`text`}),` и опциональными `,c.jsx(n.code,{children:`reasoning`}),`, валидированным `,c.jsx(n.code,{children:`finishReason`}),` и `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const parser = new AiEndpointParser()
const payload = parser.parseGeneratePayload({
  text: 'Заказ подтверждён',
  finishReason: 'stop',
  usage: { inputTokens: 15, outputTokens: 6 }
})
`})}),`
`,c.jsx(n.h4,{id:`parsessechunk`,children:c.jsx(n.code,{children:`parseSseChunk`})}),`
`,c.jsxs(n.p,{children:[`Парсит строку полезной нагрузки одного SSE-события `,c.jsx(n.code,{children:`data:`}),` в нормализованный `,c.jsx(n.code,{children:`AiEndpointStreamChunk`}),` (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`finish`}),` или `,c.jsx(n.code,{children:`error`}),`), либо возвращает `,c.jsx(n.code,{children:`undefined`}),` для пустых/игнорируемых данных.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string`}),` — сырая строка данных SSE.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: string`}),` — опциональное имя SSE-события `,c.jsx(n.code,{children:`event:`}),`, используемое как резервный тип при отсутствии `,c.jsx(n.code,{children:`type`}),` в JSON.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiEndpointStreamChunk | undefined`}),` — нормализованный фрагмент потока или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const chunk = parser.parseSseChunk('{"type":"reasoning-delta","delta":"Думаю..."}')
// { type: 'reasoning', text: 'Думаю...' }
`})}),`
`,c.jsx(n.h4,{id:`parsesseframe`,children:c.jsx(n.code,{children:`parseSseFrame`})}),`
`,c.jsxs(n.p,{children:[`Парсит сырой SSE-фрейм со строками `,c.jsx(n.code,{children:`event:`}),` и `,c.jsx(n.code,{children:`data:`}),` в нормализованный `,c.jsx(n.code,{children:`AiEndpointStreamChunk`}),`. Игнорирует пустые фреймы и комментарии без строк `,c.jsx(n.code,{children:`data:`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`frame: string`}),` — сырой текст SSE-фрейма, разделённого пустыми строками.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiEndpointStreamChunk | undefined`}),` — нормализованный фрагмент потока или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const chunk = parser.parseSseFrame('event: finish\\ndata: {"finishReason":"stop"}')
// { type: 'finish', finishReason: 'stop' }
`})}),`
`,c.jsx(n.h4,{id:`tosdkusage`,children:c.jsx(n.code,{children:`toSdkUsage`})}),`
`,c.jsxs(n.p,{children:[`Преобразует опциональные упрощённые счётчики токенов (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`) в нормализованный объект `,c.jsx(n.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(n.code,{children:`AiCliUsage`}),`) Vercel AI SDK v4 через `,c.jsx(n.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiEndpointResponsePayload['usage']`}),` — опциональные счётчики токенов эндпоинта.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiCliUsage`}),` — нормализованные метрики токенов Vercel AI SDK v4.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const usage = parser.toSdkUsage({ inputTokens: 10, outputTokens: 4 })
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiendpointresponsepayload`,children:c.jsx(n.code,{children:`AiEndpointResponsePayload`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — текст ответа ассистента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning?: string`}),` — опциональный текст рассуждений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'`}),` — опциональная валидированная причина завершения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: { inputTokens?: number; outputTokens?: number; totalTokens?: number }`}),` — опциональные счётчики токенов.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};