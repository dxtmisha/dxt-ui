import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCursorCliParser - Парсер вывода Cursor Agent CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicursorcliparser`,children:`Класс AiCursorCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCursorCliParser`}),` наследует `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` (который расширяет `,c.jsx(n.code,{children:`AiCliParser`}),`) и привязывает дескриптор `,c.jsx(n.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` для преобразования JSON-конвертов результата Cursor Agent CLI (`,c.jsx(n.code,{children:`agent --output-format json`}),`), потоковых строк NDJSON (`,c.jsx(n.code,{children:`agent --output-format stream-json --stream-partial-output`}),`), специфичных для Cursor блоков сообщений `,c.jsx(n.code,{children:`assistant`}),` и метрик токенов в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единое наследование Stream-JSON`}),` — специализирует `,c.jsx(n.code,{children:`AiStreamJsonCliParser<AiCursorCliStreamEvent, AiCursorCliResultPayload, AiCursorCliUsage>`}),` с дескриптором `,c.jsx(n.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'cursor-cli'`}),`, `,c.jsx(n.code,{children:`displayName: 'Cursor Agent CLI'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Извлечение событий `,c.jsx(n.code,{children:`assistant`}),` Cursor`]}),` — переопределяет `,c.jsx(n.code,{children:`parseExtraStreamEvent()`}),` для извлечения непустых фрагментов `,c.jsx(n.code,{children:`text-delta`}),` из событий `,c.jsx(n.code,{children:`type: 'assistant'`}),`, поддерживая как строковый `,c.jsx(n.code,{children:`message.content`}),`, так и массив блоков `,c.jsx(n.code,{children:`{ type: 'text', text }`}),` с безопасным пропуском нетекстовых и некорректных элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Двойная поддержка потоковых дельт`}),` — обрабатывает как сообщения `,c.jsx(n.code,{children:`assistant`}),` Cursor, так и вложенные события `,c.jsx(n.code,{children:`stream_event`}),` (`,c.jsx(n.code,{children:`content_block_delta`}),` / `,c.jsx(n.code,{children:`text_delta`}),`) наряду с метаданными сессии `,c.jsx(n.code,{children:`system`}),`/`,c.jsx(n.code,{children:`init`}),` и итоговыми событиями `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Различение конверта CLI и пользовательского JSON`}),` — распознаёт подлинные конверты `,c.jsx(n.code,{children:`type: 'result'`}),` с собственными ключами конверта и сохраняет обычный текст, JSON-массивы и произвольный пользовательский JSON как текст ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Агрегация токенов кэша`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` суммирует `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),` и `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, корректно сохраняя нулевые счётчики (`,c.jsx(n.code,{children:`0`}),`), поддерживая `,c.jsx(n.code,{children:`Readonly`}),` / `,c.jsx(n.code,{children:`null`}),` и отсеивая нечисловые/неконечные значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — отправляет `,c.jsx(n.code,{children:`is_error: true`}),` и пустые не-`,c.jsx(n.code,{children:`success`}),` подтипы в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'cursor-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCursorCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(n.code,{children:`type`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или прочего JSON (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(n.code,{children:`undefined`}),` для обычного текста (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(n.code,{children:`stdout`}),` в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта Cursor Agent CLI (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCursorCliUsage> | null): AiCliUsage`}),` — Преобразует счётчики токенов Cursor Agent CLI (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) в нормализованный `,c.jsx(n.code,{children:`AiCliUsage`}),` (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseExtraStreamEvent(event: AiCursorCliStreamEvent): AiCliStreamAction | undefined`}),` — Перехватывает потоковые события Cursor `,c.jsx(n.code,{children:`type === 'assistant'`}),` и возвращает `,c.jsx(n.code,{children:`{ type: 'text-delta', delta }`}),`, если извлечённый текст не пуст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toAssistantText(message?: Readonly<AiCursorCliAssistantMessage> | null): string`}),` — Извлекает и объединяет текст из полезной нагрузки сообщения `,c.jsx(n.code,{children:`assistant`}),` Cursor (строка или массив частей `,c.jsx(n.code,{children:`{ type: 'text', text }`}),`), возвращая `,c.jsx(n.code,{children:`''`}),` для пустых, nullish или нетекстовых данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCursorCliParser } from '@dxtmisha/ai'

const parser = new AiCursorCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    type: 'result',
    subtype: 'success',
    is_error: false,
    session_id: 'cursor-sess-1',
    result: 'Ответ Cursor',
    usage: {
      input_tokens: 100,
      cache_read_input_tokens: 30,
      cache_creation_input_tokens: 10,
      output_tokens: 45
    }
  }),
  'gpt-5'
)

const action = parser.parseStreamLine(
  JSON.stringify({
    type: 'assistant',
    message: {
      role: 'assistant',
      content: [{ type: 'text', text: 'Привет, Cursor!' }]
    }
  })
)
// { type: 'text-delta', delta: 'Привет, Cursor!' }
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aicursorcliusage`,children:`AiCursorCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — количество некэшированных входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — количество входных токенов, прочитанных из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — количество входных токенов, записанных в кэш.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorcliresultpayload`,children:`AiCursorCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — подтип результата (например, `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — завершилось ли выполнение с ошибкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — сгенерированный текст ответа или сообщение об ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCursorCliUsage`}),` — сырые метрики токенов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclimessagecontentpart`,children:`AiCursorCliMessageContentPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип части содержимого (например, `,c.jsx(n.code,{children:`'text'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — текстовое содержимое.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorcliassistantmessage`,children:`AiCursorCliAssistantMessage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role?: string`}),` — роль сообщения (`,c.jsx(n.code,{children:`'assistant'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: AiCursorCliMessageContentPart[] | string`}),` — массив частей содержимого или строка текста.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreamdelta`,children:`AiCursorCliStreamDelta`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип фрагмента (например, `,c.jsx(n.code,{children:`'text_delta'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — инкрементальный фрагмент текста.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreaminnerevent`,children:`AiCursorCliStreamInnerEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип внутреннего события (например, `,c.jsx(n.code,{children:`'content_block_delta'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delta?: AiCursorCliStreamDelta`}),` — данные инкрементального фрагмента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreamevent`,children:`AiCursorCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'system'`}),`, `,c.jsx(n.code,{children:`'user'`}),`, `,c.jsx(n.code,{children:`'thinking'`}),`, `,c.jsx(n.code,{children:`'assistant'`}),`, `,c.jsx(n.code,{children:`'tool_call'`}),`, `,c.jsx(n.code,{children:`'stream_event'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — подтип события (например, `,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — указывает ли итоговое событие `,c.jsx(n.code,{children:`result`}),` на ошибку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — итоговый текст результата в событии `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCursorCliUsage`}),` — метрики токенов в итоговом событии `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: AiCursorCliAssistantMessage`}),` — данные сообщения ассистента при `,c.jsx(n.code,{children:`type === 'assistant'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: AiCursorCliStreamInnerEvent`}),` — вложенное событие потока при `,c.jsx(n.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};